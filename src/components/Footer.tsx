import Link from "next/link";
import { LogoPair } from "./LogoPair";
import { footerLinks } from "@/content/navigation";
import { site } from "@/content/site";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export function Footer() {
  return (
    <footer className="bg-marine text-white">
      <div className="container-shell py-14 md:py-16">
        <div className="grid gap-10 md:grid-cols-2 xl:grid-cols-4">
          <div className="xl:col-span-1">
            <LogoPair tone="dark" />
            <p className="mt-5 font-heading text-lg font-semibold text-white">
              {site.fullName}
            </p>
            <p className="mt-1 text-adn italic">« {site.slogan} »</p>
            <p className="mt-4 text-sm text-white/75 leading-relaxed">
              {site.datesLong} · {site.location.display}.<br />
              Organisée par le {site.organizer}.
            </p>
          </div>

          <div>
            <p className="font-heading font-semibold text-white mb-4">Le site</p>
            <ul className="space-y-2.5">
              {footerLinks.slice(0, 7).map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-white/75 hover:text-white transition">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-heading font-semibold text-white mb-4">Informations</p>
            <ul className="space-y-2.5">
              {footerLinks.slice(7).map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-white/75 hover:text-white transition">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-heading font-semibold text-white mb-4">Contact</p>
            <ul className="space-y-3 text-sm text-white/75">
              {site.contacts.whatsapp.map((w) => (
                <li key={w.number}>
                  <a
                    href={buildWhatsAppLink(w.number, "Bonjour, je vous contacte au sujet de la JEB 2027.")}
                    className="hover:text-white transition inline-flex items-center gap-2"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="text-adn" aria-hidden="true">WhatsApp</span>
                    <span>{w.display}</span>
                  </a>
                </li>
              ))}
              <li>
                <span className="text-white/50">E-mail : </span>
                <span>{site.contacts.email}</span>
              </li>
            </ul>
            <p className="mt-6 text-sm text-white/60">
              Dassa-Zoumè, Bénin
            </p>
          </div>
        </div>

        <div className="mt-12 border-t border-white/15 pt-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between text-sm text-white/60">
          <p>© 2026–2027 {site.organizer}. Une organisation {site.organizer}.</p>
          <p>
            <Link href="/mentions" className="hover:text-white underline underline-offset-2">Mentions légales & confidentialité</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
