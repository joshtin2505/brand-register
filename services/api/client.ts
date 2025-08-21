// Configuración del cliente Axios
import axios from "axios";

// Obtener la URL base de la API desde las variables de entorno
const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

// Crear una instancia de Axios con la configuración base
const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export default apiClient;
