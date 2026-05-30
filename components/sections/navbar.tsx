import Link from "next/link";
import { Code2 } from "lucide-react";
import { navItems, whatsappUrl } from "@/lib/site-data";
import { Container } from "@/components/ui/container";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur">
      <Container className="flex h-20 items-center justify-between">
        <Link href="#" className="flex items-center gap-3" aria-label="Coding Studio">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white">
            <Code2 className="h-6 w-6" aria-hidden="true" />
          </span>
          <span className="leading-tight">
            <span className="block text-lg font-bold text-slate-950">Coding Studio</span>
            <span className="block text-xs font-medium text-slate-500">Software House</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Navigasi utama">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-600 transition hover:text-blue-600"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="hidden rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 lg:inline-flex"
        >
          Konsultasi Gratis
        </Link>
      </Container>
    </header>
  );
}
