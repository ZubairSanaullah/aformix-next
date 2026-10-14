import type { ReactNode } from "react";
import "@/styles/products.css";

export default function ProductsLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <>{children}</>;
}
