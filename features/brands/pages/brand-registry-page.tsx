"use client";

import {
  createBrand,
  deleteBrand,
  updateBrand,
} from "@/features/brands/services/brand-actions";
import {
  BrandRegistryTable,
  BrandCreateModal,
  BrandTableSkeleton,
  BrandStepperModalSkeleton,
} from "@/features/brands/components";
import { Button } from "@/components/ui/button";
import { useLoadBrands } from "@/features/brands/hooks/useLoadBrands";
import { Brand } from "@/features/brands/types";
import { Plus } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function BrandRegistryPage() {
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
  const handleCreateBrand = async (newBrand: Omit<Brand, "id">) => {
    setIsLoading(true);
    try {
      const result = await createBrand(newBrand);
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
    updatedBrandData: Partial<Brand>
  ) => {
    setIsLoading(true);
    try {
      const result = await updateBrand(id, updatedBrandData);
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
    // if (confirm("¿Estás seguro que deseas eliminar esta marca?")) {
    // }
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

        {isLoading ? (
          <BrandTableSkeleton />
        ) : (
          <BrandRegistryTable
            brands={brands}
            onUpdate={handleUpdateBrand}
            onDelete={handleDeleteBrand}
            pagination={pagination}
            onPageChange={goToPage}
            onPageSizeChange={changePageSize}
          />
        )}
      </div>

      {isLoading && isCreateModalOpen ? (
        <BrandStepperModalSkeleton isOpen={true} />
      ) : (
        <BrandCreateModal
          isOpen={isCreateModalOpen}
          onClose={() => setIsCreateModalOpen(false)}
          onSubmit={handleCreateBrand}
        />
      )}
    </>
  );
}
