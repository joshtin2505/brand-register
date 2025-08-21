"use client";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "./ui/breadcrumb";
import { usePathname } from "next/navigation";

export function SiteHeader() {
  const pathname = usePathname();
  // Genera los segmentos de la ruta, ignorando vacíos
  const segments = pathname.split("/").filter(Boolean);

  // BreadcrumbItems dinámicos
  const breadcrumbItems = [
    <BreadcrumbItem key="home">
      <BreadcrumbLink href="/" className="text-foreground">
        Inicio
      </BreadcrumbLink>
    </BreadcrumbItem>,
  ];

  segments.forEach((segment, idx) => {
    breadcrumbItems.push(
      <BreadcrumbSeparator className="text-foreground" key={`sep-${idx}`} />
    );
    // Último segmento es la página actual
    if (idx === segments.length - 1) {
      breadcrumbItems.push(
        <BreadcrumbItem key={segment}>
          <BreadcrumbPage>{decodeURIComponent(segment)}</BreadcrumbPage>
        </BreadcrumbItem>
      );
    } else {
      // Construye la ruta parcial para el link
      const href = "/" + segments.slice(0, idx + 1).join("/");
      breadcrumbItems.push(
        <BreadcrumbItem key={segment}>
          <BreadcrumbLink className="text-foreground" href={href}>
            {decodeURIComponent(segment)}
          </BreadcrumbLink>
        </BreadcrumbItem>
      );
    }
  });

  return (
    <header className="flex h-(--header-height) shrink-0 items-center gap-2 border-b transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height)">
      <div className="flex w-full items-center gap-1 px-4 lg:gap-2 lg:px-6">
        <SidebarTrigger className="-ml-1" />
        <Separator
          orientation="vertical"
          className="mx-2 data-[orientation=vertical]:h-4"
        />
        <Breadcrumb>
          <BreadcrumbList>{breadcrumbItems}</BreadcrumbList>
        </Breadcrumb>
      </div>
    </header>
  );
}
