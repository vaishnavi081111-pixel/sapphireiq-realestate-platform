
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  CalendarDays,
  Clock,
  MapPin,
  Home,
  LoaderCircle,
  ArrowLeft,
  ClipboardList,
  AlertCircle,
} from "lucide-react";

import {
  getMyAppointments,
} from "../../services/appointmentService";

import type {
  Appointment,
} from "../../services/appointmentService";

const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

const getStatusStyle = (status: Appointment["status"]) => {
  switch (status) {
    case "Confirmed":
      return "bg-green-100 text-green-700";
    case "Cancelled":
      return "bg-red-100 text-red-700";
    case "Completed":
      return "bg-blue-100 text-blue-700";
    default:
      return "bg-yellow-100 text-yellow-700";
  }
};

export default function MyAppointmentsPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        setLoading(true);
        setError("");

        const result = await getMyAppointments();
        setAppointments(result.appointments || []);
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

    fetchAppointments();
  }, []);

  if (loading) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center">
        <LoaderCircle
          size={42}
          className="animate-spin text-blue-600"
        />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 px-5 py-12">
      <div className="mx-auto max-w-6xl">

        <Link
          to="/dashboard"
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-blue-600"
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </Link>

        <div className="mt-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 md:text-4xl">
              My Appointments
            </h1>
            <p className="mt-2 text-slate-500">
              Manage and track your property visit requests.
            </p>
          </div>

          <Link
            to="/properties"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
          >
            <Home size={18} />
            Explore Properties
          </Link>
        </div>

        {error && (
          <div className="mt-8 flex items-center gap-3 rounded-xl bg-red-50 p-5 text-red-700">
            <AlertCircle size={22} />
            <p>{error}</p>
          </div>
        )}

        {!error && appointments.length === 0 && (
          <div className="mt-10 rounded-2xl bg-white px-6 py-16 text-center shadow-sm">
            <ClipboardList
              size={55}
              className="mx-auto text-slate-300"
            />

            <h2 className="mt-5 text-2xl font-bold text-slate-800">
              No Appointments Yet
            </h2>

            <p className="mt-3 text-slate-500">
              You haven't booked any property visits yet.
            </p>

            <Link
              to="/properties"
              className="mt-7 inline-block rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
            >
              Browse Properties
            </Link>
          </div>
        )}

        <div className="mt-8 space-y-6">
          {appointments.map((appointment) => {
            const property = appointment.property;

            return (
              <article
                key={appointment._id}
                className="overflow-hidden rounded-2xl bg-white shadow-sm transition hover:shadow-md"
              >
                <div className="grid md:grid-cols-[260px_1fr]">

                  <div className="h-56 bg-slate-200 md:h-full">
                    {property?.images?.[0] ? (
                      <img
                        src={property.images[0]}
                        alt={property.title}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center">
                        <Home
                          size={55}
                          className="text-slate-400"
                        />
                      </div>
                    )}
                  </div>

                  <div className="p-6">
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                      <div>
                        <h2 className="text-xl font-bold text-slate-900">
                          {property?.title || "Property unavailable"}
                        </h2>

                        {property && (
                          <>
                            <p className="mt-2 flex items-center gap-2 text-sm text-slate-500">
                              <MapPin size={16} />
                              {property.address}, {property.city}
                            </p>

                            <p className="mt-3 text-lg font-bold text-blue-700">
                              {formatPrice(property.price)}
                            </p>
                          </>
                        )}
                      </div>

                      <span
                        className={`w-fit rounded-full px-4 py-2 text-xs font-bold ${getStatusStyle(
                          appointment.status
                        )}`}
                      >
                        {appointment.status}
                      </span>
                    </div>

                    <div className="mt-6 grid gap-4 border-t border-slate-100 pt-5 sm:grid-cols-2">
                      <div className="flex items-center gap-3">
                        <CalendarDays className="text-blue-600" />

                        <div>
                          <p className="text-xs text-slate-500">
                            Appointment Date
                          </p>
                          <p className="font-semibold">
                            {formatDate(appointment.appointmentDate)}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <Clock className="text-blue-600" />

                        <div>
                          <p className="text-xs text-slate-500">
                            Appointment Time
                          </p>
                          <p className="font-semibold">
                            {appointment.appointmentTime}
                          </p>
                        </div>
                      </div>
                    </div>

                    {appointment.message && (
                      <div className="mt-5 rounded-lg bg-slate-50 p-4">
                        <p className="text-xs font-semibold text-slate-500">
                          Your Message
                        </p>
                        <p className="mt-1 text-sm text-slate-700">
                          {appointment.message}
                        </p>
                      </div>
                    )}

                    {property && (
                      <Link
                        to={`/properties/${property._id}`}
                        className="mt-5 inline-block font-semibold text-blue-600 hover:text-blue-800"
                      >
                        View Property →
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </main>
  );
}
