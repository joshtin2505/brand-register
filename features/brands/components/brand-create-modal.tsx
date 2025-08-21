"use client";

import { Brand } from "../types";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Stepper,
  StepperContent,
  StepperIndicator,
  StepperItem,
  StepperNav,
  StepperPanel,
  StepperSeparator,
} from "@/components/ui/stepper";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

interface BrandCreateModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (brand: Omit<Brand, "id">) => void;
}

/**
 * Modal para crear una nueva marca con un proceso de pasos
 */
export function BrandCreateModal({
  isOpen,
  onClose,
  onSubmit,
}: BrandCreateModalProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    marca: "",
    titular: "",
    estado: "Pendiente" as Brand["estado"],
  });

  const steps = [
    { number: 1, title: "Información de la Marca" },
    { number: 2, title: "Información del Titular" },
    { number: 3, title: "Resumen" },
  ];

  const handleNext = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = () => {
    onSubmit(formData);
    setCurrentStep(1);
    setFormData({ marca: "", titular: "", estado: "Pendiente" });
  };

  const handleClose = () => {
    onClose();
    setCurrentStep(1);
    setFormData({ marca: "", titular: "", estado: "Pendiente" });
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-center">Registro de Marca</DialogTitle>
        </DialogHeader>

        {/* Stepper visual */}
        <Stepper
          value={currentStep}
          onValueChange={setCurrentStep}
          className="mb-8"
        >
          <StepperNav>
            {steps.map((step, idx) => (
              <StepperItem key={step.number} step={step.number}>
                <StepperIndicator className="data-[state=completed]:bg-green-500 data-[state=completed]:text-white data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=inactive]:text-gray-500">
                  {step.number}
                </StepperIndicator>
                {idx < steps.length - 1 && (
                  <StepperSeparator className="group-data-[state=completed]/step:bg-green-500" />
                )}
              </StepperItem>
            ))}
          </StepperNav>

          {/* Step Content con StepperContent */}
          <div className="min-h-[200px]">
            <StepperPanel>
              <StepperContent value={1}>
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold font-montserrat text-center">
                    Información de la Marca
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="marca" className="font-open-sans">
                        Marca a Registrar
                      </Label>
                      <Input
                        id="marca"
                        value={formData.marca}
                        onChange={(e) =>
                          setFormData({ ...formData, marca: e.target.value })
                        }
                        placeholder="Ingrese el nombre de la marca"
                        className="mt-2"
                      />
                    </div>
                  </div>
                </div>
              </StepperContent>
              <StepperContent value={2}>
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold font-montserrat text-center">
                    Información del Titular
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="titular" className="font-open-sans">
                        Titular de la marca
                      </Label>
                      <Input
                        id="titular"
                        value={formData.titular}
                        onChange={(e) =>
                          setFormData({ ...formData, titular: e.target.value })
                        }
                        placeholder="Ingrese el nombre del titular"
                        className="mt-2"
                      />
                    </div>
                    <div>
                      <Label htmlFor="estado" className="font-open-sans">
                        Estado inicial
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
                  </div>
                </div>
              </StepperContent>
              <StepperContent value={3}>
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold font-montserrat text-center">
                    Resumen
                  </h3>
                  <div className="bg-card p-6 rounded-lg border space-y-4">
                    <div>
                      <span className="font-semibold font-open-sans text-muted-foreground">
                        Marca a Registrar:
                      </span>
                      <span className="ml-2 font-open-sans">
                        {formData.marca}
                      </span>
                    </div>
                    <div>
                      <span className="font-semibold font-open-sans text-muted-foreground">
                        Titular de la marca:
                      </span>
                      <span className="ml-2 font-open-sans">
                        {formData.titular}
                      </span>
                    </div>
                    <div>
                      <span className="font-semibold font-open-sans text-muted-foreground">
                        Estado:
                      </span>
                      <span className="ml-2 font-open-sans">
                        {formData.estado}
                      </span>
                    </div>
                  </div>
                </div>
              </StepperContent>
            </StepperPanel>
          </div>
        </Stepper>

        {/* Navigation Buttons */}
        <div className="flex justify-between pt-6">
          <Button
            variant="outline"
            onClick={handleBack}
            disabled={currentStep === 1}
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            Atrás
          </Button>

          {currentStep < 3 ? (
            <Button
              onClick={handleNext}
              disabled={
                (currentStep === 1 && !formData.marca) ||
                (currentStep === 2 && !formData.titular)
              }
              variant="default"
              className=""
            >
              Continuar
              <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          ) : (
            <Button onClick={handleSubmit} variant="default">
              Crear
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
