import React from "react";

// One labelled form field with room for a hint or an error underneath.
// Give the control id={id}; errors are linked with aria-describedby="{id}-error".
function FormField({ id, label, optional, hint, error, children }) {
  return (
    <div className="grid gap-1.5">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
        {optional && <span className="ms-1.5 font-normal text-muted-foreground">optional</span>}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="text-xs text-destructive">{error}</p>
      ) : (
        hint && <p className="text-xs text-muted-foreground">{hint}</p>
      )}
    </div>
  );
}

// Props that mark a control invalid and point it at its error message
export const invalidProps = (errors, key) =>
  errors[key] ? { "aria-invalid": true, "aria-describedby": `${key}-error` } : {};

export default FormField;
