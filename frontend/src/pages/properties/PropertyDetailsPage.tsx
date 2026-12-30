
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  MapPin,
  BedDouble,
  Bath,
  Maximize,
  ArrowLeft,
  LoaderCircle,
  Home,
  ShieldCheck,
  Wifi,
  CheckCircle,
} from "lucide-react";

import { getPropertyById } from "../../services/propertyService";
import type { Property } from "../../types/property";

const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);

export default function PropertyDetailsPage() {
  const { id } = useParams<{ id: string }>();

  const [property, setProperty] = useState<Property | null>(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDetails = async () => {
      if (!id) {
        setError("Invalid property ID");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError("");

      const data = await getPropertyById(id);

if (!data.property) {
  throw new Error("Property details not found");
}

setProperty(data.property);
setSelectedImage(0);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Unable to load property details"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [id]);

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

  if (error || !property) {
    return (
      <main className="flex min-h-[70vh] flex-col items-center justify-center px-5">
        <Home size={48} className="mb-4 text-slate-400" />

        <h2 className="text-2xl font-bold">
          Property not found
        </h2>

        <p className="mt-2 text-slate-500">
          {error || "This property may no longer be available."}
        </p>

        <Link
          to="/properties"
          className="mt-6 rounded-lg bg-blue-600 px-6 py-3 text-white hover:bg-blue-700"
        >
          Browse Properties
        </Link>
      </main>
    );
  }

  const images = property.images || [];

  return (
    <main className="min-h-screen bg-slate-50 px-5 py-10">
      <div className="mx-auto max-w-7xl">

        <Link
          to="/properties"
          className="mb-7 inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-blue-600"
        >
          <ArrowLeft size={18} />
          Back to Properties
        </Link>

        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-700">
              {property.propertyType}
            </span>

            <h1 className="mt-4 text-3xl font-bold text-slate-900 md:text-4xl">
              {property.title}
            </h1>

            <p className="mt-3 flex items-center gap-2 text-slate-500">
              <MapPin size={18} />
              {property.address}, {property.city}, {property.state}
            </p>
          </div>

          <div>
            <p className="text-sm text-slate-500">
              Property Price
            </p>

            <p className="text-3xl font-bold text-blue-700">
              {formatPrice(property.price)}
            </p>
          </div>
        </div>

        {/* Property Images */}
        <section
          className={`grid gap-4 ${
            images.length > 1
              ? "lg:grid-cols-[2fr_1fr]"
              : "grid-cols-1"
          }`}
        >
          <div className="overflow-hidden rounded-2xl bg-slate-200">
            {images.length > 0 ? (
              <img
                src={images[selectedImage]}
                alt={property.title}
                className="h-87.5 w-full object-cover md:h-125"
              />
            ) : (
              <div className="flex h-87.5 items-center justify-center md:h-125">
                <Home size={64} className="text-slate-400" />
              </div>
            )}
          </div>

          {/* Show thumbnails only when multiple images exist */}
          {images.length > 1 && (
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-1">
              {images.map((image, index) => (
                <button
                  key={`${image}-${index}`}
                  type="button"
                  onClick={() => setSelectedImage(index)}
                  className={`overflow-hidden rounded-xl border-2 ${
                    selectedImage === index
                      ? "border-blue-600"
                      : "border-transparent"
                  }`}
                >
                  <img
                    src={image}
                    alt={`${property.title} ${index + 1}`}
                    className="h-36 w-full object-cover lg:h-39.5"
                  />
                </button>
              ))}
            </div>
          )}
        </section>

        {/* Property Overview */}
        <section className="mt-10 grid gap-8 lg:grid-cols-[2fr_1fr]">
          <div>
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <h2 className="text-2xl font-bold text-slate-900">
                Property Overview
              </h2>

              <div className="mt-6 grid grid-cols-3 gap-4 border-y border-slate-100 py-6">
                <div className="text-center">
                  <BedDouble className="mx-auto mb-2 text-blue-600" />
                  <p className="font-bold">{property.bedrooms}</p>
                  <p className="text-sm text-slate-500">
                    Bedrooms
                  </p>
                </div>

                <div className="text-center">
                  <Bath className="mx-auto mb-2 text-blue-600" />
                  <p className="font-bold">{property.bathrooms}</p>
                  <p className="text-sm text-slate-500">
                    Bathrooms
                  </p>
                </div>

                <div className="text-center">
                  <Maximize className="mx-auto mb-2 text-blue-600" />
                  <p className="font-bold">{property.area}</p>
                  <p className="text-sm text-slate-500">
                    Sq. Ft.
                  </p>
                </div>
              </div>

              <h3 className="mt-7 text-xl font-bold">
                Description
              </h3>

              <p className="mt-3 leading-7 text-slate-600">
                {property.description}
              </p>
            </div>

            {/* Amenities */}
            <div className="mt-6 rounded-2xl bg-white p-6 shadow-sm">
              <h2 className="text-2xl font-bold">
                Amenities
              </h2>

              <div className="mt-5 flex flex-wrap gap-3">
                {property.amenities?.length ? (
                  property.amenities.map((amenity) => (
                    <span
                      key={amenity}
                      className="flex items-center gap-2 rounded-lg bg-blue-50 px-4 py-3 text-sm text-blue-800"
                    >
                      <CheckCircle size={16} />
                      {amenity}
                    </span>
                  ))
                ) : (
                  <p className="text-slate-500">
                    No amenities listed.
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Property Information */}
          <aside className="h-fit rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold">
              Property Information
            </h2>

            <div className="mt-5 space-y-4">
              <div className="flex items-center gap-3">
                <Home className="text-blue-600" />

                <div>
                  <p className="text-sm text-slate-500">
                    Property Type
                  </p>
                  <p className="font-semibold">
                    {property.propertyType}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <ShieldCheck className="text-blue-600" />

                <div>
                  <p className="text-sm text-slate-500">
                    Availability
                  </p>
                  <p className="font-semibold">
                    {property.isAvailable
                      ? "Available"
                      : "Not Available"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Wifi className="text-blue-600" />

                <div>
                  <p className="text-sm text-slate-500">
                    Amenities
                  </p>
                  <p className="font-semibold">
                    {property.amenities?.length || 0} listed
                  </p>
                </div>
              </div>
            </div>

            {/* Property Owner */}
            <div className="mt-7 border-t border-slate-100 pt-5">
              <h3 className="font-bold">
                Property Owner
              </h3>

              {property.owner ? (
                <div className="mt-3">
                  <p className="font-semibold">
                    {property.owner.name}
                  </p>

                  <p className="mt-1 break-all text-sm text-slate-500">
                    {property.owner.email}
                  </p>
                </div>
              ) : (
                <p className="mt-3 text-sm text-slate-500">
                  Owner information is currently unavailable.
                </p>
              )}
            </div>
          </aside>
        </section>
      </div>
    </main>
  );
}
