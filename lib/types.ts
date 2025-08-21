// Define los tipos de datos utilizados en la aplicación

export interface Brand {
  id: number;
  marca: string;
  titular: string;
  estado: "Activo" | "Pendiente" | "Inactivo";
}

// Interfaz para los datos provenientes del API
export interface ApiBrand {
  id: number;
  brand: string;
  holder: string;
  status: "active" | "pending" | "inactive";
  created_at?: string;
}
