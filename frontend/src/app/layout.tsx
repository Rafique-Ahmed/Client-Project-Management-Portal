import type { Metadata } from "next";
import "./../styles/globals.css";
import { ToastProvider } from "@/providers/toast-provider";
import { AppShell } from "@/components/layout/AppShell";

export const metadata: Metadata = {
  title: "Client & Project Management Portal",
  description: "Manage clients, projects, and tasks",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
<html lang="en">
  <body className="antialiased">
<ToastProvider><AppShell>{children}</AppShell></ToastProvider>
  </body>
</html>
  );
}

