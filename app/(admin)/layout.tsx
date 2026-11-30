import AdminLayout from "@/src/Component/Spaces/Admin/Layout";
import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Groupe de louange - Nazaréen",
  description: "Application de gestion",
};
export default async function RootAdminLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <AdminLayout>{children}</AdminLayout>;
}
