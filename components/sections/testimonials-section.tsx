import { Quote } from "lucide-react";
import { testimonials } from "@/lib/site-data";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

export function TestimonialsSection() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Testimoni"
          title="Dipercaya untuk membuat solusi yang praktis"
          description="Feedback dari tipe klien yang membutuhkan website dan sistem yang mudah dijalankan oleh tim."
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <figure key={testimonial.name} className="rounded-3xl border border-slate-200 p-7 shadow-sm">
              <Quote className="h-8 w-8 text-blue-600" aria-hidden="true" />
              <blockquote className="mt-5 leading-8 text-slate-700">
                “{testimonial.quote}”
              </blockquote>
              <figcaption className="mt-6 border-t border-slate-100 pt-5">
                <p className="font-bold text-slate-950">{testimonial.name}</p>
                <p className="mt-1 text-sm text-slate-500">{testimonial.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
