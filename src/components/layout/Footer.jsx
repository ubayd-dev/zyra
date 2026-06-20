import { navLinks } from '../../data/navData';
import { routes } from '../../utils/routes';

function Footer() {
  return (
    <footer className="border-t border-white/10 px-6 py-10 sm:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm font-semibold text-white">Systems Agency</p>
          <p className="mt-2 max-w-md text-sm leading-6 text-zinc-500">
            We build the systems, automations, and AI tools your business actually needs.
          </p>
        </div>

        <div className="flex flex-wrap gap-5 text-sm text-zinc-500">
          {navLinks.map((link) => (
            <a key={link.label} href={link.href} className="transition hover:text-white">
              {link.label}
            </a>
          ))}

          <a href={routes.team} className="transition hover:text-white">
            Teams
          </a>

          <a href={routes.contact} className="transition hover:text-white">
            Get in touch
          </a>
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-7xl text-xs text-zinc-600">
        © 2026 Systems Agency. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;