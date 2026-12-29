// localStorage can throw (private mode, full quota), so failures fall back quietly.
export const loadState = (key, fallback) => {
  try {
    const saved = window.localStorage.getItem(`foodiehub:${key}`);
    return saved === null ? fallback : JSON.parse(saved);
  } catch {
    return fallback;
  }
};

export const saveState = (key, value) => {
  try {
    window.localStorage.setItem(`foodiehub:${key}`, JSON.stringify(value));
  } catch {
    // The app still works for this visit without persistence.
  }
};
