import { FiPlus } from "react-icons/fi";
import { Link } from "react-router-dom";

const TablePageHeader = ({
  eyebrow,
  title,
  description,
  addTo,
  addLabel,
  show,
}) => (
  <div className="mb-6 flex items-center justify-between gap-4">
    <div>
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-teal-700">
        {eyebrow}
      </p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">
        {title}
      </h1>
      <p className="mt-2 text-base text-slate-500">{description}</p>
    </div>

    {show && (
      <Link
        className="flex h-11 shrink-0 items-center gap-2 rounded-xl bg-slate-950 px-4 text-sm font-semibold text-white shadow-lg shadow-slate-950/10 transition hover:bg-slate-800"
        to={addTo}
      >
        <FiPlus className="size-4" aria-hidden="true" />
        {addLabel}
      </Link>
    )}
  </div>
);

export default TablePageHeader;
