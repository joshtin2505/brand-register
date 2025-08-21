import { Brand, ApiBrand } from "./types";
// import apiClient from "@/lib/apiClient";

export interface ApiResponse<T> {
  data: T;
  error?: string;
  success: boolean;
}

// Adaptadores para convertir entre los formatos de API y Frontend
export const adaptBrandFromApi = (apiBrand: ApiBrand): Brand => ({
  id: apiBrand.id,
  marca: apiBrand.brand,
  titular: apiBrand.holder,
  estado: mapApiStatus(apiBrand.status),
});

export const adaptBrandToApi = (brand: Partial<Brand>) => ({
  brand: brand.marca,
  holder: brand.titular,
  status: mapFrontendStatus(brand.estado),
});

// Mapeo de estados entre backend y frontend
const mapApiStatus = (
  apiStatus: string
): "Activo" | "Pendiente" | "Inactivo" => {
  const statusMap: Record<string, "Activo" | "Pendiente" | "Inactivo"> = {
    active: "Activo",
    pending: "Pendiente",
    inactive: "Inactivo",
  };
  return statusMap[apiStatus] || "Pendiente";
};

const mapFrontendStatus = (
  uiStatus?: "Activo" | "Pendiente" | "Inactivo"
): string => {
  if (!uiStatus) return "pending";

  const statusMap: Record<string, string> = {
    Activo: "active",
    Pendiente: "pending",
    Inactivo: "inactive",
  };
  return statusMap[uiStatus] || "pending";
};
