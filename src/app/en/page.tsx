import { EnglishHome } from "@/components/en/EnglishPages";
import { englishMetadata } from "@/lib/english-seo";

export const metadata = englishMetadata("/en", "Live online coding classes for kids", "Programming for children from Grade 3. Learn mathematics, algorithms, Python and software engineering through live lessons in English or Russian. Try a free 45-minute lesson.");

export default function Page() {
  const organisation = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    "@id": "https://tirskix-academy.com/#organization",
    name: "TirSkix Academy",
    url: "https://tirskix-academy.com/en",
    logo: "https://tirskix-academy.com/logo-en.svg",
    description: "Live online programming education for children, mathematical reasoning and problem-solving.",
    address: { "@type": "PostalAddress", addressLocality: "Irkutsk", addressCountry: "RU" },
    contactPoint: { "@type": "ContactPoint", contactType: "customer support", email: "director@academy-wincode.com", availableLanguage: ["English", "Russian"] },
  };
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(organisation)}} /><EnglishHome /></>;
}
