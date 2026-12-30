import { useCallback, useState } from "react";

export function useModal() {
  const [state, setState] = useState({ isOpen: false, data: null });
  const open = useCallback((data = null) => setState({ isOpen: true, data }), []);
  const close = useCallback(() => setState((s) => ({ ...s, isOpen: false })), []);
  return { ...state, open, close };
}
