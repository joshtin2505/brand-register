import { BrandRecord } from "@/app/(app)/services/brand-reg/page";
import { getBrands } from "@/app/actions/brand-actions";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export default function useLoadBrands() {
  const [isLoading, setIsLoading] = useState(false);
  const [brands, setBrands] = useState<BrandRecord[]>([]);
  const [pagination, setPagination] = useState({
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
    setIsLoading(true);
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
