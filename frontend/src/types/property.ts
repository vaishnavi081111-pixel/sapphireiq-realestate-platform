
export interface Property {
  _id: string;
  title: string;
  description: string;
  price: number;
  propertyType: "Apartment" | "House" | "Villa" | "Plot" | "Commercial";
  address: string;
  city: string;
  state: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  amenities: string[];
  images: string[];
  isAvailable: boolean;
  owner?: {
    _id: string;
    name: string;
    email: string;
  } | null;
}

export interface PropertyResponse {
  success: boolean;
  count: number;
  properties: Property[];
}

export interface SinglePropertyResponse {
  success: boolean;
  property: Property;
}
