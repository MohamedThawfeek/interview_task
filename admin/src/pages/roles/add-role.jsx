import { FiCheck, FiShield } from "react-icons/fi";
import { FormInput } from "../../components/properties/form/form-controls";
import {
  FormActions,
  FormPageHeader,
  PageLoader,
} from "../../components/properties/form/form-layout";
import useRoleForm from "../../hooks/roles/role-form";

const permissions = [
  { name: "create_action", label: "Create", description: "Create new records" },
  { name: "edit_action", label: "Edit", description: "Modify existing records" },
  { name: "view_action", label: "View", description: "View records and details" },
  {
    name: "delete_action",
    label: "Delete",
    description: "Remove existing records",
  },
];

const Toggle = ({ checked, label, description, onChange }) => (
  <button
    aria-pressed={checked}
    className={`flex items-center justify-between gap-4 rounded-xl border p-4 text-left transition ${
      checked
        ? "border-teal-300 bg-teal-50"
        : "border-slate-200 bg-white hover:bg-slate-50"
    }`}
    onClick={() => onChange(!checked)}
    type="button"
  >
    <div>
      <p className="font-semibold text-slate-800">{label}</p>
      <p className="mt-1 text-sm text-slate-500">{description}</p>
    </div>
    <span
      className={`grid size-6 shrink-0 place-items-center rounded-md border ${
        checked
          ? "border-teal-600 bg-teal-600 text-white"
          : "border-slate-300 text-transparent"
      }`}
    >
      <FiCheck className="size-4" />
    </span>
  </button>
);

const AddRole = () => {
  const { form, loadingRole, pageTitle, pageDescription, submitLabel } =
    useRoleForm();

  if (loadingRole) {
    return <PageLoader />;
  }

  return (
    <section className="mx-auto max-w-4xl">
      <FormPageHeader
        backLabel="Back to roles"
        backTo="/roles"
        description={pageDescription}
        eyebrow="Access control"
        title={pageTitle}
      />

      <form
        className="mt-7 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
        onSubmit={form.handleSubmit}
        noValidate
      >
        <FormInput
          form={form}
          icon={FiShield}
          label="Role name"
          name="name"
          placeholder="For example: Production manager"
        />

        <fieldset className="mt-7">
          <legend className="text-base font-bold text-slate-900">
            Permissions
          </legend>
          <p className="mt-1 text-sm text-slate-500">
            Select the actions allowed for this role.
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {permissions.map((permission) => (
              <Toggle
                checked={form.values[permission.name]}
                description={permission.description}
                key={permission.name}
                label={permission.label}
                onChange={(value) =>
                  form.setFieldValue(permission.name, value)
                }
              />
            ))}
          </div>
        </fieldset>

        <div className="mt-6 rounded-xl border border-slate-200 p-4">
          <Toggle
            checked={form.values.isActive}
            description="Users can be assigned to this role"
            label="Active role"
            onChange={(value) => form.setFieldValue("isActive", value)}
          />
        </div>

        <FormActions
          cancelTo="/roles"
          saving={form.isSubmitting}
          submitLabel={submitLabel}
        />
      </form>
    </section>
  );
};

export default AddRole;
