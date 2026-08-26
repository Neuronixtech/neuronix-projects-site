import type { Metadata } from "next";
import { Suspense } from "react";
import { Mail, MessageCircle, Phone } from "lucide-react";
import Container from "@/components/Container";
import ContactForm from "@/components/ContactForm";
import { buildWhatsAppLink, siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Get in touch with ${siteConfig.name}.`,
};

export default function ContactPage() {
  return (
    <Container className="py-16">
      <div className="max-w-xl">
        <h1 className="text-3xl font-bold sm:text-4xl">Contact Us</h1>
        <p className="mt-4 text-muted">
          Have a question about a project, or looking for something specific?
          Send us a message and we&apos;ll get back to you.
        </p>
      </div>

      <div className="mt-12 grid gap-10 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-1">
          <a
            href={buildWhatsAppLink("Hi Neuronix Technologies, I have an enquiry.")}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-xl border border-border bg-surface p-4 text-sm hover:border-accent/40"
          >
            <MessageCircle size={18} className="text-emerald-400" />
            <div>
              <p className="font-medium">WhatsApp</p>
              <p className="text-muted">{siteConfig.phone}</p>
            </div>
          </a>
          <a
            href={`mailto:${siteConfig.email}`}
            className="flex items-center gap-3 rounded-xl border border-border bg-surface p-4 text-sm hover:border-accent/40"
          >
            <Mail size={18} className="text-accent" />
            <div>
              <p className="font-medium">Email</p>
              <p className="text-muted">{siteConfig.email}</p>
            </div>
          </a>
          <a
            href={`tel:${siteConfig.phone}`}
            className="flex items-center gap-3 rounded-xl border border-border bg-surface p-4 text-sm hover:border-accent/40"
          >
            <Phone size={18} className="text-accent-2" />
            <div>
              <p className="font-medium">Phone</p>
              <p className="text-muted">{siteConfig.phone}</p>
            </div>
          </a>
        </div>

        <div className="rounded-2xl border border-border bg-surface p-6 lg:col-span-2">
          <Suspense fallback={null}>
            <ContactForm />
          </Suspense>
        </div>
      </div>
    </Container>
  );
}
