import MembersLayout from "@/src/Component/Spaces/Members/Layout";
import { Metadata } from "next";
import React from "react";
import { getCurrentUser } from "../Auth/user";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Groupe de louange - Nazaréen",
  description: "Application de gestion",
};

export default async function MemberLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const user = await getCurrentUser();
  if (!user) redirect("/");
  return <MembersLayout>{children}</MembersLayout>;
}
