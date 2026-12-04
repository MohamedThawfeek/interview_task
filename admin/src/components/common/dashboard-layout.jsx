import { useMemo, useState } from "react";
import {
  FiCreditCard,
  FiHome,
  FiLogOut,
  FiMenu,
  FiShield,
  FiUser,
  FiUsers,
  FiX,
} from "react-icons/fi";
import { useDispatch, useSelector } from "react-redux";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import { clearUserDetails } from "../../redux/slice/auth";
import ApiRequest from "../../service/axios";

const menuItems = [
  { label: "Home", path: "/", icon: FiHome },
  { label: "Users", path: "/users", icon: FiUsers },
  { label: "Roles", path: "/roles", icon: FiShield },
  { label: "Order", path: "/order", icon: FiCreditCard },
];

const DashboardLayout = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user_details);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const displayName = user?.name || "Mohamed Thawfeek";
  const initials = useMemo(
    () =>
      displayName
        .split(" ")
        .map((part) => part[0])
        .slice(0, 2)
        .join("")
        .toUpperCase(),
    [displayName],
  );

  const handleLogout = async () => {
    try {
      setLoggingOut(true);
      await ApiRequest.get("/user/logout");
      dispatch(clearUserDetails());
      toast.success("Logged out successfully");
      navigate("/login", { replace: true });
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to log out");
    } finally {
      setLoggingOut(false);
    }
  };

  return (
    <div className="flex h-dvh flex-col gap-3 overflow-hidden bg-[#f4f5f7] p-3 sm:p-4">
      <header className="relative z-30 flex h-20 shrink-0 items-center justify-between rounded-2xl bg-[#a7b2a7] px-4 shadow-[0_10px_24px_rgba(15,23,42,0.13)] sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <button
            aria-label="Open navigation"
            className="grid size-10 shrink-0 place-items-center rounded-xl text-white transition hover:bg-white/15 focus:outline-none focus:ring-2 focus:ring-white lg:hidden"
            onClick={() => setSidebarOpen(true)}
            type="button"
          >
            <FiMenu className="size-6" aria-hidden="true" />
          </button>
          <p className="truncate text-xl font-medium text-white sm:text-2xl">
            Welcome {displayName}
          </p>
        </div>

        <div className="relative ml-3">
          <button
            aria-label="Open profile menu"
            className="grid size-12 place-items-center rounded-full border border-white bg-[#647166] text-sm font-semibold text-white transition hover:bg-[#59645b] focus:outline-none focus:ring-4 focus:ring-white/35"
            onClick={() => navigate("/profile")}
            type="button"
          >
            {initials}
          </button>
        </div>
      </header>

      <div className="flex min-h-0 flex-1 gap-3">
        {sidebarOpen && (
          <button
            aria-label="Close navigation"
            className="fixed inset-0 z-40 bg-slate-950/35 lg:hidden"
            onClick={() => setSidebarOpen(false)}
            type="button"
          />
        )}

        <aside
          className={`fixed inset-y-3 left-3 z-50 flex w-64 flex-col rounded-2xl bg-white p-2 shadow-2xl transition-transform duration-200 lg:static lg:z-0 lg:h-full lg:w-52 lg:translate-x-0 lg:shadow-none ${
            sidebarOpen ? "translate-x-0" : "translate-x-[-110%]"
          }`}
        >
          <div className="mb-2 flex h-14 items-center justify-between px-3 lg:hidden">
            <div className="flex items-center gap-3 font-semibold text-slate-800">
              <span className="grid size-9 place-items-center rounded-xl bg-[#eef1ec] text-[#667066]">
                <FiUser className="size-5" aria-hidden="true" />
              </span>
              Menu
            </div>
            <button
              aria-label="Close navigation"
              className="grid size-9 place-items-center rounded-lg text-slate-500 hover:bg-slate-100"
              onClick={() => setSidebarOpen(false)}
              type="button"
            >
              <FiX className="size-5" aria-hidden="true" />
            </button>
          </div>

          <nav
            className="min-h-0 flex-1 space-y-1 overflow-y-auto"
            aria-label="Main navigation"
          >
            {menuItems.map(({ label, path, icon: Icon }) => (
              <NavLink
                className={({ isActive }) =>
                  `flex min-h-12 items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] font-medium transition ${
                    isActive
                      ? "bg-[#f1e7e3] text-[#754c37]"
                      : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                  }`
                }
                end={path === "/"}
                key={path}
                onClick={() => {
                  setSidebarOpen(false);
                }}
                to={path}
              >
                <Icon className="size-5 shrink-0" aria-hidden="true" />
                <span>{label}</span>
              </NavLink>
            ))}
          </nav>

          <button
            className="mt-2 flex min-h-12 items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] font-medium text-slate-500 transition hover:bg-rose-50 hover:text-rose-600 disabled:opacity-60"
            disabled={loggingOut}
            onClick={handleLogout}
            type="button"
          >
            <FiLogOut className="size-5" aria-hidden="true" />
            {loggingOut ? "Logging out..." : "Logout"}
          </button>
        </aside>

        <main className="min-h-0 min-w-0 flex-1 overflow-y-auto rounded-2xl px-4 py-3 sm:px-6 sm:py-4">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
