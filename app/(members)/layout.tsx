import MembersLayout from "@/src/Component/Spaces/Members/Layout";
import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Groupe de louange - Nazaréen",
  description: "Application de gestion",
};

export default async function MemberLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <MembersLayout>{children}</MembersLayout>;
}
