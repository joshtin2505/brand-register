"use client";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { IconBrandGithub } from "@tabler/icons-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "./ui/breadcrumb";
import { Button } from "./ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { TextShimmer } from "./ui/text-shimmer";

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
      <div className="ml-auto mr-3 flex items-center">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className="rounded-full flex items-center gap-2 p-1 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-accent-foreground"
            >
              <TextShimmer>Aqui el codigo!</TextShimmer>
              <IconBrandGithub size={32} />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem asChild>
              <Link href="https://github.com/joshtin2505/brand-register">
                Frontend
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link
                href="https://github.com/joshtin2505/brand-reg-backend"
                target="_blank"
              >
                Backend
              </Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
