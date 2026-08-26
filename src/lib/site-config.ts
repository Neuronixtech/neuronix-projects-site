// TODO: replace these placeholder contact details with your real ones.
export const siteConfig = {
  name: "Neuronix Technologies",
  shortName: "Neuronix",
  tagline: "Academic Projects for Web Development, AI, VLSI & IoT/Electronics",
  description:
    "Neuronix Technologies provides ready-to-submit academic projects across Web Development, AI, VLSI and IoT/Electronics — complete with source code, reports and documentation.",
  email: "contact@neuronixtechnologies.com",
  phone: "+91 90000 00000",
  whatsappNumber: "919000000000", // digits only, country code first, no + or spaces
  address: "India",
};

export function buildWhatsAppLink(message: string) {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encoded}`;
}

export function buildMailtoLink(subject: string, body: string) {
  return `mailto:${siteConfig.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
}
