"use client";

import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

/**
 * Componente que muestra un esqueleto de carga para la tabla de marcas
 */
export function BrandTableSkeleton() {
  // Número de filas de esqueleto a mostrar durante la carga
  const rows = 5;

  return (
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
          {Array.from({ length: rows }).map((_, index) => (
            <TableRow key={index}>
              <TableCell>
                <Skeleton className="h-4 w-6" />
              </TableCell>
              <TableCell>
                <Skeleton className="h-4 w-32" />
              </TableCell>
              <TableCell>
                <Skeleton className="h-4 w-40" />
              </TableCell>
              <TableCell>
                <Skeleton className="h-6 w-20 rounded-full" />
              </TableCell>
              <TableCell className="text-right">
                <div className="flex gap-2 justify-end">
                  <Skeleton className="h-8 w-24" />
                  <Skeleton className="h-8 w-24" />
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {/* Skeleton para los controles de paginación */}
      <div className="flex items-center justify-between px-4 py-3 border-t">
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Mostrar</span>
          <Skeleton className="h-8 w-16" />
          <span className="text-sm text-muted-foreground">por página</span>
        </div>

        <div className="flex items-center gap-1">
          <Skeleton className="h-4 w-40 mr-2" />
          <div className="flex gap-1">
            <Skeleton className="h-8 w-8" />
            <Skeleton className="h-8 w-8" />
            <Skeleton className="h-8 w-8" />
            <Skeleton className="h-8 w-8" />
          </div>
        </div>
      </div>
    </div>
  );
}
