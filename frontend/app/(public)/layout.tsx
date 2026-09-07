import type { ReactNode } from "react";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RevealInitializer from "@/components/RevealInitializer";
import StructuredData from "@/components/StructuredData";
import FloatingWidgets from "@/components/FloatingWidgets";

interface PublicLayoutProps {
  children: ReactNode;
}

export default function PublicLayout({
  children,
}: PublicLayoutProps) {
  return (
    <>
      <StructuredData />
      <RevealInitializer />

      <Navbar />

      <main id="main-content">
        {children}
      </main>

      <Footer />

      <FloatingWidgets />
    </>
  );
}