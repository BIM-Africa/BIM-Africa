import Link from "next/link";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

export default function FrenchNotFound() {
  return <div lang="fr" className="min-h-screen bg-[#191B19] text-white"><Navbar locale="fr"/><main id="main-content" lang="fr" className="mx-auto flex min-h-[60vh] max-w-4xl flex-col items-center justify-center px-6 text-center"><p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#C89B7C]">Erreur 404</p><h1 className="mt-3 text-3xl font-medium sm:text-4xl">Page introuvable</h1><p className="mt-4 max-w-xl leading-7 text-white/70">La page demandée n’existe pas ou n’est plus disponible. Vous pouvez revenir à l’accueil de BIM Africa.</p><Link href="/fr" className="mt-7 rounded-full bg-[#8D5638] px-6 py-3 text-sm font-semibold hover:bg-[#593B2C]">Retour à l’accueil</Link></main><Footer locale="fr"/></div>;
}
