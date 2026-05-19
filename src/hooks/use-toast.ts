import * as React from "react";

interface Toast {
  id: string;
  title?: string;
  description?: string;
  variant?: "default" | "destructive" | "success";
  duration?: number;
}

type ToastInput = Omit<Toast, "id">;

interface ToastState {
  toasts: Toast[];
}

type Action =
  | { type: "ADD"; toast: Toast }
  | { type: "REMOVE"; id: string }
  | { type: "CLEAR" };

const TOAST_LIMIT = 5;

function reducer(state: ToastState, action: Action): ToastState {
  switch (action.type) {
    case "ADD":
      return { toasts: [action.toast, ...state.toasts].slice(0, TOAST_LIMIT) };
    case "REMOVE":
      return { toasts: state.toasts.filter((t) => t.id !== action.id) };
    case "CLEAR":
      return { toasts: [] };
  }
}

let count = 0;
const genId = () => `toast-${++count}`;

const listeners: Array<(state: ToastState) => void> = [];
let memoryState: ToastState = { toasts: [] };

function dispatch(action: Action) {
  memoryState = reducer(memoryState, action);
  listeners.forEach((l) => l(memoryState));
}

export function toast(input: ToastInput) {
  const id = genId();
  const duration = input.duration ?? 4000;
  dispatch({ type: "ADD", toast: { ...input, id } });
  if (duration > 0) setTimeout(() => dispatch({ type: "REMOVE", id }), duration);
  return id;
}

export function useToast() {
  const [state, setState] = React.useState<ToastState>(memoryState);
  React.useEffect(() => {
    listeners.push(setState);
    return () => { listeners.splice(listeners.indexOf(setState), 1); };
  }, []);
  return { toasts: state.toasts, toast, dismiss: (id: string) => dispatch({ type: "REMOVE", id }) };
}
