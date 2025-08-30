"use client";

import { CarTaxiFront, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PriceAlertDialog } from "@/components/price-alert-dialog";

export function Header() {
  return (
    <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-10">
      <div className="container mx-auto flex items-center justify-between p-4">
        <div className="flex items-center gap-3">
          <CarTaxiFront className="h-8 w-8 text-primary" />
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            RideWise
          </h1>
        </div>
        <PriceAlertDialog>
          <Button variant="ghost" size="sm">
            <Bell className="mr-2 h-4 w-4" />
            Set Price Alert
          </Button>
        </PriceAlertDialog>
      </div>
    </header>
  );
}
