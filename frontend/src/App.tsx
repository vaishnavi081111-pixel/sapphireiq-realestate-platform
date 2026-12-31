
import {
  BrowserRouter,
  Routes,
  Route,
  Outlet,
  Link,
} from "react-router-dom";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

import HostAppointmentsPage from "./pages/appointments/HostAppointmentsPage";
import PropertiesPage from "./pages/properties/PropertiesPage";
import PropertyDetailsPage from "./pages/properties/PropertyDetailsPage";
import MyAppointmentsPage from "./pages/appointments/MyAppointmentsPage";

import LoginPage from "./pages/auth/LoginPage";
import RegisterPage from "./pages/auth/RegisterPage";
import DashboardPage from "./pages/dashboard/DashboardPage";

import ProtectedRoute from "./components/common/ProtectedRoute";

function MainLayout() {
  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
    </>
  );
}

function HomePage() {
  return (
    <main>
      <section className="flex min-h-[75vh] items-center bg-slate-900 px-5 text-white">
        <div className="mx-auto w-full max-w-7xl">
          <p className="mb-4 font-semibold text-blue-400">
            WELCOME TO SAPPHIREIQ REAL ESTATE
          </p>

          <h1 className="max-w-3xl text-4xl font-bold leading-tight md:text-6xl">
            Find Your Perfect Property With Confidence
          </h1>

          <p className="mt-6 max-w-xl text-lg text-slate-300">
            Discover properties, explore opportunities and
            find a place that feels like home.
          </p>

          <Link
            to="/properties"
            className="mt-8 inline-block rounded-lg bg-blue-600 px-7 py-3 font-semibold text-white hover:bg-blue-700"
          >
            Explore Properties
          </Link>
        </div>
      </section>
    </main>
  );
}

function AboutPage() {
  return (
    <main className="mx-auto min-h-[60vh] max-w-7xl px-5 py-20">
      <h1 className="text-4xl font-bold">About SapphireIQ</h1>

      <p className="mt-5 max-w-2xl text-slate-600">
        SapphireIQ helps people discover properties and
        explore real estate opportunities with confidence.
      </p>
    </main>
  );
}

function ContactPage() {
  return (
    <main className="mx-auto min-h-[60vh] max-w-7xl px-5 py-20">
      <h1 className="text-4xl font-bold">Contact Us</h1>

      <p className="mt-5 text-slate-600">
        Have questions? Get in touch with our team.
      </p>
    </main>
  );
}

function NotFoundPage() {
  return (
    <main className="flex min-h-[60vh] flex-col items-center justify-center">
      <h1 className="text-5xl font-bold">404</h1>

      <p className="mt-3 text-slate-600">
        Page not found.
      </p>

      <Link to="/" className="mt-5 text-blue-600">
        Back to Home
      </Link>
    </main>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Authentication routes */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Main application routes */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />

          <Route path="/properties" element={<PropertiesPage />} />

          <Route
            path="/properties/:id"
            element={<PropertyDetailsPage />}
          />

          <Route path="/about" element={<AboutPage />} />

          <Route path="/contact" element={<ContactPage />} />

          {/* Protected routes */}
          <Route element={<ProtectedRoute />}>
            <Route
              path="/dashboard"
              element={<DashboardPage />}
            />

            <Route
              path="/my-appointments"
              element={<MyAppointmentsPage />}
            />

            <Route
              path="/host-appointments"
              element={<HostAppointmentsPage />}
            />
          </Route>

          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
