import React from "react";

/**
 * Toggle between two identical shake classes so a second miss
 * restarts the animation instead of leaving it running.
 * `fire("key")` starts it, `cls("key")` returns the class.
 */
export const useShake = (): {
  fire: (key: string) => void;
  cls: (key: string) => string;
} => {
  const [s, setS] = React.useState<{ key: string; tick: number }>({ key: "", tick: 0 });
  const fire = React.useCallback((key: string) => setS((p) => ({ key, tick: p.tick + 1 })), []);
  const cls = React.useCallback(
    (key: string) => (s.key === key ? (s.tick % 2 === 1 ? "shake-a" : "shake-b") : ""),
    [s],
  );
  return { fire, cls };
};

export default useShake;
