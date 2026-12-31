
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  CalendarDays,
  Clock,
  MapPin,
  CheckCircle,
  XCircle,
  RefreshCw,
  Building2,
} from "lucide-react";

import {
  getHostAppointments,
  updateAppointmentStatus,
  type Appointment,
  type AppointmentUser,
} from "../../services/appointmentService";

const HostAppointmentsPage = () => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const fetchAppointments = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getHostAppointments();
      setAppointments(response.appointments || []);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load appointments"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const handleStatusUpdate = async (
    id: string,
    status: "Confirmed" | "Cancelled"
  ) => {
    try {
      setUpdatingId(id);
      setError("");

      const response = await updateAppointmentStatus(id, status);

      setAppointments((previous) =>
        previous.map((appointment) =>
          appointment._id === id
            ? response.appointment
            : appointment
        )
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to update appointment"
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const getStatusStyle = (status: Appointment["status"]) => {
    switch (status) {
      case "Confirmed":
        return "bg-green-100 text-green-700";
      case "Cancelled":
        return "bg-red-100 text-red-700";
      case "Completed":
        return "bg-blue-100 text-blue-700";
      default:
        return "bg-amber-100 text-amber-700";
    }
  };

  const formatDate = (date: string) =>
    new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });

  const getCustomer = (
    user?: AppointmentUser | string
  ) => {
    if (!user || typeof user === "string") {
      return { name: "Customer", email: "Not available" };
    }

    return user;
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <RefreshCw className="animate-spin text-blue-700" size={32} />
        <span className="ml-3 text-slate-600">
          Loading appointment requests...
        </span>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 px-5 py-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-semibold uppercase tracking-wider text-blue-700">
              Host Dashboard
            </p>

            <h1 className="mt-2 text-3xl font-bold text-slate-900">
              Appointment Requests
            </h1>

            <p className="mt-2 text-slate-600">
              Review and manage property viewing requests.
            </p>
          </div>

          <button
            type="button"
            onClick={fetchAppointments}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-3 font-semibold text-slate-700 hover:bg-slate-100"
          >
            <RefreshCw size={18} />
            Refresh
          </button>
        </div>

        {error && (
          <div className="mb-6 rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">
            {error}
          </div>
        )}

        <div className="mb-6 rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">
            Total appointment requests
          </p>
          <p className="mt-1 text-3xl font-bold text-slate-900">
            {appointments.length}
          </p>
        </div>

        {appointments.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center">
            <CalendarDays
              size={48}
              className="mx-auto text-slate-400"
            />

            <h2 className="mt-5 text-xl font-bold text-slate-900">
              No appointment requests yet
            </h2>

            <p className="mt-2 text-slate-600">
              Customer viewing requests for your properties will appear here.
            </p>

            <Link
              to="/dashboard"
              className="mt-6 inline-block font-semibold text-blue-700 hover:underline"
            >
              Back to Dashboard
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {appointments.map((appointment) => {
              const customer = getCustomer(appointment.user);
              const property = appointment.property;

              return (
                <article
                  key={appointment._id}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
                >
                  <div className="grid md:grid-cols-[240px_1fr]">
                    <div className="h-52 bg-slate-100 md:h-full">
                      {property?.images?.[0] ? (
                        <img
                          src={property.images[0]}
                          alt={property.title}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center">
                          <Building2
                            size={48}
                            className="text-slate-400"
                          />
                        </div>
                      )}
                    </div>

                    <div className="p-6">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <h2 className="text-xl font-bold text-slate-900">
                            {property?.title || "Property unavailable"}
                          </h2>

                          <p className="mt-2 flex items-center gap-2 text-sm text-slate-500">
                            <MapPin size={16} />
                            {property?.address || property?.city || "Location unavailable"}
                          </p>

                          {property && (
                            <p className="mt-2 font-semibold text-blue-700">
                              ₹{property.price.toLocaleString("en-IN")}
                            </p>
                          )}
                        </div>

                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(appointment.status)}`}
                        >
                          {appointment.status}
                        </span>
                      </div>

                      <div className="mt-5 grid gap-4 sm:grid-cols-2">
                        <div>
                          <p className="text-xs font-semibold uppercase text-slate-400">
                            Customer
                          </p>
                          <p className="mt-1 font-semibold text-slate-800">
                            {customer.name}
                          </p>
                          <p className="break-all text-sm text-slate-500">
                            {customer.email}
                          </p>
                        </div>

                        <div>
                          <p className="text-xs font-semibold uppercase text-slate-400">
                            Requested viewing
                          </p>

                          <p className="mt-2 flex items-center gap-2 text-sm text-slate-700">
                            <CalendarDays size={16} />
                            {formatDate(appointment.appointmentDate)}
                          </p>

                          <p className="mt-2 flex items-center gap-2 text-sm text-slate-700">
                            <Clock size={16} />
                            {appointment.appointmentTime}
                          </p>
                        </div>
                      </div>

                      {appointment.message && (
                        <div className="mt-5 rounded-lg bg-slate-50 p-4">
                          <p className="text-xs font-semibold uppercase text-slate-400">
                            Customer message
                          </p>
                          <p className="mt-2 text-sm text-slate-700">
                            {appointment.message}
                          </p>
                        </div>
                      )}

                      {appointment.status === "Pending" && (
                        <div className="mt-6 flex flex-wrap gap-3">
                          <button
                            type="button"
                            disabled={updatingId === appointment._id}
                            onClick={() =>
                              handleStatusUpdate(
                                appointment._id,
                                "Confirmed"
                              )
                            }
                            className="inline-flex items-center gap-2 rounded-lg bg-green-600 px-5 py-3 font-semibold text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            <CheckCircle size={18} />
                            Confirm
                          </button>

                          <button
                            type="button"
                            disabled={updatingId === appointment._id}
                            onClick={() =>
                              handleStatusUpdate(
                                appointment._id,
                                "Cancelled"
                              )
                            }
                            className="inline-flex items-center gap-2 rounded-lg border border-red-200 px-5 py-3 font-semibold text-red-600 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            <XCircle size={18} />
                            Cancel
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
};

export default HostAppointmentsPage;
