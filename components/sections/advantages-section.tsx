import { advantages } from "@/lib/site-data";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

export function AdvantagesSection() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <SectionHeading
            align="left"
            eyebrow="Keunggulan"
            title="Dibangun dengan proses yang jelas dan hasil yang mudah dipakai"
            description="Kami menjaga proses tetap terarah dari konsultasi awal sampai website atau sistem siap digunakan oleh tim Anda."
          />

          <div className="grid gap-5 sm:grid-cols-2">
            {advantages.map((advantage) => {
              const Icon = advantage.icon;
              return (
                <div key={advantage.title} className="rounded-3xl border border-slate-200 p-6">
                  <Icon className="h-7 w-7 text-blue-600" aria-hidden="true" />
                  <h3 className="mt-5 text-lg font-bold text-slate-950">{advantage.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{advantage.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
