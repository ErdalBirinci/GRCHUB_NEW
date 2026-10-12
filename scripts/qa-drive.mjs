/* Zero-dependency Chrome DevTools Protocol driver for interactive QA.
 *
 * Why this exists: a handful of states only ever render after a real user
 * gesture (a wrong answer, a boss round, a mission report). `--screenshot`
 * alone cannot click, so we speak CDP directly over Node's global WebSocket.
 * Nothing here is bundled — this is a dev harness, not app code.
 *
 * Usage:
 *   node scripts/qa-drive.mjs scenario.json
 *
 * A scenario is { port?, steps: Step[] } where Step is one of:
 *   { "action": "goto",  "url": "..." }
 *   { "action": "wait",  "selector": "...", "timeoutMs"?: 8000 }
 *   { "action": "click", "selector": "..." }          // CSS, first match
 *   { "action": "clickText", "text": "...", "tag"?: "button" }
 *   { "action": "key",   "key": "Escape" }
 *   { "action": "sleep", "ms": 400 }
 *   { "action": "shot",  "name": "file-name" }
 *
 * Every step logs one line; a failed wait/click throws and exits non-zero so
 * a broken selector is loud rather than silently screenshotting the wrong
 * screen.
 */

import { spawn } from "node:child_process";
import { mkdir, writeFile, readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import os from "node:os";

const CHROME =
  process.env.CHROME_PATH ??
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";

/* ------------------------------------------------------------------ */
/* tiny promise-based CDP client                                      */
/* ------------------------------------------------------------------ */

class CDP {
  constructor(ws) {
    this.ws = ws;
    this.id = 0;
    this.pending = new Map();
    this.sessionId = undefined;
    ws.addEventListener("message", (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(`${msg.error.code}: ${msg.error.message}`));
        else resolve(msg.result);
      }
    });
  }

  send(method, params = {}) {
    const id = ++this.id;
    const payload = { id, method, params };
    if (this.sessionId) payload.sessionId = this.sessionId;
    this.ws.send(JSON.stringify(payload));
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      setTimeout(() => {
        if (this.pending.has(id)) {
          this.pending.delete(id);
          reject(new Error(`timeout: ${method}`));
        }
      }, 30000);
    });
  }

  /** Evaluate an expression in the page and return its JSON value. */
  async eval(expression) {
    const r = await this.send("Runtime.evaluate", {
      expression,
      returnByValue: true,
      awaitPromise: true,
    });
    if (r.exceptionDetails) {
      throw new Error(
        `page eval failed: ${r.exceptionDetails.exception?.description ?? "unknown"}`,
      );
    }
    return r.result.value;
  }
}

/* ------------------------------------------------------------------ */
/* helpers                                                             */
/* ------------------------------------------------------------------ */

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/* Dispatch a genuine mouse press/release pair so React's synthetic event
   system (and any :active/:focus styling) sees a real gesture, not a
   synthetic .click(). */
async function realClick(cdp, { x, y }) {
  for (const type of ["mousePressed", "mouseReleased"]) {
    await cdp.send("Input.dispatchMouseEvent", {
      type,
      x: Math.round(x),
      y: Math.round(y),
      button: "left",
      clickCount: 1,
    });
  }
}

async function waitForChrome(port, tries = 40) {
  for (let i = 0; i < tries; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/version`);
      if (res.ok) return res.json();
    } catch {
      /* not up yet */
    }
    await sleep(250);
  }
  throw new Error(`chrome debug port ${port} never came up`);
}

async function firstPageWs(port, tries = 40) {
  for (let i = 0; i < tries; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/list`);
      const list = await res.json();
      const page = list.find((t) => t.type === "page");
      if (page?.webSocketDebuggerUrl) return page.webSocketDebuggerUrl;
    } catch {
      /* keep polling */
    }
    await sleep(250);
  }
  throw new Error("no page target appeared");
}

/* ------------------------------------------------------------------ */
/* driver                                                              */
/* ------------------------------------------------------------------ */

