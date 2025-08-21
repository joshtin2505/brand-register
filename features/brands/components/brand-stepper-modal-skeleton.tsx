"use client";

import { Skeleton } from "@/components/ui/skeleton";
import { Dialog, DialogContent, DialogHeader } from "@/components/ui/dialog";

interface StepperModalSkeletonProps {
  isOpen: boolean;
}

/**
 * Componente que muestra un esqueleto de carga para el modal de creación con pasos
 */
export function BrandStepperModalSkeleton({
  isOpen,
}: StepperModalSkeletonProps) {
  return (
    <Dialog open={isOpen}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <Skeleton className="h-8 w-1/2 mx-auto" />
        </DialogHeader>

        {/* Skeleton para el stepper */}
        <div className="mb-8">
          <div className="flex justify-center items-center mb-4">
            {Array.from({ length: 3 }).map((_, idx) => (
              <div key={idx} className="flex items-center">
                <Skeleton className="h-10 w-10 rounded-full" />
                {idx < 2 && <Skeleton className="h-1 w-16" />}
              </div>
            ))}
          </div>
        </div>

        {/* Contenido principal del paso */}
        <div className="min-h-[200px] mb-6">
          <Skeleton className="h-6 w-3/4 mx-auto mb-6" />

          <div className="space-y-6">
            <div>
              <Skeleton className="h-4 w-32 mb-2" />
              <Skeleton className="h-10 w-full" />
            </div>

            <div>
              <Skeleton className="h-4 w-32 mb-2" />
              <Skeleton className="h-10 w-full" />
            </div>
          </div>
        </div>

        {/* Botones de navegación */}
        <div className="flex justify-between pt-6">
          <Skeleton className="h-10 w-24" />
          <Skeleton className="h-10 w-24" />
        </div>
      </DialogContent>
    </Dialog>
  );
}
