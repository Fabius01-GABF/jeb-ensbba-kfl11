"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/content/site";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export function FloatingActionBar() {
  const pathname = usePathname();
  if (pathname === "/jy-serai") return null;
  const wa = site.contacts.whatsapp[0];
  const waLink = buildWhatsAppLink(
    wa.number,
    "Bonjour, je vous contacte au sujet de la JEB 2027 (5 & 6 février 2027, ENSBBA Dassa-Zoumè)."
  );
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-trait bg-white/96 backdrop-blur px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
      <div className="mx-auto flex max-w-[520px] gap-3">
        <Link href="/jy-serai" className="btn btn-primary flex-1 !px-4 !text-sm">
          J'y serai
        </Link>
        <a
          href={waLink}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-whatsapp flex-1 !px-4 !text-sm"
        >
          WhatsApp
        </a>
      </div>
    </div>
  );
}