async function drive(scenario, outDir) {
  const port = scenario.port ?? 9444 + Math.floor(Math.random() * 400);
  const profile = path.join(os.tmpdir(), `grchub-cdp-${port}`);
  const shots = path.join(outDir, "shots");
  await mkdir(shots, { recursive: true });

  const chrome = spawn(
    CHROME,
    [
      "--headless=new",
      "--disable-gpu",
      "--hide-scrollbars",
      "--no-first-run",
      "--no-default-browser-check",
      `--remote-debugging-port=${port}`,
      `--user-data-dir=${profile}`,
      "about:blank",
    ],
    { stdio: "ignore" },
  );

  const results = [];
  let cdp;
  try {
    await waitForChrome(port);
    const wsUrl = await firstPageWs(port);
    const ws = new WebSocket(wsUrl);
    await new Promise((res, rej) => {
      ws.addEventListener("open", res, { once: true });
      ws.addEventListener("error", rej, { once: true });
    });
    cdp = new CDP(ws);
    await cdp.send("Page.enable");
    await cdp.send("Runtime.enable");

    for (const [i, step] of scenario.steps.entries()) {
      const label = `[${i}] ${step.action}${step.selector ? ` ${step.selector}` : ""}${step.text ? ` "${step.text}"` : ""}${step.name ? ` -> ${step.name}` : ""}`;
      switch (step.action) {
        case "goto": {
          await cdp.send("Page.navigate", { url: step.url });
          await cdp.send("Emulation.setDeviceMetricsOverride", {
            width: step.width ?? 1932,
            height: step.height ?? 1500,
            deviceScaleFactor: 1,
            mobile: false,
          });
          await sleep(step.settleMs ?? 2200);
          console.log(`${label}  ok`);
          break;
        }
        case "wait": {
          const deadline = Date.now() + (step.timeoutMs ?? 8000);
          for (;;) {
            const found = await cdp.eval(
              `!!document.querySelector(${JSON.stringify(step.selector)})`,
            );
            if (found) break;
            if (Date.now() > deadline)
              throw new Error(`wait timed out: ${step.selector}`);
            await sleep(150);
          }
          await sleep(step.settleMs ?? 500);
          console.log(`${label}  ok`);
          break;
        }
        case "click": {
          const box = await cdp.eval(
            `(() => { const el = document.querySelector(${JSON.stringify(step.selector)});` +
              `if (!el) return null; el.scrollIntoView({block:"center"}); const r = el.getBoundingClientRect();` +
              `return {x: r.x + r.width/2, y: r.y + r.height/2}; })()`,
          );
          if (!box) throw new Error(`click target not found: ${step.selector}`);
          await realClick(cdp, box);
          await sleep(step.settleMs ?? 900);
          console.log(`${label}  ok  (${Math.round(box.x)},${Math.round(box.y)})`);
          break;
        }
        case "firstOption": {
          /* Answer options are <button class="border-line rounded-2xl ...">; the
             letter (A/B/C/D) is part of their text, so a length filter alone
             would also catch nav buttons. Anchoring on border-line keeps this
             scoped to answer rows. */
          const sel = step.selector ?? 'button.border-line.rounded-2xl';
          const hit = await cdp.eval(
            `(() => { const el = [...document.querySelectorAll(${JSON.stringify(sel)})]` +
              `.find((e) => (e.textContent || "").trim().length > 1 && e.offsetParent !== null);` +
              `if (!el) return null; el.scrollIntoView({block:"center"}); const r = el.getBoundingClientRect();` +
              `return {x: r.x + r.width/2, y: r.y + r.height/2, w: r.width, h: r.height,` +
              ` label: (el.textContent || "").trim().slice(0,40)}; })()`,
          );
          if (!hit) throw new Error(`no first option found (selector: ${sel})`);
          await realClick(cdp, hit);
          await sleep(step.settleMs ?? 1200);
          console.log(`${label}  ok  "${hit.label}"`);
          break;
        }
        case "clickText": {
          const tag = step.tag ?? "button";
          const hit = await cdp.eval(
            `(() => { const want = ${JSON.stringify(step.text)}.toLowerCase();` +
              `const el = [...document.querySelectorAll(${JSON.stringify(tag)})]` +
              `.find((e) => (e.textContent || "").trim().toLowerCase().includes(want));` +
              `if (!el) return null; el.scrollIntoView({block:"center"}); const r = el.getBoundingClientRect();` +
              `return {x: r.x + r.width/2, y: r.y + r.height/2, w: r.width, h: r.height,` +
              ` label: (el.textContent || "").trim().slice(0,60)}; })()`,
          );
          if (!hit) throw new Error(`no <${tag}> matching text: ${step.text}`);
          if (hit.w < 4 || hit.h < 4)
            throw new Error(`target has no size (${hit.w}x${hit.h}): ${step.label}`);
          if (hit.y < 0 || hit.y > 1500)
            throw new Error(`target centre off-screen (y=${Math.round(hit.y)}): ${step.label}`);
          await realClick(cdp, hit);
          await sleep(step.settleMs ?? 900);
          console.log(`${label}  ok  "${hit.label}" (${Math.round(hit.x)},${Math.round(hit.y)})`);
          break;
        }
        case "key": {
          await cdp.send("Input.dispatchKeyEvent", {
            type: "keyDown",
            key: step.key,
            code: step.key,
            windowsVirtualKeyCode: step.code ?? 0,
          });
          await cdp.send("Input.dispatchKeyEvent", {
            type: "keyUp",
            key: step.key,
            code: step.key,
            windowsVirtualKeyCode: step.code ?? 0,
          });
          await sleep(step.settleMs ?? 600);
          console.log(`${label}  ok`);
          break;
        }
        case "sleep": {
          await sleep(step.ms ?? 400);
          console.log(`${label}  ok`);
          break;
        }
        case "eval": {
          const v = await cdp.eval(step.expression);
          console.log(`${label}  ok  =>`, JSON.stringify(v).slice(0, 600));
          if (step.dumpAs) {
            const f = path.join(outDir, `${step.dumpAs}.txt`);
            await writeFile(f, typeof v === "string" ? v : JSON.stringify(v, null, 2));
            console.log(`   dumped -> ${f}`);
          }
          break;
        }
        case "shot": {
          const { data } = await cdp.send("Page.captureScreenshot", {
            format: "png",
            captureBeyondViewport: !!step.fullPage,
          });
          const file = path.join(shots, `${step.name}.png`);
          await writeFile(file, Buffer.from(data, "base64"));
          console.log(`${label}  ok  (${file})`);
          results.push(file);
          break;
        }
        default:
          throw new Error(`unknown action: ${step.action}`);
      }
    }
  } finally {
    try {
      cdp?.ws?.close();
    } catch {
      /* ignore */
    }
    chrome.kill();
  }
  return results;
}

/* ------------------------------------------------------------------ */

const scenarioPath = process.argv[2];
if (!scenarioPath) {
  console.error("usage: node scripts/qa-drive.mjs scenario.json");
  process.exit(2);
}
const scenario = JSON.parse(await readFile(scenarioPath, "utf8"));
const outDir = scenario.outDir ?? path.join(os.tmpdir(), "grchub-qa-drive");
const files = await drive(scenario, outDir);
console.log(`\n${files.length} screenshot(s) written under ${outDir}`);
