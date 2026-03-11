import { ReactNode } from "react";
import { NavBar } from "./NavBar";
import { Footer } from "./Footer";

export function MainLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <NavBar />
      <main className="flex-1">
        <div className="mx-auto w-full max-w-6xl px-4 py-8 md:py-12">
          {children}
        </div>
      </main>
      <Footer />
    </div>
  );
}

