import Link from "next/link";
import { Code2 } from "lucide-react";
import { navItems, whatsappUrl } from "@/lib/site-data";
import { Container } from "@/components/ui/container";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white py-10">
      <Container className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white">
            <Code2 className="h-6 w-6" aria-hidden="true" />
          </span>
          <div>
            <p className="font-bold text-slate-950">Coding Studio</p>
            <p className="mt-1 text-sm text-slate-500">
              Software house untuk website dan sistem internal.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-sm font-medium text-slate-600">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-blue-600">
              {item.label}
            </Link>
          ))}
          <Link href={whatsappUrl} target="_blank" rel="noreferrer" className="text-blue-600">
            WhatsApp
          </Link>
        </div>
      </Container>
    </footer>
  );
}
