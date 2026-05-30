import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { whatsappUrl } from "@/lib/site-data";
import { Container } from "@/components/ui/container";

export function WhatsappCta() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <Container>
        <div className="rounded-[2rem] bg-slate-950 px-6 py-12 text-center text-white sm:px-10 lg:px-16">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600">
            <MessageCircle className="h-7 w-7" aria-hidden="true" />
          </div>
          <h2 className="mx-auto mt-6 max-w-3xl text-3xl font-bold tracking-normal sm:text-4xl">
            Siap mulai membangun website atau sistem untuk kebutuhan Anda?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl leading-8 text-slate-300">
            Ceritakan kebutuhan Anda. Kami bantu petakan solusi yang paling tepat
            sebelum proyek dimulai.
          </p>
          <Link
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-4 text-base font-semibold text-slate-950 transition hover:bg-blue-50"
          >
            Konsultasi Gratis via WhatsApp
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
