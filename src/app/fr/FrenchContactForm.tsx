"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import Script from "next/script";
import { Mail, Phone, Send, Clock, MessageCircle } from "lucide-react";

const RECAPTCHA_KEY = "6LcPmRgsAAAAAK2lz2Pf-iR5l-yV7x98mKR3GMFj";
const CONTACT_API = "https://bim-africa-backend-six.vercel.app/api/contact";

export default function FrenchContactForm() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [busy, setBusy] = useState(false);
  const [success, setSuccess] = useState(false);

  function update(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: name === "phone" ? value.replace(/\D/g, "").slice(0, 15) : value }));
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setSuccess(false);
    try {
      const captchaToken = await window.grecaptcha?.execute(RECAPTCHA_KEY, { action: "contact_form" });
      if (!captchaToken) {
        window.alert("La vérification de sécurité a échoué. Veuillez réessayer.");
        setBusy(false);
        return;
      }
      const response = await fetch(CONTACT_API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, captchaToken }),
      });
      if (!response.ok) {
        window.alert("Votre message n’a pas pu être envoyé. Vérifiez vos informations ou contactez info@bim.africa.");
        setBusy(false);
        return;
      }
      setSuccess(true);
      setForm({ name: "", email: "", phone: "", message: "" });
      window.setTimeout(() => setSuccess(false), 5000);
    } catch {
      window.alert("Erreur réseau. Veuillez réessayer.");
    }
    setBusy(false);
  }

  return <>
    <Script src={`https://www.google.com/recaptcha/api.js?render=${RECAPTCHA_KEY}`} strategy="afterInteractive"/>
    <section className="mx-auto grid max-w-7xl gap-8 px-6 py-12 lg:grid-cols-2 md:px-10">
      <div className="rounded-2xl border border-[#A96B45] bg-gradient-to-br from-[#593B2C]/30 to-[#593B2C]/20 p-7 sm:p-8">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#8D5638]"><Send className="h-6 w-6 text-white"/></div>
        <h2 className="text-center text-2xl font-medium text-white sm:text-3xl">Envoyez-nous un message</h2>
        <p className="mt-3 text-center text-sm leading-6 text-white/70">Décrivez votre projet de site web, vos besoins en sécurité ou votre demande d’assistance numérique.</p>
        <form lang="fr" onSubmit={submit} className="mt-7 space-y-4">
          <input name="name" aria-label="Votre nom complet" autoComplete="name" value={form.name} onChange={update} placeholder="Votre nom complet" required className="w-full rounded-lg border border-gray-600 bg-[#191B19]/50 px-4 py-3 text-white placeholder:text-white/40 focus:border-[#A96B45] focus:outline-none"/>
          <input type="email" name="email" aria-label="Adresse e-mail" autoComplete="email" value={form.email} onChange={update} placeholder="Votre adresse e-mail" required className="w-full rounded-lg border border-gray-600 bg-[#191B19]/50 px-4 py-3 text-white placeholder:text-white/40 focus:border-[#A96B45] focus:outline-none"/>
          <input type="tel" name="phone" aria-label="Numéro de téléphone" autoComplete="tel" value={form.phone} onChange={update} placeholder="Numéro de téléphone (facultatif)" className="w-full rounded-lg border border-gray-600 bg-[#191B19]/50 px-4 py-3 text-white placeholder:text-white/40 focus:border-[#A96B45] focus:outline-none"/>
          <textarea name="message" aria-label="Décrivez votre projet" rows={4} value={form.message} onChange={update} placeholder="Décrivez votre projet ou votre demande…" className="w-full resize-none rounded-lg border border-gray-600 bg-[#191B19]/50 px-4 py-3 text-white placeholder:text-white/40 focus:border-[#A96B45] focus:outline-none"/>
          <button type="submit" disabled={busy} className="w-full rounded-lg bg-[#8D5638] py-3 font-semibold text-white transition hover:bg-[#593B2C] disabled:opacity-70">{busy ? "Envoi en cours…" : "Envoyer le message"}</button>
          {success && <p role="status" className="text-center text-sm text-green-400">Merci ! Votre message a bien été envoyé.</p>}
        </form>
      </div>
      <aside className="space-y-5">
        <div className="rounded-2xl border border-white/10 bg-[#20231F]/60 p-7"><h2 className="text-xl font-semibold text-white">Coordonnées</h2><div className="mt-5 grid gap-4 sm:grid-cols-2"><a href="mailto:sales@bim.africa" className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-4 text-white/80 hover:text-[#C89B7C]"><Mail className="mt-1 h-5 w-5 shrink-0 text-[#C89B7C]"/><span><strong className="block text-sm text-white">E-mail</strong>info@bim.africa<br/>sales@bim.africa</span></a><a href="tel:+23058010730" className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-4 text-white/80 hover:text-[#C89B7C]"><Phone className="mt-1 h-5 w-5 shrink-0 text-[#C89B7C]"/><span><strong className="block text-sm text-white">Téléphone et WhatsApp</strong>Maurice : +230 5801 0730</span></a><div className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-4 text-white/70"><span><strong className="block text-sm text-white">Marchés</strong>Maurice, Luxembourg et autres marchés</span></div><div className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-4 text-white/70"><Clock className="mt-1 h-5 w-5 shrink-0 text-[#C89B7C]"/><span><strong className="block text-sm text-white">Heures d’ouverture</strong>Semaine : 9 h – 17 h<br/>Week-end : fermé</span></div></div><div className="mt-4 flex flex-wrap gap-3"><a href="https://wa.me/message/VLID27EWBIPND1" target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/15 px-4 py-2 text-xs text-white/80 hover:border-[#A96B45]">WhatsApp Maurice</a><a href="https://wa.me/352661784276" target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/15 px-4 py-2 text-xs text-white/80 hover:border-[#A96B45]">WhatsApp Luxembourg</a></div></div>
        <div className="rounded-2xl bg-gradient-to-br from-[#A96B45] to-[#8D5638] p-7"><h2 className="text-2xl font-medium text-white">Besoin d’une aide urgente ?</h2><p className="mt-3 text-sm leading-6 text-white/85">En cas d’interruption de site, de suspicion d’incident de sécurité ou de problème de paiement, appelez-nous ou envoyez-nous un message en précisant l’adresse du site et le problème rencontré.</p><a href="https://wa.me/message/VLID27EWBIPND1" target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#593B2C]"><MessageCircle size={16}/> Nous écrire sur WhatsApp</a></div>
      </aside>
    </section>
  </>;
}
