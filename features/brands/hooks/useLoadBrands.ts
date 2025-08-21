import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Brand, PaginationState } from "../types";
import { getBrands } from "../services/brand-actions";

/**
 * Hook personalizado para cargar y gestionar las marcas con paginación
 */
export function useLoadBrands() {
  const [isLoading, setIsLoading] = useState(true);
  const [brands, setBrands] = useState<Brand[]>([]);
  const [pagination, setPagination] = useState<PaginationState>({
    page: 1,
    pageSize: 5,
    total: 0,
    totalPages: 0,
  });

  // Cargar las marcas al iniciar
  useEffect(() => {
    // Usamos una función que no depende de pagination para evitar el loop
    const initialLoad = async () => {
      await loadBrands(1, 5);
    };
    initialLoad();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Función para cargar las marcas desde el API con paginación
  async function loadBrands(
    page: number = pagination.page,
    pageSize: number = pagination.pageSize
  ) {
    try {
      const result = await getBrands(page, pageSize);
      if (result.error) {
        toast.error(result.error);
      } else {
        setBrands(result.brands);
        setPagination({
          page: result.page,
          pageSize: result.pageSize,
          total: result.total,
          totalPages: result.totalPages,
        });
      }
    } catch (error) {
      toast.error("Error al cargar las marcas");
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  }

  // Función para cambiar de página
  const goToPage = (page: number) => {
    loadBrands(page, pagination.pageSize);
  };

  // Función para cambiar el tamaño de página
  const changePageSize = (newPageSize: number) => {
    loadBrands(1, newPageSize); // Al cambiar el tamaño, volvemos a la primera página
  };

  return {
    brands,
    isLoading,
    pagination,
    loadBrands,
    goToPage,
    changePageSize,
    setIsLoading,
  };
}
