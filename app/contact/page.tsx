import type { Metadata } from "next";
import { ContactForm } from "@/components/sections/ContactForm";
import { PageHeader } from "@/components/ui/PageHeader";
import { CONTACT_DETAILS } from "@/constants/navigation";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Reach out to the AirPods Studio team for inquiries and support.",
};

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-12 sm:py-16">
      <PageHeader
        eyebrow="Contact Us"
        title="Let's get in touch."
        description="Have a question about a product, order, or collaboration? Send us a message and our team will respond soon."
      />

      <div className="grid gap-8 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <ContactForm />
        </div>

        <aside className="space-y-4 rounded-3xl border border-black/8 bg-white p-6 shadow-sm sm:p-8 lg:col-span-2">
          <h2 className="text-lg font-semibold text-[#1d1d1f]">
            Contact Details
          </h2>
          <dl className="space-y-4">
            {CONTACT_DETAILS.map((detail) => (
              <div key={detail.label}>
                <dt className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  {detail.label}
                </dt>
                <dd className="mt-1 text-sm text-[#1d1d1f]">{detail.value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </section>
  );
}
