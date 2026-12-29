"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import type { ServiceId } from "@/constants/services";

type Interest = ServiceId | "";

const ServiceContext = createContext<{
  service: Interest;
  setService: (value: Interest) => void;
} | null>(null);

export function ServiceProvider({ children }: { children: ReactNode }) {
  const [service, setService] = useState<Interest>("");
  return (
    <ServiceContext.Provider value={{ service, setService }}>
      {children}
    </ServiceContext.Provider>
  );
}

export function useServiceInterest() {
  const context = useContext(ServiceContext);
  if (!context) throw new Error("ServiceProvider is missing");
  return context;
}

export function ServiceLink({ service, children }: { service: ServiceId; children: ReactNode }) {
  const { setService } = useServiceInterest();
  return (
    <Button asChild arrow size="lg">
      <a href="#contact" onClick={() => setService(service)}>{children}</a>
    </Button>
  );
}
