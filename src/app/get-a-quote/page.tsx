import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { pageMeta } from "@/lib/metadata";
import QuoteForm from "./QuoteForm";

export const metadata: Metadata = pageMeta({
  title: "Get a quote",
  description: "Tell AC North about your business and the area you cover, and we will reply with a quote for local SEO.",
  path: "/get-a-quote",
  image: "/og/home.jpg",
});

export default function GetAQuote() {
  return (
    <>
      <PageHeader
        crumbs={[{ href: "/get-a-quote", label: "Get a quote" }]}
        title="Get a quote"
        lead="Tell us about your business and the area you cover. We will reply with a quote."
      />
      <section className="wrap grid gap-12 py-14 md:grid-cols-12 md:py-20">
        <div className="md:col-span-4">
          <h2 className="text-[1.375rem] font-semibold leading-snug tracking-[-0.015em]">What happens next</h2>
          <ol className="mt-5 grid gap-3 text-[0.9375rem] leading-relaxed text-muted">
            <li>1. We look at where you rank now for your trade and town.</li>
            <li>2. We reply with a quote and what the first week would involve.</li>
            <li>3. If you go ahead, we start with access to your Google Business Profile and website.</li>
          </ol>
        </div>
        <div className="relative md:col-span-8">
          <QuoteForm />
        </div>
      </section>
    </>
  );
}
