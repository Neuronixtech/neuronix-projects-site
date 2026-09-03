import Link from "next/link";
import { MessageCircle, Mail } from "lucide-react";
import { buildWhatsAppLink } from "@/lib/site-config";

export default function EnquiryActions({
  projectTitle,
}: {
  projectTitle: string;
}) {
  const message = `Hi Neuronix Technologies, I'm interested in the "${projectTitle}" project. Could you share more details?`;

  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <a
        href={buildWhatsAppLink(message)}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 rounded-full bg-emerald-500 px-5 py-3 text-sm font-medium text-black transition-opacity hover:opacity-90"
      >
        <MessageCircle size={18} />
        Enquire on WhatsApp
      </a>
      <Link
        href={`/contact?project=${encodeURIComponent(projectTitle)}`}
        className="flex items-center justify-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-medium text-foreground transition-colors hover:border-accent/40"
      >
        <Mail size={18} />
        Enquire via Email
      </Link>
    </div>
  );
}
