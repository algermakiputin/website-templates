"use client";

import { useState } from "react";
import MainHeader from "./MainHeader";
import DepartmentNavigation from "./DepartmentNavigation";
import MobileDepartmentDrawer from "./MobileDepartmentDrawer";
import CartDrawer from "@/components/commerce/CartDrawer";

export default function SiteHeader() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <>
      <MainHeader onMenuOpen={() => setDrawerOpen(true)} />
      <DepartmentNavigation />
      <MobileDepartmentDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      />
      <CartDrawer />
    </>
  );
}
