
import type { Property } from "../types/property";

const API_URL = "http://localhost:5000/api";

export interface PropertyResponse {
  success: boolean;
  message?: string;
  properties?: Property[];
  data?: Property[];
}

export interface SinglePropertyResponse {
  success: boolean;
  message?: string;
  property?: Property;
  data?: Property;
}

export interface PropertyFilters {
  city?: string;
  propertyType?: string;
  minPrice?: string;
  maxPrice?: string;
  bedrooms?: string;
}

export const getProperties = async (
  filters: PropertyFilters = {}
): Promise<PropertyResponse> => {
  const params = new URLSearchParams();

  Object.entries(filters).forEach(([key, value]) => {
    if (value?.trim()) {
      params.append(key, value.trim());
    }
  });

  const response = await fetch(
    `${API_URL}/properties?${params.toString()}`
  );

  const data: PropertyResponse = await response.json();

  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to fetch properties");
  }

  return data;
};

export const getPropertyById = async (
  id: string
): Promise<SinglePropertyResponse> => {
  const response = await fetch(`${API_URL}/properties/${id}`);

  const data: SinglePropertyResponse = await response.json();

  if (!response.ok || !data.success) {
    throw new Error("Failed to fetch property details");
  }

  return data;
};
