import type { Metadata } from "next";
import "./globals.css";
import { MainLayout } from "@/components/layout/MainLayout";
import { FirebaseAnalytics } from "@/components/FirebaseAnalytics";

export const metadata: Metadata = {
  title: "JP – Jeunesse et Progrès | Organisation jeunesse Haïti",
  description:
    "JP – Jeunesse et Progrès est une organisation de jeunesse haïtienne engagée pour le progrès social, l’éducation citoyenne et le développement local en Haïti.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased">
        <FirebaseAnalytics />
        <MainLayout>{children}</MainLayout>
      </body>
    </html>
  );
}

