import {
  FiEye,
  FiEyeOff,
  FiLock,
  FiMail,
  FiPhone,
  FiShield,
  FiUser,
} from "react-icons/fi";
import {
  FormInput,
  FormSelect,
} from "../../components/properties/form/form-controls";
import {
  FormActions,
  FormPageHeader,
  PageLoader,
} from "../../components/properties/form/form-layout";
import useUserForm from "../../hooks/users/user-form";

const AddUser = () => {
  const {
    form,
    isEditing,
    roles,
    loadingRoles,
    loadingUser,
    saving,
    showPassword,
    togglePassword,
    pageTitle,
    pageDescription,
    submitLabel,
  } = useUserForm();

  if (loadingUser) {
    return <PageLoader />;
  }

  return (
    <section className="mx-auto max-w-4xl">
      <FormPageHeader
        backLabel="Back to users"
        backTo="/users"
        description={pageDescription}
        eyebrow="Team management"
        title={pageTitle}
      />

      <form
        className="mt-7 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
        onSubmit={form.handleSubmit}
        noValidate
      >
        <div className="grid gap-5 md:grid-cols-2">
          <FormInput
            autoComplete="name"
            form={form}
            icon={FiUser}
            label="Full name"
            name="name"
            placeholder="Enter full name"
          />
          <FormInput
            autoComplete="email"
            form={form}
            icon={FiMail}
            label="Email address"
            name="email"
            placeholder="you@company.com"
            type="email"
          />
          <FormInput
            autoComplete="tel"
            form={form}
            icon={FiPhone}
            label="Phone number"
            name="phone"
            placeholder="Enter phone number"
            type="tel"
          />
          <FormSelect
            form={form}
            name="roleId"
            label="Role"
            icon={FiShield}
            placeholder={loadingRoles ? "Loading roles..." : "Select a role"}
            disabled={loadingRoles}
            options={roles.map((role) => ({
              value: role.id,
              label: role.name,
            }))}
          />
          {!isEditing && (
            <>
              <div className="relative">
                <FormInput
                  autoComplete="new-password"
                  form={form}
                  icon={FiLock}
                  label="Password"
                  name="password"
                  placeholder="Minimum 8 characters"
                  type={showPassword ? "text" : "password"}
                />
                <button
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-2 top-[34px] grid size-10 place-items-center rounded-lg text-slate-400 hover:bg-slate-100"
                  onClick={togglePassword}
                  type="button"
                >
                  {showPassword ? (
                    <FiEyeOff className="size-5" />
                  ) : (
                    <FiEye className="size-5" />
                  )}
                </button>
              </div>
              <FormInput
                autoComplete="new-password"
                form={form}
                icon={FiLock}
                label="Confirm password"
                name="confirmPassword"
                placeholder="Enter password again"
                type={showPassword ? "text" : "password"}
              />
            </>
          )}
        </div>

        {!isEditing && (
          <p className="mt-5 rounded-xl bg-teal-50 px-4 py-3 text-sm text-teal-800">
            Employee ID is generated automatically after the user is created.
          </p>
        )}

        <FormActions
          cancelTo="/users"
          disabled={loadingRoles}
          saving={saving}
          submitLabel={submitLabel}
        />
      </form>
    </section>
  );
};

export default AddUser;
