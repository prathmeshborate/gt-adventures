import Link from "next/link";
import NavigationBrand, { navigationLinks } from "./NavigationBrand";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-[#436052] bg-[#102b22] text-[#eff3ea] [&_:focus-visible]:outline-2 [&_:focus-visible]:outline-offset-4 [&_:focus-visible]:outline-[#f8c64a]">
      <div className="mx-auto w-[91%] max-w-[76rem]">
        <div className="grid gap-x-8 gap-y-7 py-10 sm:grid-cols-2 lg:grid-cols-[1.45fr_.85fr_1fr_1fr] lg:py-14">
          <div>
            <NavigationBrand />
            <p className="mt-4 max-w-[26ch] text-base leading-relaxed text-[#cfdbd0]">Guided treks and team outings in the Sahyadris.</p>
          </div>
          <nav aria-labelledby="footer-explore">
            <h2 id="footer-explore" className="mb-2 text-sm font-semibold text-[#f6d681]">Explore</h2>
            <ul className="text-[.95rem] leading-relaxed">
              {navigationLinks.map(({ href, label }) => <li key={href}><Link href={href} className="inline-block py-1 underline-offset-4 hover:underline">{label}</Link></li>)}
            </ul>
          </nav>
          <div>
            <h2 className="mb-2 text-sm font-semibold text-[#f6d681]">Contact the team</h2>
            <address className="grid justify-items-start text-[.95rem] leading-relaxed not-italic">
              <a className="py-1 underline-offset-4 hover:underline" href="tel:+918356088018">+91 83560 88018</a>
              <a className="break-all py-1 underline-offset-4 hover:underline" href="mailto:contact@gtadventures.com">contact@gtadventures.com</a>
            </address>
          </div>
          <div>
            <h2 className="mb-2 text-sm font-semibold text-[#f6d681]">On Instagram</h2>
            <div className="grid justify-items-start text-[.95rem] leading-relaxed">
              <a className="py-1 underline-offset-4 hover:underline" href="https://www.instagram.com/ghatitrekkers_adventure/">@ghatitrekkers_adventure</a>
              <a className="py-1 underline-offset-4 hover:underline" href="https://www.instagram.com/g_t_adventure/">@g_t_adventure</a>
            </div>
          </div>
        </div>
        <p className="border-t border-[#3e584b] py-5 text-sm text-[#c9d6ca]">© {new Date().getFullYear()} GT Adventures. All rights reserved.</p>
      </div>
    </footer>
  );
}
