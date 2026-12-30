
const API_URL = "http://localhost:5000/api/appointments";

export interface AppointmentProperty {
  _id: string;
  title: string;
  price: number;
  city: string;
  address: string;
  images?: string[];
}

export interface AppointmentUser {
  _id: string;
  name: string;
  email: string;
}

export interface Appointment {
  _id: string;
  property: AppointmentProperty | null;
  user?: AppointmentUser | string;
  appointmentDate: string;
  appointmentTime: string;
  message: string;
  status: "Pending" | "Confirmed" | "Cancelled" | "Completed";
  createdAt: string;
}

export interface CreateAppointmentData {
  propertyId: string;
  appointmentDate: string;
  appointmentTime: string;
  message?: string;
}

interface AppointmentResponse {
  success: boolean;
  message: string;
  appointment: Appointment;
}

interface AppointmentsResponse {
  success: boolean;
  count: number;
  appointments: Appointment[];
  message?: string;
}

const getAuthHeaders = (): HeadersInit => {
  const token = localStorage.getItem("token");

  if (!token) {
    throw new Error("Please login to continue");
  }

  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
};

// Book appointment
export const createAppointment = async (
  data: CreateAppointmentData
): Promise<AppointmentResponse> => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });

  const result: AppointmentResponse = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Failed to book appointment");
  }

  return result;
};

// Get logged-in user's appointments
export const getMyAppointments = async (): Promise<AppointmentsResponse> => {
  const response = await fetch(`${API_URL}/my`, {
    method: "GET",
    headers: getAuthHeaders(),
  });

  const result: AppointmentsResponse = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Failed to fetch appointments");
  }

  return result;
};

// Get appointments for host
export const getHostAppointments = async (): Promise<AppointmentsResponse> => {
  const response = await fetch(`${API_URL}/host`, {
    method: "GET",
    headers: getAuthHeaders(),
  });

  const result: AppointmentsResponse = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Failed to fetch host appointments");
  }

  return result;
};

// Update appointment status
export const updateAppointmentStatus = async (
  id: string,
  status: "Confirmed" | "Cancelled"
): Promise<AppointmentResponse> => {
  const response = await fetch(`${API_URL}/${id}/status`, {
    method: "PATCH",
    headers: getAuthHeaders(),
    body: JSON.stringify({ status }),
  });

  const result: AppointmentResponse = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Failed to update appointment");
  }

  return result;
};
