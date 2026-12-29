export const validateName = (value) =>
  value.trim().length < 2 ? "Enter your full name." : "";

export const validateEmail = (value) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim())
    ? ""
    : "Enter a valid email, like name@example.com.";

export const validatePhone = (value) =>
  /^[6-9]\d{9}$/.test(value.trim())
    ? ""
    : "Enter a 10-digit Indian mobile number.";

export const validatePassword = (value) =>
  value.length < 8 ? "Use at least 8 characters." : "";

// Runs { field: validator } over values and returns only the failing fields.
export const validateForm = (values, rules) =>
  Object.fromEntries(
    Object.entries(rules)
      .map(([field, rule]) => [field, rule(values[field] ?? "")])
      .filter(([, message]) => message),
  );
