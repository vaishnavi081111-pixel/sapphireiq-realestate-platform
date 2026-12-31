
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import {
  UserRound,
  Mail,
  ShieldCheck,
  Building2,
  Search,
  LogOut,
  CalendarCheck,
} from "lucide-react";

const DashboardPage = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <div className="min-h-screen bg-slate-50 px-5 py-12">
      <div className="mx-auto max-w-6xl">

        {/* Welcome Section */}
        <div className="mb-10">
          <p className="text-sm font-semibold uppercase tracking-wider text-blue-700">
            My Account
          </p>

          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            Welcome, {user?.name || "User"}!
          </h1>

          <p className="mt-2 text-slate-600">
            Manage your SapphireIQ account from your dashboard.
          </p>
        </div>

        {/* Account Information */}
        <div className="grid gap-6 md:grid-cols-3">

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100">
              <UserRound className="text-blue-700" />
            </div>

            <h2 className="font-semibold text-slate-900">
              Full Name
            </h2>

            <p className="mt-2 text-slate-600">
              {user?.name || "Not available"}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100">
              <Mail className="text-blue-700" />
            </div>

            <h2 className="font-semibold text-slate-900">
              Email Address
            </h2>

            <p className="mt-2 break-all text-slate-600">
              {user?.email || "Not available"}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100">
              <ShieldCheck className="text-blue-700" />
            </div>

            <h2 className="font-semibold text-slate-900">
              Account Role
            </h2>

            <p className="mt-2 capitalize text-slate-600">
              {user?.role || "User"}
            </p>
          </div>

        </div>

        {/* Quick Actions */}
        <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <h2 className="text-xl font-bold text-slate-900">
            Quick Actions
          </h2>

          <p className="mt-2 text-slate-600">
            Explore properties or manage your account.
          </p>

          <div className="mt-6 flex flex-wrap gap-4">

            <Link
              to="/properties"
              className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white transition hover:bg-blue-800"
            >
              <Search size={18} />
              Explore Properties
            </Link>

            {/* Host-only Appointment Management */}
            {user?.role === "host" && (
              <Link
                to="/host-appointments"
                className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-3 font-semibold text-white transition hover:bg-emerald-700"
              >
                <CalendarCheck size={18} />
                Manage Appointments
              </Link>
            )}

            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-5 py-3 font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              <Building2 size={18} />
              Back to Home
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-2 rounded-lg border border-red-200 px-5 py-3 font-semibold text-red-600 transition hover:bg-red-50"
            >
              <LogOut size={18} />
              Logout
            </button>

          </div>
        </div>

      </div>
    </div>
  );
};

export default DashboardPage;
