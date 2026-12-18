import Link from "next/link";
import Container from "@/components/ui/Container";
import ImageSlot from "@/components/ui/ImageSlot";
import { getSessionUser } from "@/lib/session";
import { images } from "@/lib/images";
import { quickLinks, site, socials } from "@/lib/site";
import type { IconType } from "react-icons";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTiktok, FaXTwitter } from "react-icons/fa6";

// Which icon goes with which name in the socials list (lib/site.ts).
const socialIcons: Record<string, IconType> = {
  Facebook: FaFacebookF,
  Instagram: FaInstagram,
  LinkedIn: FaLinkedinIn,
  TikTok: FaTiktok,
  X: FaXTwitter,
};


export default async function Footer() {
  const user = await getSessionUser();

  return (
    <footer className="mt-20 bg-brand-900 text-brand-100">
      <Container className="grid gap-10  pt-12 pb-8 md:grid-cols-3">
        <div className="flex items-start gap-4">
          <ImageSlot src={images.footerLogo} alt="Ascendant Administration logo" label="Logo" compact className="h-14 w-14 shrink-0 rounded-lg" />
          <p className="max-w-xs text-sm leading-relaxed">{site.inspiredBy}</p>
        </div>

        {/* Quick links only show once logged in */}
        {user && (
          <div>
            <h2 className="font-display text-base font-semibold text-accent-500">Quick links</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-accent-500">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className={user ? "" : "md:col-span-2"}>
          <h2 className="font-display text-base font-semibold text-accent-500">Contact address</h2>
          <p className="mt-3 text-sm leading-relaxed">{site.address}</p>
          <p className="mt-2 text-sm">
            Gmail: <a href={`mailto:${site.email}`} className="underline hover:text-accent-500">{site.email}</a>
          </p>
        
        </div>
      </Container>
       <ul className="mt-4 flex flex-wrap gap-2 sm:gap-3 items-center justify-center pb-2">
  {socials.map((s) => {
    const Icon = socialIcons[s.label];
    return (
      <li key={s.label}>
        <a
          href={s.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={s.label}
          title={s.label}
          className="flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-brand-400 transition-colors hover:border-accent-500 hover:text-accent-500"
        >
          {Icon ? <Icon size={18} aria-hidden="true" /> : s.label}
        </a>
      </li>
    );
  })}
</ul>
      <div className="border-t border-accent-500 py-5 text-center text-xs">© {new Date().getFullYear()} FINSA, University of Ilorin. All rights reserved.</div>
    </footer>
  );
}
