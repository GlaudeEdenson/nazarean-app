import SuperAdminLayout from "@/src/Component/Spaces/SuperAdmin/Layout";
import { Metadata } from "next";
import React from "react";
import { getCurrentUser } from "../Auth/user";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Groupe de louange - Nazaréen",
  description: "Application de gestion",
};

export default async function RootAdminLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const user = await getCurrentUser(); 
  if (!user) redirect("/");
  return <SuperAdminLayout>{children}</SuperAdminLayout>;
}
