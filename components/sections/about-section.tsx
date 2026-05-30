import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

export function AboutSection() {
  return (
    <section id="tentang" className="bg-white py-20 sm:py-24">
      <Container className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <SectionHeading
          align="left"
          eyebrow="Tentang Coding Studio"
          title="Software house yang membantu bisnis bekerja lebih digital"
          description="Kami merancang dan membangun produk web yang fokus pada kebutuhan nyata: memperjelas informasi, mempercepat proses, dan memudahkan tim mengelola operasional."
        />

        <div className="grid gap-4 sm:grid-cols-3">
          {[
            ["01", "Pahami kebutuhan", "Scope proyek dibuat jelas sebelum development dimulai."],
            ["02", "Bangun solusi", "UI, fitur, dan alur kerja dibuat sesuai prioritas."],
            ["03", "Siap digunakan", "Hasil akhir mudah dipakai, dipresentasikan, dan dikembangkan."]
          ].map(([number, title, description]) => (
            <div key={number} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-sm font-bold text-blue-600">{number}</p>
              <h3 className="mt-4 text-lg font-bold text-slate-950">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{description}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
