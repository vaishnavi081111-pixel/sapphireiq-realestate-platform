
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  MapPin,
  BedDouble,
  Bath,
  Maximize,
  Search,
  LoaderCircle,
  Home,
} from "lucide-react";

import { getProperties } from "../../services/propertyService";
import type { Property } from "../../types/property";

type PropertyFilters = {
  city?: string;
  propertyType?: string;
  minPrice?: string;
  maxPrice?: string;
  bedrooms?: string;
};

const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);

export default function PropertiesPage() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [filters, setFilters] = useState<PropertyFilters>({
    city: "",
    propertyType: "",
    minPrice: "",
    maxPrice: "",
    bedrooms: "",
  });

  const [appliedFilters, setAppliedFilters] =
    useState<PropertyFilters>({});

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getProperties(appliedFilters);
        setProperties(data.properties ?? []);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProperties();
  }, [appliedFilters]);

  const handleChange = (
    field: keyof PropertyFilters,
    value: string
  ) => {
    setFilters((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleSearch = (event: React.FormEvent) => {
    event.preventDefault();
    setAppliedFilters({ ...filters });
  };

  const clearFilters = () => {
    const emptyFilters: PropertyFilters = {
      city: "",
      propertyType: "",
      minPrice: "",
      maxPrice: "",
      bedrooms: "",
    };

    setFilters(emptyFilters);
    setAppliedFilters({});
  };

  return (
    <main className="min-h-screen bg-slate-50">
      <section className="bg-slate-900 px-5 py-16 text-white">
        <div className="mx-auto max-w-7xl">
          <p className="mb-3 font-semibold text-blue-400">
            FIND YOUR PERFECT PROPERTY
          </p>

          <h1 className="text-3xl font-bold md:text-5xl">
            Explore Properties
          </h1>

          <p className="mt-4 max-w-2xl text-slate-300">
            Discover apartments, houses and properties
            that match your lifestyle and budget.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-10">
        <form
          onSubmit={handleSearch}
          className="mb-10 grid gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:grid-cols-3 lg:grid-cols-6"
        >
          <input
            type="text"
            placeholder="Enter city"
            value={filters.city}
            onChange={(e) =>
              handleChange("city", e.target.value)
            }
            className="rounded-lg border border-slate-300 px-3 py-3 outline-none focus:border-blue-500"
          />

          <select
            value={filters.propertyType}
            onChange={(e) =>
              handleChange("propertyType", e.target.value)
            }
            className="rounded-lg border border-slate-300 px-3 py-3"
          >
            <option value="">All Types</option>
            <option value="Apartment">Apartment</option>
            <option value="House">House</option>
            <option value="Villa">Villa</option>
            <option value="Plot">Plot</option>
            <option value="Commercial">Commercial</option>
          </select>

          <input
            type="number"
            min="0"
            placeholder="Min price"
            value={filters.minPrice}
            onChange={(e) =>
              handleChange("minPrice", e.target.value)
            }
            className="rounded-lg border border-slate-300 px-3 py-3"
          />

          <input
            type="number"
            min="0"
            placeholder="Max price"
            value={filters.maxPrice}
            onChange={(e) =>
              handleChange("maxPrice", e.target.value)
            }
            className="rounded-lg border border-slate-300 px-3 py-3"
          />

          <select
            value={filters.bedrooms}
            onChange={(e) =>
              handleChange("bedrooms", e.target.value)
            }
            className="rounded-lg border border-slate-300 px-3 py-3"
          >
            <option value="">Any Bedrooms</option>
            <option value="1">1+ Bedroom</option>
            <option value="2">2+ Bedrooms</option>
            <option value="3">3+ Bedrooms</option>
            <option value="4">4+ Bedrooms</option>
          </select>

          <button
            type="submit"
            className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            <Search size={18} />
            Search
          </button>

          <button
            type="button"
            onClick={clearFilters}
            className="text-sm font-medium text-slate-600 hover:text-blue-600 md:col-span-3 lg:col-span-6"
          >
            Clear all filters
          </button>
        </form>

        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-slate-900">
            Available Properties
          </h2>

          {!loading && (
            <span className="text-sm text-slate-500">
              {properties.length} properties found
            </span>
          )}
        </div>

        {loading && (
          <div className="flex justify-center py-20">
            <LoaderCircle
              className="animate-spin text-blue-600"
              size={40}
            />
          </div>
        )}

        {!loading && error && (
          <div className="rounded-xl bg-red-50 p-6 text-center text-red-700">
            {error}
            <p className="mt-2 text-sm">
              Please check whether the backend server is running.
            </p>
          </div>
        )}

        {!loading && !error && properties.length === 0 && (
          <div className="rounded-xl bg-white p-12 text-center shadow-sm">
            <Home
              size={42}
              className="mx-auto mb-4 text-slate-400"
            />

            <h3 className="text-xl font-semibold">
              No properties found
            </h3>

            <p className="mt-2 text-slate-500">
              Try changing your search filters.
            </p>
          </div>
        )}

        {!loading && !error && properties.length > 0 && (
          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {properties.map((property) => (
              <Link
                key={property._id}
                to={`/properties/${property._id}`}
                className="block overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <div className="relative h-56 bg-slate-200">
                  {property.images?.[0] ? (
                    <img
                      src={property.images[0]}
                      alt={property.title}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center">
                      <Home
                        size={50}
                        className="text-slate-400"
                      />
                    </div>
                  )}

                  <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-semibold text-blue-700 shadow">
                    {property.propertyType}
                  </span>
                </div>

                <div className="p-5">
                  <p className="text-xl font-bold text-blue-700">
                    {formatPrice(property.price)}
                  </p>

                  <h3 className="mt-2 text-lg font-bold text-slate-900">
                    {property.title}
                  </h3>

                  <p className="mt-2 flex items-center gap-2 text-sm text-slate-500">
                    <MapPin size={16} />
                    {property.address}, {property.city},{" "}
                    {property.state}
                  </p>

                  <div className="my-5 grid grid-cols-3 gap-2 border-y border-slate-100 py-4 text-sm text-slate-600">
                    <div className="flex flex-col items-center gap-1">
                      <BedDouble size={19} />
                      {property.bedrooms} Beds
                    </div>

                    <div className="flex flex-col items-center gap-1">
                      <Bath size={19} />
                      {property.bathrooms} Baths
                    </div>

                    <div className="flex flex-col items-center gap-1">
                      <Maximize size={19} />
                      {property.area} sq.ft.
                    </div>
                  </div>

                  {property.amenities?.length > 0 && (
                    <div>
                      <p className="mb-2 text-xs font-semibold uppercase text-slate-500">
                        Amenities
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {property.amenities.map((amenity) => (
                          <span
                            key={amenity}
                            className="rounded-full bg-blue-50 px-3 py-1 text-xs text-blue-700"
                          >
                            {amenity}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <p className="mt-5 text-sm font-semibold text-blue-600">
                    View Property Details →
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
