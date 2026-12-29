import { useEffect, useState } from "react";
import { loadState, saveState } from "./storage";

const useStoredState = (key, fallback) => {
  const [value, setValue] = useState(() => loadState(key, fallback));

  useEffect(() => saveState(key, value), [key, value]);

  return [value, setValue];
};

export default useStoredState;
