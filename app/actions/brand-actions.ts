"use server";

import { revalidatePath } from "next/cache";
import apiClient from "@/lib/api-client";
import { Brand, ApiBrand } from "@/lib/types";
import { adaptBrandFromApi, adaptBrandToApi } from "@/lib/api-helpers";

interface PaginatedBrands {
  items: ApiBrand[];
  total: number;
  page: number;
  page_size: number;
  total_pages: number;
}

/**
 * Obtiene marcas registradas desde el API con paginación
 */
export async function getBrands(
  page: number = 1,
  pageSize: number = 5
): Promise<{
  brands: Brand[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
  error?: string;
}> {
  try {
    const response = await apiClient.get<PaginatedBrands>("/brands", {
      params: {
        page,
        page_size: pageSize,
      },
    });

    const brands = response.data.items.map(adaptBrandFromApi);
    return {
      brands,
      total: response.data.total,
      page: response.data.page,
      pageSize: response.data.page_size,
      totalPages: response.data.total_pages,
    };
  } catch (error: unknown) {
    console.error("Error obteniendo marcas:", error);
    return {
      brands: [],
      total: 0,
      page: 1,
      pageSize,
      totalPages: 0,
      error:
        (error as { response: { data: { detail: string } } }).response?.data
          ?.detail ||
        (error as { message: string }).message ||
        "Error al cargar las marcas",
    };
  }
}

/**
 * Obtiene una marca específica por su ID
 */
export async function getBrand(
  id: number
): Promise<{ brand?: Brand; error?: string }> {
  try {
    const response = await apiClient.get<ApiBrand>(`/brands/${id}`);
    return { brand: adaptBrandFromApi(response.data) };
  } catch (error: unknown) {
    console.error(`Error obteniendo marca ${id}:`, error);
    return {
      error:
        (error as { response: { data: { detail: string } } }).response?.data
          ?.detail ||
        (error as { message: string }).message ||
        "Error al obtener la marca",
    };
  }
}

/**
 * Crea una nueva marca
 */
export async function createBrand(
  brandData: Omit<Brand, "id">
): Promise<{ brand?: Brand; error?: string }> {
  try {
    const apiData = adaptBrandToApi(brandData);
    const response = await apiClient.post<ApiBrand>("/brands", apiData);

    const newBrand = adaptBrandFromApi(response.data);
    revalidatePath("/services/brand-reg");
    return { brand: newBrand };
  } catch (error: unknown) {
    console.error("Error creando marca:", error);
    return {
      error:
        (error as { response: { data: { detail: string } } }).response?.data
          ?.detail ||
        (error as { message: string }).message ||
        "Error al crear la marca",
    };
  }
}

/**
 * Actualiza una marca existente
 */
export async function updateBrand(
  id: number,
  brandData: Partial<Brand>
): Promise<{ brand?: Brand; error?: string }> {
  try {
    const apiData = adaptBrandToApi(brandData);
    const response = await apiClient.put<ApiBrand>(`/brands/${id}`, apiData);

    const updatedBrand = adaptBrandFromApi(response.data);
    revalidatePath("/services/brand-reg");
    return { brand: updatedBrand };
  } catch (error: unknown) {
    console.error(`Error actualizando marca ${id}:`, error);
    return {
      error:
        (error as { response: { data: { detail: string } } }).response?.data
          ?.detail ||
        (error as { message: string }).message ||
        "Error al actualizar la marca",
    };
  }
}

/**
 * Elimina una marca
 */
export async function deleteBrand(
  id: number
): Promise<{ success: boolean; error?: string }> {
  try {
    await apiClient.delete(`/brands/${id}`);
    revalidatePath("/services/brand-reg");
    return { success: true };
  } catch (error: unknown) {
    console.error(`Error eliminando marca ${id}:`, error);
    return {
      success: false,
      error:
        (error as { response: { data: { detail: string } } }).response?.data
          ?.detail ||
        (error as { message: string }).message ||
        "Error al eliminar la marca",
    };
  }
}
