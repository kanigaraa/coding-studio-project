import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { audience, whatsappUrl } from "@/lib/site-data";
import { Container } from "@/components/ui/container";

const highlights = [
  "Website profesional",
  "Dashboard admin",
  "Sistem internal"
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-slate-100 bg-gradient-to-b from-blue-50 via-white to-white">
      <Container className="grid gap-12 pb-20 pt-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:pb-24 lg:pt-20">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-2 text-sm font-semibold text-blue-700 shadow-sm">
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            Software house untuk kebutuhan digital yang rapi
          </div>

          <h1 className="mt-7 max-w-4xl text-4xl font-bold tracking-normal text-slate-950 sm:text-5xl lg:text-6xl">
            Bangun Sistem Digital yang Rapi, Cepat, dan Siap Dipakai
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            Coding Studio membantu UMKM, sekolah, instansi, dan startup kecil
            membuat website, landing page, dashboard admin, serta sistem internal
            yang profesional dan mudah digunakan.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-6 py-4 text-base font-semibold text-white shadow-xl shadow-blue-600/20 transition hover:bg-blue-700"
            >
              Konsultasi Gratis via WhatsApp
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
            <Link
              href="#portfolio"
              className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-6 py-4 text-base font-semibold text-slate-800 transition hover:border-blue-300 hover:text-blue-700"
            >
              Lihat Portfolio
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-3 text-sm font-medium text-slate-600 sm:grid-cols-3">
            {highlights.map((item) => (
              <div key={item} className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-blue-600" aria-hidden="true" />
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[2rem] border border-slate-200 bg-white p-5 shadow-xl shadow-slate-200/70">
          <div className="rounded-3xl bg-slate-950 p-5 text-white">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <p className="text-sm text-blue-200">Project Overview</p>
                <p className="mt-1 text-xl font-semibold">Coding Studio</p>
              </div>
              <div className="rounded-full bg-blue-500 px-3 py-1 text-xs font-semibold">
                On Track
              </div>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {audience.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="rounded-2xl bg-white/10 p-4">
                    <Icon className="h-6 w-6 text-blue-300" aria-hidden="true" />
                    <p className="mt-4 text-sm text-slate-300">Solusi untuk</p>
                    <p className="mt-1 font-semibold">{item.label}</p>
                  </div>
                );
              })}
            </div>

            <div className="mt-5 rounded-2xl bg-white p-5 text-slate-950">
              <div className="flex items-center justify-between">
                <p className="font-semibold">Kebutuhan utama</p>
                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                  Prioritas
                </span>
              </div>
              <div className="mt-5 space-y-4">
                {["Analisis kebutuhan", "Desain UI responsif", "Development", "Deploy & handover"].map(
                  (item, index) => (
                    <div key={item} className="flex items-center gap-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">
                        {index + 1}
                      </span>
                      <span className="text-sm font-medium text-slate-700">{item}</span>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
