import {
  FiEye,
  FiEyeOff,
  FiHash,
  FiLock,
  FiMail,
  FiPhone,
  FiSave,
  FiShield,
  FiUser,
} from "react-icons/fi";
import useProfile from "../../hooks/auth/profile";

const fields = [
  {
    id: "name",
    label: "Full name",
    icon: FiUser,
    placeholder: "Enter your full name",
    type: "text",
    autoComplete: "name",
    readOnly: false,
  },
  {
    id: "email",
    label: "Email address",
    icon: FiMail,
    placeholder: "you@company.com",
    type: "email",
    autoComplete: "email",
    readOnly: true,
  },
  {
    id: "phone",
    label: "Phone number",
    icon: FiPhone,
    placeholder: "Enter your phone number",
    type: "tel",
    autoComplete: "tel",
    readOnly: false,
  },
];

const Profile = () => {
  const {
    activeTab,
    setActiveTab,
    loadingUser,
    saving,
    savingPassword,
    showPassword,
    showConfirmPassword,
    togglePassword,
    toggleConfirmPassword,
    profileForm,
    passwordForm,
  } = useProfile();
  const {
    errors,
    handleBlur,
    handleChange,
    handleSubmit,
    resetForm,
    touched,
    values,
  } = profileForm;

  if (loadingUser) {
    return (
      <div className="grid min-h-[60vh] place-items-center">
        <div className="text-center">
          <span className="mx-auto block size-10 animate-spin rounded-full border-4 border-teal-100 border-t-teal-600" />
          <p className="mt-4 text-sm font-medium text-slate-500">
            Loading profile...
          </p>
        </div>
      </div>
    );
  }

  return (
    <section className="mx-auto w-full max-w-5xl ">
      <div className="mb-7">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-700">
          Account settings
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">
          My profile
        </h1>
        <p className="mt-2 text-base text-slate-500">
          Keep your personal and contact information up to date.
        </p>
      </div>

      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-200/60">
        <div className="p-6 sm:p-8 lg:p-10">
          <div
            aria-label="Profile settings"
            className="grid w-full grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1 sm:w-fit sm:grid-cols-[170px_150px]"
            role="tablist"
          >
            <button
              aria-controls="details-panel"
              aria-selected={activeTab === "details"}
              className={`flex h-11 items-center justify-center gap-2 rounded-lg px-3 text-sm font-semibold transition ${
                activeTab === "details"
                  ? "bg-white text-slate-950 shadow-sm"
                  : "text-slate-500 hover:text-slate-800"
              }`}
              id="details-tab"
              onClick={() => setActiveTab("details")}
              role="tab"
              type="button"
            >
              <FiUser className="size-4" aria-hidden="true" />
              Personal details
            </button>
            <button
              aria-controls="password-panel"
              aria-selected={activeTab === "password"}
              className={`flex h-11 items-center justify-center gap-2 rounded-lg px-3 text-sm font-semibold transition ${
                activeTab === "password"
                  ? "bg-white text-slate-950 shadow-sm"
                  : "text-slate-500 hover:text-slate-800"
              }`}
              id="password-tab"
              onClick={() => setActiveTab("password")}
              role="tab"
              type="button"
            >
              <FiLock className="size-4" aria-hidden="true" />
              Password
            </button>
          </div>

          {activeTab === "details" && (
            <div
              aria-labelledby="details-tab"
              className="mt-7"
              id="details-panel"
              role="tabpanel"
            >
              <div>
                <h2 className="text-xl font-bold text-slate-950">
                  Personal information
                </h2>
                <p className="mt-1 text-sm leading-6 text-slate-500">
                  Update the details used across your admin workspace.
                </p>
              </div>

              <form
                className="mt-7 grid gap-5 md:grid-cols-2 lg:grid-cols-6"
                onSubmit={handleSubmit}
                noValidate
              >
                {fields.map(
                  ({
                    id,
                    label,
                    icon: Icon,
                    placeholder,
                    type,
                    autoComplete,
                    readOnly,
                  }) => {
                    const hasError = touched[id] && errors[id];

                    return (
                      <div
                        className={
                          id === "phone" ? "lg:col-span-2" : "lg:col-span-3"
                        }
                        key={id}
                      >
                        <label
                          className="mb-2 block text-sm font-semibold text-slate-700"
                          htmlFor={id}
                        >
                          {label}
                        </label>
                        <div className="relative">
                          <Icon
                            className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-slate-400"
                            aria-hidden="true"
                          />
                          <input
                            aria-describedby={
                              hasError ? `${id}-error` : undefined
                            }
                            aria-invalid={Boolean(hasError)}
                            autoComplete={autoComplete}
                            className={`h-13 w-full rounded-xl border bg-white pl-12 pr-4 text-base text-slate-950 outline-none transition placeholder:text-slate-400 focus:ring-4 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-600 ${
                              hasError
                                ? "border-rose-400 focus:border-rose-500 focus:ring-rose-100"
                                : "border-slate-300 focus:border-teal-600 focus:ring-teal-100"
                            }`}
                            id={id}
                            name={id}
                            onBlur={handleBlur}
                            onChange={handleChange}
                            placeholder={placeholder}
                            type={type}
                            value={values[id]}
                            disabled={readOnly}
                          />
                        </div>
                        {hasError && (
                          <p
                            className="mt-2 text-sm text-rose-600"
                            id={`${id}-error`}
                          >
                            {errors[id]}
                          </p>
                        )}
                      </div>
                    );
                  },
                )}

                <div className="lg:col-span-2">
                  <label
                    className="mb-2 block text-sm font-semibold text-slate-700"
                    htmlFor="employee_id"
                  >
                    Employee ID
                  </label>
                  <div className="relative">
                    <FiHash
                      className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-slate-400"
                      aria-hidden="true"
                    />
                    <input
                      className="h-13 w-full cursor-not-allowed rounded-xl border border-slate-200 bg-slate-100 pl-12 pr-4 text-base text-slate-500 outline-none"
                      id="employee_id"
                      name="employee_id"
                      readOnly
                      type="text"
                      value={values.employee_id}
                    />
                  </div>
                  <p className="mt-2 text-sm text-slate-400">
                    Employee ID is assigned by your administrator.
                  </p>
                </div>

                <div className="lg:col-span-2">
                  <label
                    className="mb-2 block text-sm font-semibold text-slate-700"
                    htmlFor="role_name"
                  >
                    Role name
                  </label>
                  <div className="relative">
                    <FiShield
                      className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-slate-400"
                      aria-hidden="true"
                    />
                    <input
                      className="h-13 w-full cursor-not-allowed rounded-xl border border-slate-200 bg-slate-100 pl-12 pr-4 text-base text-slate-500 outline-none"
                      id="role_name"
                      name="role_name"
                      readOnly
                      type="text"
                      value={values.role_name}
                    />
                  </div>
                  <p className="mt-2 text-sm text-slate-400">
                    Role is assigned by your administrator.
                  </p>
                </div>

                <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end md:col-span-2 lg:col-span-6">
                  <button
                    className="h-12 rounded-xl border border-slate-300 px-5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus:outline-none focus:ring-4 focus:ring-slate-100 disabled:opacity-60"
                    disabled={saving}
                    onClick={() => resetForm()}
                    type="button"
                  >
                    Reset changes
                  </button>
                  <button
                    className="flex h-12 items-center justify-center gap-2 rounded-xl bg-slate-950 px-6 text-sm font-semibold text-white shadow-lg shadow-slate-950/15 transition hover:bg-slate-800 focus:outline-none focus:ring-4 focus:ring-teal-200 disabled:cursor-not-allowed disabled:opacity-65"
                    disabled={saving}
                    type="submit"
                  >
                    {saving ? (
                      <span className="size-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    ) : (
                      <FiSave className="size-4" aria-hidden="true" />
                    )}
                    {saving ? "Saving..." : "Save changes"}
                  </button>
                </div>
              </form>
            </div>
          )}

          {activeTab === "password" && (
            <div
              aria-labelledby="password-tab"
              className="mt-7"
              id="password-panel"
              role="tabpanel"
            >
              <div>
                <h2 className="text-xl font-bold text-slate-950">
                  Change password
                </h2>
                <p className="mt-1 text-sm leading-6 text-slate-500">
                  Use at least 8 characters for your new password.
                </p>
              </div>

              <form
                className="mt-7 grid gap-5 md:grid-cols-2"
                onSubmit={passwordForm.handleSubmit}
                noValidate
              >
                <div>
                  <label
                    className="mb-2 block text-sm font-semibold text-slate-700"
                    htmlFor="password"
                  >
                    Password
                  </label>
                  <div className="relative">
                    <FiLock
                      className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-slate-400"
                      aria-hidden="true"
                    />
                    <input
                      aria-describedby={
                        passwordForm.touched.password &&
                        passwordForm.errors.password
                          ? "password-error"
                          : undefined
                      }
                      aria-invalid={Boolean(
                        passwordForm.touched.password &&
                        passwordForm.errors.password,
                      )}
                      autoComplete="new-password"
                      className={`h-13 w-full rounded-xl border bg-white pl-12 pr-12 text-base text-slate-950 outline-none transition placeholder:text-slate-400 focus:ring-4 ${
                        passwordForm.touched.password &&
                        passwordForm.errors.password
                          ? "border-rose-400 focus:border-rose-500 focus:ring-rose-100"
                          : "border-slate-300 focus:border-teal-600 focus:ring-teal-100"
                      }`}
                      id="password"
                      name="password"
                      onBlur={passwordForm.handleBlur}
                      onChange={passwordForm.handleChange}
                      placeholder="Enter a new password"
                      type={showPassword ? "text" : "password"}
                      value={passwordForm.values.password}
                    />
                    <button
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                      className="absolute right-2 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 focus:outline-none focus:ring-2 focus:ring-teal-500"
                      onClick={togglePassword}
                      type="button"
                    >
                      {showPassword ? (
                        <FiEyeOff className="size-5" aria-hidden="true" />
                      ) : (
                        <FiEye className="size-5" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                  {passwordForm.touched.password &&
                    passwordForm.errors.password && (
                      <p
                        className="mt-2 text-sm text-rose-600"
                        id="password-error"
                      >
                        {passwordForm.errors.password}
                      </p>
                    )}
                </div>

                <div>
                  <label
                    className="mb-2 block text-sm font-semibold text-slate-700"
                    htmlFor="confirmPassword"
                  >
                    Confirm password
                  </label>
                  <div className="relative">
                    <FiLock
                      className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-slate-400"
                      aria-hidden="true"
                    />
                    <input
                      aria-describedby={
                        passwordForm.touched.confirmPassword &&
                        passwordForm.errors.confirmPassword
                          ? "confirm-password-error"
                          : undefined
                      }
                      aria-invalid={Boolean(
                        passwordForm.touched.confirmPassword &&
                        passwordForm.errors.confirmPassword,
                      )}
                      autoComplete="new-password"
                      className={`h-13 w-full rounded-xl border bg-white pl-12 pr-12 text-base text-slate-950 outline-none transition placeholder:text-slate-400 focus:ring-4 ${
                        passwordForm.touched.confirmPassword &&
                        passwordForm.errors.confirmPassword
                          ? "border-rose-400 focus:border-rose-500 focus:ring-rose-100"
                          : "border-slate-300 focus:border-teal-600 focus:ring-teal-100"
                      }`}
                      id="confirmPassword"
                      name="confirmPassword"
                      onBlur={passwordForm.handleBlur}
                      onChange={passwordForm.handleChange}
                      placeholder="Enter the password again"
                      type={showConfirmPassword ? "text" : "password"}
                      value={passwordForm.values.confirmPassword}
                    />
                    <button
                      aria-label={
                        showConfirmPassword
                          ? "Hide confirm password"
                          : "Show confirm password"
                      }
                      className="absolute right-2 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 focus:outline-none focus:ring-2 focus:ring-teal-500"
                      onClick={toggleConfirmPassword}
                      type="button"
                    >
                      {showConfirmPassword ? (
                        <FiEyeOff className="size-5" aria-hidden="true" />
                      ) : (
                        <FiEye className="size-5" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                  {passwordForm.touched.confirmPassword &&
                    passwordForm.errors.confirmPassword && (
                      <p
                        className="mt-2 text-sm text-rose-600"
                        id="confirm-password-error"
                      >
                        {passwordForm.errors.confirmPassword}
                      </p>
                    )}
                </div>

                <div className="rounded-xl border border-teal-100 bg-teal-50 px-4 py-3 text-sm leading-6 text-teal-800 md:col-span-2">
                  After changing your password, use the new password the next
                  time you sign in.
                </div>

                <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end md:col-span-2">
                  <button
                    className="h-12 rounded-xl border border-slate-300 px-5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus:outline-none focus:ring-4 focus:ring-slate-100 disabled:opacity-60"
                    disabled={savingPassword}
                    onClick={() => passwordForm.resetForm()}
                    type="button"
                  >
                    Clear
                  </button>
                  <button
                    className="flex h-12 items-center justify-center gap-2 rounded-xl bg-slate-950 px-6 text-sm font-semibold text-white shadow-lg shadow-slate-950/15 transition hover:bg-slate-800 focus:outline-none focus:ring-4 focus:ring-teal-200 disabled:cursor-not-allowed disabled:opacity-65"
                    disabled={savingPassword}
                    type="submit"
                  >
                    {savingPassword ? (
                      <span className="size-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    ) : (
                      <FiLock className="size-4" aria-hidden="true" />
                    )}
                    {savingPassword ? "Updating..." : "Update password"}
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Profile;
