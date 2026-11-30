import SuperAdminLayout from "@/src/Component/Spaces/SuperAdmin/Layout";
import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Groupe de louange - Nazaréen",
  description: "Application de gestion",
};

export default async function RootAdminLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <SuperAdminLayout>{children}</SuperAdminLayout>;
}
