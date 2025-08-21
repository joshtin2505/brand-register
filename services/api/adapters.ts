import { Brand, ApiBrand } from "@/types";

/**
 * Interfaz para respuestas de API
 */
export interface ApiResponse<T> {
  data: T;
  error?: string;
  success: boolean;
}

/**
 * Adaptador para convertir un objeto de marca de la API al formato frontend
 */
export const adaptBrandFromApi = (apiBrand: ApiBrand): Brand => ({
  id: apiBrand.id,
  marca: apiBrand.brand,
  titular: apiBrand.holder,
  estado: mapApiStatus(apiBrand.status),
});

/**
 * Adaptador para convertir un objeto de marca del frontend al formato API
 */
export const adaptBrandToApi = (brand: Partial<Brand>) => ({
  brand: brand.marca,
  holder: brand.titular,
  status: mapFrontendStatus(brand.estado),
});

/**
 * Mapea los estados de la API al formato frontend
 */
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

/**
 * Mapea los estados del frontend al formato API
 */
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
