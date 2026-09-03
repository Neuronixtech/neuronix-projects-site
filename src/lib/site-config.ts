export const siteConfig = {
  name: "Neuronix Technologies",
  shortName: "Neuronix",
  tagline: "Academic Projects for Web Development, AI, VLSI & IoT/Electronics",
  description:
    "Neuronix Technologies provides ready-to-submit academic projects across Web Development, AI, VLSI and IoT/Electronics — complete with source code, reports and documentation.",
  email: "neuronixtechnologies@gmail.com",
  phone: "+91 91873 76646",
  whatsappNumber: "919187376646", // digits only, country code first, no + or spaces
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
