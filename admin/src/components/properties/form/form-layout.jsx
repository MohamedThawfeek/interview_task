import { FiArrowLeft, FiSave } from "react-icons/fi";
import { Link } from "react-router-dom";

export const PageLoader = () => (
  <div className="grid min-h-80 place-items-center">
    <span
      aria-label="Loading"
      className="size-10 animate-spin rounded-full border-4 border-teal-100 border-t-teal-600"
    />
  </div>
);

export const FormPageHeader = ({
  backTo,
  backLabel,
  eyebrow,
  title,
  description,
}) => (
  <>
    <Link
      className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-slate-900"
      to={backTo}
    >
      <FiArrowLeft className="size-4" aria-hidden="true" />
      {backLabel}
    </Link>

    <div className="mt-5">
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-teal-700">
        {eyebrow}
      </p>
      <h1 className="mt-2 text-3xl font-bold text-slate-950">{title}</h1>
      <p className="mt-2 text-slate-500">{description}</p>
    </div>
  </>
);

export const FormActions = ({
  cancelTo,
  saving,
  submitLabel,
  disabled = false,
}) => (
  <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
    <Link
      className="flex h-12 items-center justify-center rounded-xl border border-slate-300 px-5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
      to={cancelTo}
    >
      Cancel
    </Link>
    <button
      className="flex h-12 items-center justify-center gap-2 rounded-xl bg-slate-950 px-6 text-sm font-semibold text-white hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
      disabled={saving || disabled}
      type="submit"
    >
      {saving ? (
        <span className="size-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
      ) : (
        <FiSave className="size-4" aria-hidden="true" />
      )}
      {saving ? "Saving..." : submitLabel}
    </button>
  </div>
);
