import { useId } from "react";

// Label, control and error message wired together for screen readers.
const FormField = ({
  label,
  error,
  hint,
  as: Control = "input",
  className = "",
  children,
  ...props
}) => {
  const id = useId();
  const noteId = `${id}-note`;
  const note = error || hint;

  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold">
        {label}
      </label>
      <div className="relative">
        <Control
          id={id}
          aria-invalid={Boolean(error)}
          aria-describedby={note ? noteId : undefined}
          className={`field ${error ? "field-invalid" : ""}`}
          {...props}
        />
        {children}
      </div>
      {note && (
        <p
          id={noteId}
          className={`mt-1.5 text-sm ${error ? "text-red-700" : "text-ink-500"}`}
        >
          {note}
        </p>
      )}
    </div>
  );
};

export default FormField;
