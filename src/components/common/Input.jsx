import { forwardRef, useId } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "../../utils/helpers";

function Field({ id, label, error, helper, children, className }) {
  return (
    <div className={cn("space-y-1.5", className)}>
      {label && (
        <label htmlFor={id} className="block text-xs font-semibold text-ink/80">
          {label}
        </label>
      )}
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className="text-xs font-medium text-danger">{error}</p>
      ) : (
        helper && <p id={`${id}-helper`} className="text-xs text-muted">{helper}</p>
      )}
    </div>
  );
}

const describedBy = (id, error, helper) => (error ? `${id}-error` : helper ? `${id}-helper` : undefined);

export const Input = forwardRef(function Input({ label, error, helper, icon: Icon, rightSlot, className, wrapperClassName, id, ...props }, ref) {
  const autoId = useId();
  const fieldId = id || autoId;
  return (
    <Field id={fieldId} label={label} error={error} helper={helper} className={wrapperClassName}>
      <div className="relative">
        {Icon && <Icon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden />}
        <input
          ref={ref}
          id={fieldId}
          aria-invalid={!!error || undefined}
          aria-describedby={describedBy(fieldId, error, helper)}
          className={cn("field", Icon && "pl-10", rightSlot && "pr-11", error && "border-danger/60 focus:border-danger/60 focus:ring-danger/15", className)}
          {...props}
        />
        {rightSlot && <div className="absolute right-1.5 top-1/2 -translate-y-1/2">{rightSlot}</div>}
      </div>
    </Field>
  );
});

export const Select = forwardRef(function Select({ label, error, helper, options, placeholder, className, wrapperClassName, id, ...props }, ref) {
  const autoId = useId();
  const fieldId = id || autoId;
  return (
    <Field id={fieldId} label={label} error={error} helper={helper} className={wrapperClassName}>
      <div className="relative">
        <select
          ref={ref}
          id={fieldId}
          aria-invalid={!!error || undefined}
          className={cn("field cursor-pointer appearance-none pr-9", error && "border-danger/60", className)}
          {...props}
        >
          {placeholder !== undefined && <option value="">{placeholder}</option>}
          {options.map((o) => {
            const opt = typeof o === "string" ? { value: o, label: o } : o;
            return <option key={opt.value} value={opt.value}>{opt.label}</option>;
          })}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden />
      </div>
    </Field>
  );
});

export const Textarea = forwardRef(function Textarea({ label, error, helper, className, wrapperClassName, id, ...props }, ref) {
  const autoId = useId();
  const fieldId = id || autoId;
  return (
    <Field id={fieldId} label={label} error={error} helper={helper} className={wrapperClassName}>
      <textarea
        ref={ref}
        id={fieldId}
        aria-invalid={!!error || undefined}
        aria-describedby={describedBy(fieldId, error, helper)}
        className={cn("field min-h-[96px] resize-y", error && "border-danger/60", className)}
        {...props}
      />
    </Field>
  );
});

export default Input;
