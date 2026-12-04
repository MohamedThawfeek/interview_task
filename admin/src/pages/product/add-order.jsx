import {
  FiActivity,
  FiBox,
  FiCalendar,
  FiDollarSign,
  FiFlag,
  FiHash,
  FiPackage,
  FiUser,
} from "react-icons/fi";
import {
  FormInput,
  FormSelect,
  FormTextarea,
} from "../../components/properties/form/form-controls";
import {
  FormActions,
  FormPageHeader,
  PageLoader,
} from "../../components/properties/form/form-layout";
import useOrderForm, {
  priorities,
  statuses,
  units,
} from "../../hooks/product/order-form";

const labelize = (value) =>
  value
    .toLowerCase()
    .split("_")
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join(" ");

const AddOrder = () => {
  const {
    form,
    isEditing,
    users,
    loadingUsers,
    loadingOrder,
    total,
    pageTitle,
    pageDescription,
    submitLabel,
  } = useOrderForm();

  if (loadingOrder) {
    return <PageLoader />;
  }

  return (
    <section className="mx-auto max-w-5xl">
      <FormPageHeader
        backLabel="Back to orders"
        backTo="/order"
        description={pageDescription}
        eyebrow="Production"
        title={pageTitle}
      />

      <form
        className="mt-7 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
        onSubmit={form.handleSubmit}
        noValidate
      >
        <div className="grid gap-5 md:grid-cols-2">
          <FormInput
            form={form}
            icon={FiPackage}
            label="Product name"
            name="productName"
            placeholder="Enter product name"
          />
          <FormSelect
            form={form}
            name="assign_userId"
            label="Assign to"
            icon={FiUser}
            placeholder={loadingUsers ? "Loading users..." : "Select a user"}
            disabled={loadingUsers}
            options={users.map((user) => ({
              value: user.id,
              label: `${user.name} (${user.employee_id} - ${user.role.name})`,
            }))}
          />
          <FormInput
            form={form}
            icon={FiHash}
            label="Quantity"
            min="1"
            name="quantity"
            placeholder="0"
            step="1"
            type="number"
          />
          {isEditing && (
            <FormInput
              form={form}
              icon={FiHash}
              label="Completed quantity"
              min="0"
              name="completedQuantity"
              placeholder="0"
              step="1"
              type="number"
            />
          )}
          <FormSelect
            form={form}
            icon={FiBox}
            label="Unit"
            name="unit"
            options={units.map((unit) => ({
              value: unit,
              label: labelize(unit),
            }))}
            placeholder="Select a unit"
          />
          <FormInput
            form={form}
            icon={FiDollarSign}
            label="Unit price"
            min="0.01"
            name="unitPrice"
            placeholder="0.00"
            step="0.01"
            type="number"
          />
          <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
            <p className="text-sm font-semibold text-slate-600">
              Estimated total
            </p>
            <p className="mt-2 text-2xl font-bold text-slate-950">
              {total.toLocaleString("en-IN", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </p>
          </div>
          <FormInput
            form={form}
            icon={FiCalendar}
            label="Start date"
            name="start_date"
            type="date"
          />
          <FormInput
            form={form}
            icon={FiCalendar}
            label="End date"
            min={form.values.start_date || undefined}
            name="end_date"
            type="date"
          />
          <FormSelect
            form={form}
            icon={FiFlag}
            label="Priority"
            name="priority"
            options={priorities.map((value) => ({
              value,
              label: labelize(value),
            }))}
            placeholder="Select priority"
          />
          <FormSelect
            form={form}
            icon={FiActivity}
            label="Status"
            name="status"
            options={statuses.map((value) => ({
              value,
              label: labelize(value),
            }))}
            placeholder="Select status"
          />
          <div className="md:col-span-2">
            <FormTextarea
              form={form}
              label="Description"
              name="description"
              placeholder="Add production notes or specifications"
              rows={4}
            />
          </div>
        </div>

        <p className="mt-5 rounded-xl bg-teal-50 px-4 py-3 text-sm text-teal-800">
          {isEditing
            ? "The total amount is recalculated when quantity or price changes."
            : "Order number and total amount are generated automatically."}
        </p>

        <FormActions
          cancelTo="/order"
          disabled={loadingUsers}
          saving={form.isSubmitting}
          submitLabel={submitLabel}
        />
      </form>
    </section>
  );
};

export default AddOrder;
