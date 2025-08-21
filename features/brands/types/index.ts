/**
 * Interfaz para los datos de marcas en el frontend
 */
export interface Brand {
  id: number;
  marca: string;
  titular: string;
  estado: "Activo" | "Pendiente" | "Inactivo";
}

/**
 * Interfaz para los datos provenientes del API
 */
export interface ApiBrand {
  id: number;
  brand: string;
  holder: string;
  status: "active" | "pending" | "inactive";
  created_at?: string;
}

/**
 * Interfaz para la respuesta paginada de la API
 */
export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  page_size: number;
  total_pages: number;
}

/**
 * Interfaz para la respuesta paginada de marcas
 */
export type PaginatedBrands = PaginatedResponse<ApiBrand>;

/**
 * Interfaz para el estado de paginación
 */
export interface PaginationState {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}
