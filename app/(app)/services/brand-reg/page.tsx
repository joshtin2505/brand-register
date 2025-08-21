"use client";

import {
  createBrand,
  deleteBrand,
  updateBrand,
} from "@/app/actions/brand-actions";
import { BrandRegistryTable } from "@/components/brand-registry-table";
import { CreateBrandModal } from "@/components/create-brand-modal";
import { Button } from "@/components/ui/button";
import useLoadBrands from "@/hooks/use-load-brands";
import { Brand } from "@/lib/types";
import { Plus } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

// Mantenemos la interfaz para compatibilidad con componentes existentes
export interface BrandRecord {
  id: number;
  marca: string;
  titular: string;
  estado: "Activo" | "Pendiente" | "Inactivo";
}

export default function HomePage() {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const {
    brands,
    isLoading,
    loadBrands,
    setIsLoading,
    pagination,
    goToPage,
    changePageSize,
  } = useLoadBrands();

  // Crear una nueva marca
  const handleCreateBrand = async (newBrand: Omit<BrandRecord, "id">) => {
    setIsLoading(true);
    try {
      const result = await createBrand(newBrand as Omit<Brand, "id">);
      if (result.error) {
        toast.error(result.error);
      } else if (result.brand) {
        toast.success("Marca registrada con éxito");
        // Recargar las marcas o añadir la nueva a la lista local
        await loadBrands();
      }
    } catch (error) {
      toast.error("Error al registrar la marca");
      console.error(error);
    } finally {
      setIsLoading(false);
      setIsCreateModalOpen(false);
    }
  };

  // Actualizar una marca existente
  const handleUpdateBrand = async (
    id: number,
    updatedBrandData: Partial<BrandRecord>
  ) => {
    setIsLoading(true);
    try {
      const result = await updateBrand(id, updatedBrandData as Partial<Brand>);
      if (result.error) {
        toast.error(result.error);
      } else {
        toast.success("Marca actualizada con éxito");
        await loadBrands();
      }
    } catch (error) {
      toast.error("Error al actualizar la marca");
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  // Eliminar una marca
  const handleDeleteBrand = async (id: number) => {
    if (confirm("¿Estás seguro que deseas eliminar esta marca?")) {
      setIsLoading(true);
      try {
        const result = await deleteBrand(id);
        if (result.error) {
          toast.error(result.error);
        } else {
          toast.success("Marca eliminada con éxito");
          await loadBrands();
        }
      } catch (error) {
        toast.error("Error al eliminar la marca");
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    }
  };

  return (
    <>
      {/* Content */}
      <div className="flex-1 p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold font-montserrat text-foreground">
            Registros de Marca
          </h2>
          <Button
            onClick={() => setIsCreateModalOpen(true)}
            className="font-semibold"
            disabled={isLoading}
          >
            <Plus className="w-4 h-4 mr-2" />
            Nuevo Registro
          </Button>
        </div>

        {isLoading && (
          <div className="flex justify-center my-8">
            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary"></div>
          </div>
        )}

        <BrandRegistryTable
          brands={brands}
          onUpdate={handleUpdateBrand}
          onDelete={handleDeleteBrand}
          pagination={pagination}
          onPageChange={goToPage}
          onPageSizeChange={changePageSize}
        />
      </div>

      <CreateBrandModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSubmit={handleCreateBrand}
      />
    </>
  );
}
