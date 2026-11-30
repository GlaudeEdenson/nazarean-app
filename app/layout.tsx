import { Suspense } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "@/src/Provider/AuthProvider";
import {
  getUserInfoFromTokens,
  getUserTokens,
} from "@/src/services/server/auth";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

async function AuthBoundary({ children }: { children: React.ReactNode }) {
  const tokens = await getUserTokens();
  const user = tokens ? getUserInfoFromTokens(tokens) : null;

  return <AuthProvider user={user}>{children}</AuthProvider>;
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      style={{ scrollBehavior: "smooth" }}
      data-scroll-behavior="smooth"
    >
      <body>
        <Toaster
          position="top-center"
          reverseOrder={false}
          toastOptions={{ style: { textAlign: "center" } }}
        />
        <Suspense fallback={null}>
          <AuthBoundary>{children}</AuthBoundary>
        </Suspense>
      </body>
    </html>
  );
}
