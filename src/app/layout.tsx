import type { Metadata } from "next";
import { ClientLayout } from "@/components/ClientLayout";
import "./globals.css";

export const metadata: Metadata = {
  title: "DEVETƎSION | Built, not born.",
  description: "Dark luxury fashion house. Monolithic brutalism.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="bg-background text-text antialiased selection:bg-bone selection:text-background">
        <ClientLayout>
          {children}
        </ClientLayout>
      </body>
    </html>
  );
}
