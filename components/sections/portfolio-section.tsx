import { portfolios } from "@/lib/site-data";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

export function PortfolioSection() {
  return (
    <section id="portfolio" className="bg-slate-50 py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Portfolio"
          title="Contoh solusi yang bisa dikembangkan"
          description="Beberapa tipe project yang relevan untuk bisnis kecil, sekolah, instansi, dan tim yang ingin mulai digitalisasi."
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {portfolios.map((project) => (
            <article
              key={project.title}
              className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
            >
              <div className="h-44 bg-gradient-to-br from-blue-600 via-blue-500 to-slate-900 p-5">
                <div className="flex h-full flex-col justify-between rounded-2xl border border-white/20 bg-white/10 p-4 text-white backdrop-blur">
                  <span className="w-fit rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
                    {project.category}
                  </span>
                  <div className="space-y-2">
                    <div className="h-2 w-24 rounded-full bg-white/70" />
                    <div className="h-2 w-36 rounded-full bg-white/40" />
                    <div className="h-2 w-28 rounded-full bg-white/30" />
                  </div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-950">{project.title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{project.description}</p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
