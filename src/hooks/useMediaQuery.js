import { useEffect, useState } from "react";

export function useMediaQuery(query) {
  const [match, setMatch] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = (e) => setMatch(e.matches);
    mq.addEventListener("change", onChange);
    setMatch(mq.matches);
    return () => mq.removeEventListener("change", onChange);
  }, [query]);
  return match;
}
