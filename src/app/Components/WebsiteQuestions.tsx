import Link from "next/link";
import { jsonLd } from "@/lib/site";

const questions = [
  { question: "How much does website development cost in Mauritius?", answer: "The scope determines the price of website design and development: the number of pages, content, design requirements, e-commerce features and integrations all matter. BIM Africa does not list a fixed package price here. Use the quotation tool for an initial estimate, then confirm the requirements and final scope with our team." },
  { question: "What affects the cost of an e-commerce website?", answer: "The cost of e-commerce website development depends on the product catalogue, store features, payment and delivery requirements, content, design and any integrations. BIM Africa reviews these requirements with you before agreeing the project scope and price." },
  { question: "How long does it take to develop a business website?", answer: "The timeline depends on the page count, features, content readiness, integrations and review process. BIM Africa agrees the project scope and delivery schedule with each client before work begins." },
  { question: "Can you improve or redesign an existing website?", answer: "Yes. Website redesign and upgrade work may include design improvements, new features, platform migrations, performance work and ongoing technical support. We review the current website and your business requirements before recommending changes." },
  { question: "Will my website work on mobile devices?", answer: "Responsive layouts are part of our website design and development process. We plan page content and navigation for different screen sizes and discuss any device-specific requirements during project scoping." },
  { question: "Does website development include SEO?", answer: "We consider page structure, mobile usability, metadata and performance during development. Search visibility also depends on useful content, competition and ongoing work. A website launch does not guarantee a particular Google position." },
  { question: "Do you build e-commerce websites and custom web applications?", answer: "Yes. We develop business websites, e-commerce websites and web applications such as client onboarding systems and quotation tools. Requirements, integrations and delivery stages are agreed for each project." },
  { question: "Are hosting and domain fees included in a website project?", answer: "Hosting, domain registration and ongoing maintenance depend on the agreed project scope. Check the written proposal for inclusions and renewal costs before approving the work." },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: questions.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
};

export default function WebsiteQuestions() {
  return (
    <section aria-labelledby="website-questions" className="max-w-[1200px] mx-auto px-6 md:px-10 py-12 sm:py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqSchema) }} />
      <h2 id="website-questions" className="text-white text-3xl sm:text-4xl">Website design questions</h2>
      <div className="mt-8 space-y-4">
        {questions.map(({ question, answer }) => (
          <details key={question} className="rounded-2xl border border-white/10 bg-[#191B19]/40 p-5 sm:p-6">
            <summary className="cursor-pointer text-lg text-white">{question}</summary>
            <p className="mt-4 text-white/85 leading-relaxed">{answer}</p>
          </details>
        ))}
      </div>
      <p className="mt-8 text-white/85 leading-relaxed">
        See our work for <Link href="/CaseStudy1" className="text-[#C89B7C] underline">NouMarmite</Link>,{" "}
        <Link href="/CaseStudy2" className="text-[#C89B7C] underline">Mauritius Health Travel</Link> and{" "}
        <Link href="/CaseStudy3" className="text-[#C89B7C] underline">Mauritius Travel & Tour</Link>, or{" "}
        <Link href="/contactus" className="text-[#C89B7C] underline">discuss your website</Link> with our team.
      </p>
      <p className="mt-4 text-white/85 leading-relaxed">
        We also provide <Link href="/CyberSecurity" className="text-[#C89B7C] underline">website security and cybersecurity services</Link> and{" "}
        <Link href="/DigitalSupport" className="text-[#C89B7C] underline">digital support outsourcing</Link> for businesses in Mauritius.
      </p>
    </section>
  );
}
