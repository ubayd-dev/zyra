import { useState } from 'react';
import { navLinks } from '../../data/navData';
import { routes } from '../../utils/routes';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="relative z-40 flex items-center justify-between px-5 py-5 sm:px-8 lg:px-10">
      <a href={routes.home} onClick={closeMenu} className="flex items-center gap-3 text-left">
        <div className="relative h-9 w-9 rounded-full bg-white">
          <div className="absolute right-1 top-1 h-6 w-6 rounded-full border-4 border-black bg-zinc-200" />
        </div>

        <span className="hidden text-lg font-semibold tracking-tight sm:inline">
          Zyra
        </span>
      </a>

      <nav className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.06] p-1 text-sm text-zinc-300 shadow-2xl backdrop-blur-xl lg:flex">
        {navLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="rounded-full px-4 py-2 transition hover:bg-white/10 hover:text-white"
          >
            {link.label}
          </a>
        ))}
      </nav>

      <div className="hidden items-center gap-3 md:flex">
        <a
          href={routes.contact}
          className="rounded-full border border-white/10 bg-white/[0.06] px-5 py-2.5 text-sm text-white backdrop-blur-xl transition hover:bg-white/10"
        >
          Get in touch
        </a>

        <a
          href={routes.team}
          className="rounded-full bg-white px-5 py-2.5 text-sm font-medium text-black transition hover:bg-zinc-200"
        >
          Teams
        </a>
      </div>

      <button
        className="rounded-full border border-white/10 bg-white/[0.06] p-3 lg:hidden"
        onClick={() => setMenuOpen((current) => !current)}
        aria-label="Toggle menu"
      >
        <span className="block h-0.5 w-5 bg-white" />
        <span className="mt-1.5 block h-0.5 w-5 bg-white" />
      </button>

      {menuOpen && (
        <nav className="absolute left-5 right-5 top-20 z-50 rounded-3xl border border-white/10 bg-zinc-950/95 p-4 text-zinc-300 shadow-2xl backdrop-blur-xl lg:hidden">
          <div className="grid gap-2">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={closeMenu}
                className="rounded-2xl px-4 py-3 text-left transition hover:bg-white/10 hover:text-white"
              >
                {link.label}
              </a>
            ))}

            <a
              href={routes.contact}
              onClick={closeMenu}
              className="rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3 text-center text-white"
            >
              Get in touch
            </a>

            <a
              href={routes.team}
              onClick={closeMenu}
              className="rounded-2xl bg-white px-4 py-3 text-center font-medium text-black"
            >
              Teams
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}

export default Navbar;