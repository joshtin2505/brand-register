"use client";

import { useState, useEffect } from "react";
import { Brand } from "../types";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface BrandEditModalProps {
  brand: Brand;
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (brand: Omit<Brand, "id">) => void;
}

/**
 * Modal para editar una marca existente
 */
export function BrandEditModal({
  brand,
  isOpen,
  onClose,
  onSubmit,
}: BrandEditModalProps) {
  const [formData, setFormData] = useState({
    marca: brand.marca,
    titular: brand.titular,
    estado: brand.estado,
  });

  useEffect(() => {
    setFormData({
      marca: brand.marca,
      titular: brand.titular,
      estado: brand.estado,
    });
  }, [brand]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center">
            Editar Registro de Marca
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <Label htmlFor="edit-marca" className="font-open-sans">
              Marca
            </Label>
            <Input
              id="edit-marca"
              value={formData.marca}
              onChange={(e) =>
                setFormData({ ...formData, marca: e.target.value })
              }
              placeholder="Ingrese el nombre de la marca"
              className="mt-2"
              required
            />
          </div>

          <div>
            <Label htmlFor="edit-titular" className="font-open-sans">
              Titular
            </Label>
            <Input
              id="edit-titular"
              value={formData.titular}
              onChange={(e) =>
                setFormData({ ...formData, titular: e.target.value })
              }
              placeholder="Ingrese el nombre del titular"
              className="mt-2"
              required
            />
          </div>

          <div>
            <Label htmlFor="edit-estado" className="font-open-sans">
              Estado
            </Label>
            <Select
              value={formData.estado}
              onValueChange={(value: Brand["estado"]) =>
                setFormData({ ...formData, estado: value })
              }
            >
              <SelectTrigger className="mt-2">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Pendiente">Pendiente</SelectItem>
                <SelectItem value="Activo">Activo</SelectItem>
                <SelectItem value="Inactivo">Inactivo</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancelar
            </Button>
            <Button type="submit" className="">
              Actualizar
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
