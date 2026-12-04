import {
  FiActivity,
  FiBarChart2,
  FiCheckCircle,
  FiEye,
  FiEyeOff,
  FiLock,
  FiMail,
  FiPackage,
  FiShield,
} from "react-icons/fi";
import useAuth from "../../hooks/auth/auth";

const benefits = [
  {
    icon: FiActivity,
    title: "Live production status",
    description: "Follow every order from planning through completion.",
  },
  {
    icon: FiBarChart2,
    title: "Clear operational insights",
    description: "See priorities, progress, and deadlines in one place.",
  },
  {
    icon: FiShield,
    title: "Secure role-based access",
    description: "Give each team member exactly the access they need.",
  },
];

const Auth = () => {
  const {
    errors,
    handleChange,
    handleSubmit,
    values,
    showPassword,
    togglePassword,
    validationCheck,
    validationError,
    loader,
  } = useAuth();

  const emailError = validationError && errors.email;
  const passwordError = validationError && errors.password;

  return (
    <main className="min-h-screen bg-slate-950 lg:grid lg:grid-cols-[1.08fr_0.92fr]">
      <section className="relative hidden min-h-screen overflow-hidden border-r border-white/10 px-12 py-10 lg:flex lg:flex-col xl:px-20 xl:py-14">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(45,212,191,0.18),transparent_34%),radial-gradient(circle_at_85%_75%,rgba(59,130,246,0.18),transparent_34%)]" />
        <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(255,255,255,.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.06)_1px,transparent_1px)] [background-size:48px_48px]" />

        <div className="relative z-10 flex items-center gap-3">
          <span className="grid size-11 place-items-center rounded-xl bg-teal-400 text-slate-950 shadow-lg shadow-teal-400/20">
            <FiPackage className="size-6" aria-hidden="true" />
          </span>
          <div>
            <p className="text-lg font-bold tracking-tight text-white">
              SuDu AI
            </p>
            <p className="text-sm text-slate-400">Production Order Dashboard</p>
          </div>
        </div>

        <div className="relative z-10 my-auto max-w-2xl py-16">
          <span className="inline-flex items-center gap-2 rounded-full border border-teal-300/20 bg-teal-300/10 px-3 py-1.5 text-sm font-medium text-teal-200">
            <FiCheckCircle className="size-4" aria-hidden="true" />
            Built for modern production teams
          </span>
          <h1 className="mt-7 max-w-xl text-5xl font-semibold leading-[1.08] tracking-[-0.04em] text-white xl:text-6xl">
            Keep every order moving forward.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
            Plan work, monitor progress, and keep your team aligned from one
            focused operations workspace.
          </p>

          <div className="mt-12 grid max-w-xl gap-5">
            {benefits.map(({ icon: Icon, title, description }) => (
              <div key={title} className="flex items-start gap-4">
                <span className="mt-0.5 grid size-10 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/[0.06] text-teal-300">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-semibold text-white">{title}</h2>
                  <p className="mt-1 text-sm leading-6 text-slate-400">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="relative z-10 text-sm text-slate-500">
          Reliable operations, from shop floor to leadership.
        </p>
      </section>

      <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-50 px-5 py-10 sm:px-8 lg:bg-white">
        <div className="absolute -right-24 -top-24 size-72 rounded-full bg-teal-100/70 blur-3xl lg:hidden" />
        <div className="relative w-full max-w-md">
          <div className="mb-10 flex items-center gap-3 lg:hidden">
            <span className="grid size-11 place-items-center rounded-xl bg-slate-950 text-teal-300 shadow-lg">
              <FiPackage className="size-6" aria-hidden="true" />
            </span>
            <div>
              <p className="text-lg font-bold tracking-tight text-slate-950">
                SuDu AI
              </p>
              <p className="text-sm text-slate-500">Order Dashboard</p>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/60 sm:p-9 lg:border-0 lg:p-0 lg:shadow-none">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-700">
                Admin workspace
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                Welcome back
              </h2>
              <p className="mt-3 text-base leading-7 text-slate-500">
                Sign in with your work account to continue to the dashboard.
              </p>
            </div>

            <form className="mt-8 space-y-5" onSubmit={handleSubmit} noValidate>
              <div className="relative">
                <label
                  className="mb-2 block text-sm font-semibold text-slate-700"
                  htmlFor="email"
                >
                  Email address
                </label>
                <div className="relative">
                  <FiMail
                    className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    autoComplete="email"
                    autoFocus
                    className={`h-13 w-full rounded-xl border bg-white pl-12 pr-4 text-base text-slate-950 outline-none transition placeholder:text-slate-400 focus:ring-4 ${
                      emailError
                        ? "border-rose-400 focus:border-rose-500 focus:ring-rose-100"
                        : "border-slate-300 focus:border-teal-600 focus:ring-teal-100"
                    }`}
                    id="email"
                    name="email"
                    onChange={handleChange}
                    placeholder="you@company.com"
                    type="email"
                    value={values.email}
                    aria-describedby={emailError ? "email-error" : undefined}
                    aria-invalid={Boolean(emailError)}
                  />
                </div>
                {emailError && (
                  <p
                    className="mt-2 text-sm text-rose-600 absolute top-[92%]"
                    id="email-error"
                  >
                    {errors.email}
                  </p>
                )}
              </div>

              <div className="relative">
                <div className="mb-2 flex items-center justify-between gap-4">
                  <label
                    className="block text-sm font-semibold text-slate-700"
                    htmlFor="password"
                  >
                    Password
                  </label>
                </div>
                <div className="relative">
                  <FiLock
                    className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    autoComplete="current-password"
                    className={`h-13 w-full rounded-xl border bg-white pl-12 pr-12 text-base text-slate-950 outline-none transition placeholder:text-slate-400 focus:ring-4 ${
                      passwordError
                        ? "border-rose-400 focus:border-rose-500 focus:ring-rose-100"
                        : "border-slate-300 focus:border-teal-600 focus:ring-teal-100"
                    }`}
                    id="password"
                    name="password"
                    onChange={handleChange}
                    placeholder="Enter your password"
                    type={showPassword ? "text" : "password"}
                    value={values.password}
                    aria-describedby={
                      passwordError ? "password-error" : undefined
                    }
                    aria-invalid={Boolean(passwordError)}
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
                {passwordError && (
                  <p
                    className="mt-2 text-sm text-rose-600 absolute top-[92%]"
                    id="password-error"
                  >
                    {errors.password}
                  </p>
                )}
              </div>

              <button
                className="flex h-13 w-full items-center justify-center gap-3 rounded-xl bg-slate-950 px-5 text-base font-semibold text-white shadow-lg shadow-slate-950/15 transition hover:bg-slate-800 focus:outline-none focus:ring-4 focus:ring-teal-200 disabled:cursor-not-allowed disabled:opacity-65 mt-10!"
                disabled={loader}
                onClick={validationCheck}
                type="submit"
              >
                {loader && (
                  <span
                    className="size-5 animate-spin rounded-full border-2 border-white/30 border-t-white"
                    aria-hidden="true"
                  />
                )}
                {loader ? "Signing in…" : "Sign in to dashboard"}
              </button>
            </form>

            <div className="mt-7 flex items-center justify-center gap-2 text-sm text-slate-500">
              <FiShield className="size-4 text-teal-700" aria-hidden="true" />
              <span>Your session is protected with a secure cookie.</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Auth;
