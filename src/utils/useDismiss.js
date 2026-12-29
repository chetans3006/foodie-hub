import { useEffect, useRef } from "react";

// Closes a popover on an outside press or Escape. Attach the ref to its wrapper.
const useDismiss = (isOpen, onDismiss) => {
  const ref = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onPointerDown = (event) => {
      if (!ref.current?.contains(event.target)) onDismiss();
    };
    const onKeyDown = (event) => event.key === "Escape" && onDismiss();
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onDismiss]);

  return ref;
};

export default useDismiss;
