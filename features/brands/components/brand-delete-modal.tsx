"use client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Brand } from "../types";

interface DeleteBrandModalProps {
  brand: Brand | null;
  isOpen: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

/**
 * Modal de confirmación para eliminar una marca
 */
export function DeleteBrandModal({
  brand,
  isOpen,
  onConfirm,
  onCancel,
}: DeleteBrandModalProps) {
  if (!brand) return null;

  return (
    <AlertDialog open={isOpen}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle className="text-center">
            Confirmar eliminación
          </AlertDialogTitle>
          <AlertDialogDescription className="text-center">
            ¿Estás seguro de que deseas eliminar la marca{" "}
            <span className="font-semibold text-foreground">{brand.marca}</span>
            ?<p className="mt-2 text-sm">Esta acción no se puede deshacer.</p>
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter className="gap-2">
          <AlertDialogCancel onClick={onCancel} className="cursor-pointer">
            Cancelar
          </AlertDialogCancel>
          <AlertDialogAction onClick={onConfirm} className="cursor-pointer">
            Eliminar
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
