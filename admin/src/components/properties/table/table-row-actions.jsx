import { FiEdit2, FiLoader, FiTrash2 } from "react-icons/fi";
import { Link } from "react-router-dom";

const TableRowActions = ({
  editLabel,
  editTo,
  canDelete,
  deleteDisabledReason = "Your role does not have delete permission",
  deleteLabel,
  deleting,
  onDelete,
  canEdit = true,
}) => (
  <div className="flex items-center gap-2">
    <Link
      aria-label={editLabel}
      className={`inline-grid size-9 place-items-center rounded-lg border  ${!canEdit ? "cursor-not-allowed border-slate-200 bg-slate-50 text-slate-300" : "hover:border-teal-300 hover:bg-teal-50 hover:text-teal-700 text-slate-500 border-slate-300  transition "}`}
      to={canEdit ? editTo : "#"}
    >
      <FiEdit2 className="size-4" aria-hidden="true" />
    </Link>

    <button
      aria-label={deleteLabel}
      className="inline-grid size-9 place-items-center rounded-lg border border-slate-300 text-slate-500 transition hover:border-rose-300 hover:bg-rose-50 hover:text-rose-600 disabled:cursor-not-allowed disabled:border-slate-200 disabled:bg-slate-50 disabled:text-slate-300"
      disabled={!canDelete || deleting}
      onClick={onDelete}
      title={canDelete ? deleteLabel : deleteDisabledReason}
      type="button"
    >
      {deleting ? (
        <FiLoader className="size-4 animate-spin" aria-hidden="true" />
      ) : (
        <FiTrash2 className="size-4" aria-hidden="true" />
      )}
    </button>
  </div>
);

export default TableRowActions;
