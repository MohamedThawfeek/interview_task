import Dropdown from "../dropdown";

const fieldClasses = (hasError, disabled) =>
  `h-13 w-full rounded-xl border pl-12 pr-4 text-base outline-none transition focus:ring-4 ${
    disabled
      ? "cursor-not-allowed border-slate-200 bg-slate-100 text-slate-500"
      : "bg-white text-slate-950"
  } ${
    hasError
      ? "border-rose-400 focus:border-rose-500 focus:ring-rose-100"
      : "border-slate-300 focus:border-teal-600 focus:ring-teal-100"
  }`;

const FieldError = ({ error, id }) =>
  error ? (
    <p className="mt-2 text-sm text-rose-600" id={id}>
      {error}
    </p>
  ) : null;

export const FormInput = ({
  form,
  name,
  label,
  icon: Icon,
  type = "text",
  placeholder,
  autoComplete,
  disabled = false,
  min,
  step,
  hint,
}) => {
  const error = form.touched[name] && form.errors[name];

  return (
    <div>
      <label
        className="mb-2 block text-sm font-semibold text-slate-700"
        htmlFor={name}
      >
        {label}
      </label>
      <div className="relative">
        <Icon
          className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-slate-400"
          aria-hidden="true"
        />
        <input
          aria-describedby={error ? `${name}-error` : undefined}
          aria-invalid={Boolean(error)}
          autoComplete={autoComplete}
          className={fieldClasses(error, disabled)}
          disabled={disabled}
          id={name}
          min={min}
          name={name}
          onBlur={form.handleBlur}
          onChange={form.handleChange}
          placeholder={placeholder}
          step={step}
          type={type}
          value={form.values[name]}
        />
      </div>
      <FieldError error={error} id={`${name}-error`} />
      {hint && !error && (
        <p className="mt-2 text-sm text-slate-400">{hint}</p>
      )}
    </div>
  );
};

export const FormSelect = ({
  form,
  name,
  label,
  icon: Icon,
  placeholder,
  options,
  disabled = false,
}) => {
  const error = form.touched[name] && form.errors[name];

  return (
    <div>
      <label
        className="mb-2 block text-sm font-semibold text-slate-700"
        htmlFor={name}
      >
        {label}
      </label>
      <Dropdown
        ariaDescribedBy={error ? `${name}-error` : undefined}
        ariaLabel={label}
        disabled={disabled}
        icon={Icon}
        id={name}
        invalid={Boolean(error)}
        onBlur={() => form.setFieldTouched(name, true, false)}
        onChange={(value) => form.setFieldValue(name, value)}
        options={options}
        placeholder={placeholder}
        value={form.values[name]}
      />
      <FieldError error={error} id={`${name}-error`} />
    </div>
  );
};

export const FormTextarea = ({ form, name, label, placeholder, rows = 4 }) => {
  const error = form.touched[name] && form.errors[name];

  return (
    <div>
      <label
        className="mb-2 block text-sm font-semibold text-slate-700"
        htmlFor={name}
      >
        {label}
      </label>
      <textarea
        aria-describedby={error ? `${name}-error` : undefined}
        aria-invalid={Boolean(error)}
        className={`w-full resize-y rounded-xl border bg-white px-4 py-3 text-base text-slate-950 outline-none transition placeholder:text-slate-400 focus:ring-4 ${
          error
            ? "border-rose-400 focus:border-rose-500 focus:ring-rose-100"
            : "border-slate-300 focus:border-teal-600 focus:ring-teal-100"
        }`}
        id={name}
        name={name}
        onBlur={form.handleBlur}
        onChange={form.handleChange}
        placeholder={placeholder}
        rows={rows}
        value={form.values[name]}
      />
      <FieldError error={error} id={`${name}-error`} />
    </div>
  );
};
