"use client";

import { Skeleton } from "@/components/ui/skeleton";
import { Dialog, DialogContent, DialogHeader } from "@/components/ui/dialog";

interface ModalSkeletonProps {
  isOpen: boolean;
}

/**
 * Componente que muestra un esqueleto de carga para el modal de edición/creación
 */
export function BrandModalSkeleton({ isOpen }: ModalSkeletonProps) {
  return (
    <Dialog open={isOpen}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <Skeleton className="h-8 w-3/4 mx-auto mb-6" />
        </DialogHeader>

        <div className="space-y-6">
          {/* Campo de marca */}
          <div>
            <Skeleton className="h-4 w-16 mb-2" />
            <Skeleton className="h-10 w-full" />
          </div>

          {/* Campo de titular */}
          <div>
            <Skeleton className="h-4 w-16 mb-2" />
            <Skeleton className="h-10 w-full" />
          </div>

          {/* Campo de estado */}
          <div>
            <Skeleton className="h-4 w-16 mb-2" />
            <Skeleton className="h-10 w-full" />
          </div>

          {/* Botones de acción */}
          <div className="flex justify-end gap-3 pt-4">
            <Skeleton className="h-10 w-24" />
            <Skeleton className="h-10 w-24" />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
