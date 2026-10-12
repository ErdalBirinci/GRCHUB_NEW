import React from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowLeft, Compass } from "lucide-react";

/** Public 404 — keeps the brand voice instead of silently redirecting. */
export const NotFound: React.FC = () => {
  const loc = useLocation();
  return (
    <div className="min-h-screen grid place-items-center bg-canvas px-6">
      <div className="w-full max-w-[560px] card overflow-hidden text-center">
        <div className="relative bg-gradient-to-br from-navy-800 to-navy-900 px-8 py-10">
          <div className="absolute inset-0 dotgrid opacity-20" />
          <div className="relative">
            <p className="text-[64px] font-extrabold leading-none text-flame-500">404</p>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-flame-400 mt-2">
              Control gap
            </p>
            <h1 className="text-[22px] font-bold text-white mt-2">
              This control doesn’t map to any page
            </h1>
            <p className="text-[14px] text-navy-200 mt-2">
              The route <span className="font-mono text-flame-300">{loc.pathname}</span> isn’t part
              of the GRCHub programme — nothing to audit here.
            </p>
          </div>
        </div>
        <div className="p-6 flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-flame-500 text-white font-bold text-[14.5px] px-6 py-3 shadow-glow transition hover:bg-flame-600"
          >
            <Compass size={16} /> Back to home
          </Link>
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-line bg-white text-ink font-bold text-[14.5px] px-6 py-3 transition hover:border-navy-200"
          >
            <ArrowLeft size={16} /> Go back
          </button>
        </div>
      </div>
    </div>
  );
};
