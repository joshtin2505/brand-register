"use client";

import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Pencil,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import { BrandEditModal } from "./brand-edit-modal";
import { BrandModalSkeleton } from "./brand-modal-skeleton";
import { DeleteBrandModal } from "./brand-delete-modal";
import { Brand, PaginationState } from "../types";

interface BrandRegistryTableProps {
  brands: Brand[];
  onUpdate: (id: number, updatedBrand: Partial<Brand>) => void;
  onDelete: (id: number) => void;
  pagination?: PaginationState;
  onPageChange?: (page: number) => void;
  onPageSizeChange?: (pageSize: number) => void;
}

/**
 * Componente que muestra una tabla de registros de marcas con paginación
 */
export function BrandRegistryTable({
  brands,
  onUpdate,
  onDelete,
  pagination = {
    page: 1,
    pageSize: 5,
    total: 0,
    totalPages: 0,
  },
  onPageChange,
  onPageSizeChange,
}: BrandRegistryTableProps) {
  const [editingBrand, setEditingBrand] = useState<Brand | null>(null);

  // Usar los valores de paginación desde props o valores por defecto si no se proveen
  const currentPage = pagination.page;
  const itemsPerPage = pagination.pageSize;
  const totalPages =
    pagination.totalPages || Math.ceil(brands.length / itemsPerPage);

  // Navegación entre páginas
  const goToPage = (page: number) => {
    if (onPageChange) {
      onPageChange(Math.max(1, Math.min(page, totalPages)));
    }
  };

  /**
   * Devuelve la clase CSS para el color del estado de la marca
   */
  const getStatusColor = (estado: string) => {
    switch (estado) {
      case "Activo":
        return "bg-green-100 text-green-800 border-green-200";
      case "Pendiente":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "Inactivo":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  /**
   * Manejador para editar una marca
   */
  // const handleEdit = (brand: Brand) => {
  //   setEditingBrand(brand);
  // };

  /**
   * Manejador para actualizar una marca
   */
  const handleUpdate = (updatedBrand: Omit<Brand, "id">) => {
    if (editingBrand) {
      onUpdate(editingBrand.id, updatedBrand);
      setEditingBrand(null);
    }
  };

  // State para los modales de edición y eliminación
  const [isModalLoading, setIsModalLoading] = useState(false);
  const [deletingBrand, setDeletingBrand] = useState<Brand | null>(null);

  /**
   * Manejador para mostrar el modal de eliminación
   */
  const handleDeleteClick = (brand: Brand) => {
    setDeletingBrand(brand);
  };

  /**
   * Manejador para confirmar la eliminación de una marca
   */
  const handleDeleteConfirm = () => {
    if (deletingBrand) {
      onDelete(deletingBrand.id);
      setDeletingBrand(null);
    }
  };

  // Versión modificada del handleUpdate que muestra el skeleton mientras se procesa
  const handleEditWithLoading = (brand: Brand) => {
    setEditingBrand(brand);
    setIsModalLoading(true);
    // Simular un pequeño retraso para mostrar el skeleton (opcional)
    setTimeout(() => setIsModalLoading(false), 500);
  };

  return (
    <>
      <div className="bg-card rounded-lg border border-border overflow-hidden">
        <Table>
          <TableHeader className="bg-muted">
            <TableRow>
              <TableHead className="font-semibold font-montserrat text-muted-foreground">
                #
              </TableHead>
              <TableHead className="font-semibold font-montserrat text-muted-foreground">
                Marca
              </TableHead>
              <TableHead className="font-semibold font-montserrat text-muted-foreground">
                Titular
              </TableHead>
              <TableHead className="font-semibold font-montserrat text-muted-foreground">
                Estado
              </TableHead>
              <TableHead className="font-semibold font-montserrat text-muted-foreground text-right">
                Acciones
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {brands.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="h-24 text-center">
                  <div className="flex flex-col items-center justify-center text-muted-foreground">
                    <p className="text-lg">No hay registros disponibles</p>
                    <p className="text-sm">
                      Intenta crear un nuevo registro de marca
                    </p>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              brands.map((brand, index) => (
                <TableRow
                  key={brand.id}
                  className={cn(index % 2 === 0 ? "bg-background" : "bg-card")}
                >
                  <TableCell className="font-open-sans text-card-foreground">
                    #{brand.id}
                  </TableCell>
                  <TableCell className="font-open-sans text-card-foreground">
                    {brand.marca}
                  </TableCell>
                  <TableCell className="font-open-sans text-card-foreground">
                    {brand.titular}
                  </TableCell>
                  <TableCell>
                    <Badge className={getStatusColor(brand.estado)}>
                      {brand.estado}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex gap-2 justify-end">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleEditWithLoading(brand)}
                        className=" hover:bg-accent hover:text-accent-foreground"
                      >
                        <Pencil className="w-4 h-4 mr-1" />
                        Actualizar
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleDeleteClick(brand)}
                        className="text-destructive hover:bg-destructive/10 hover:border-destructive hover:text-destructive-foreground "
                      >
                        <Trash2 className="w-4 h-4 mr-1" />
                        Eliminar
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>

        {/* Controles de Paginación */}
        <div className="flex items-center justify-between px-4 py-3 border-t">
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Mostrar</span>
            <Select
              value={itemsPerPage.toString()}
              onValueChange={(value) => {
                if (onPageSizeChange) {
                  onPageSizeChange(Number(value));
                }
              }}
            >
              <SelectTrigger className="w-16 h-8">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="5">5</SelectItem>
                <SelectItem value="10">10</SelectItem>
                <SelectItem value="15">15</SelectItem>
                <SelectItem value="20">20</SelectItem>
              </SelectContent>
            </Select>
            <span className="text-sm text-muted-foreground">por página</span>
          </div>

          <div className="flex items-center gap-1">
            <div className="text-sm text-muted-foreground mr-2">
              Página {currentPage} de {totalPages} ({pagination.total}{" "}
              registros)
            </div>
            <Button
              variant="outline"
              size="icon"
              onClick={() => goToPage(1)}
              disabled={currentPage === 1}
              className="h-8 w-8"
            >
              <ChevronsLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => goToPage(currentPage - 1)}
              disabled={currentPage === 1}
              className="h-8 w-8"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => goToPage(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="h-8 w-8"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => goToPage(totalPages)}
              disabled={currentPage === totalPages}
              className="h-8 w-8"
            >
              <ChevronsRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {editingBrand &&
        (isModalLoading ? (
          <BrandModalSkeleton isOpen={true} />
        ) : (
          <BrandEditModal
            brand={editingBrand}
            isOpen={!!editingBrand}
            onClose={() => setEditingBrand(null)}
            onSubmit={handleUpdate}
          />
        ))}

      {/* Modal de confirmación para eliminar */}
      {deletingBrand && (
        <DeleteBrandModal
          brand={deletingBrand}
          isOpen={!!deletingBrand}
          onConfirm={handleDeleteConfirm}
          onCancel={() => setDeletingBrand(null)}
        />
      )}
    </>
  );
}
