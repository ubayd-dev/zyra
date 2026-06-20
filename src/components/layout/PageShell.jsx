import Navbar from './Navbar';
import Footer from './Footer';

function PageShell({ children }) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#030303] text-white">
      <div className="fixed inset-0 -z-20 bg-[radial-gradient(circle_at_70%_10%,rgba(206,232,218,0.18),transparent_24%),radial-gradient(circle_at_8%_70%,rgba(179,208,216,0.14),transparent_28%),linear-gradient(180deg,#020202,#050505_45%,#000)]" />

      <div className="hero-radial-mask fixed inset-0 -z-10 bg-[linear-gradient(to_right,rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[size:64px_64px] opacity-[0.18]" />

      <Navbar />

      <main>{children}</main>

      <Footer />
    </div>
  );
}

export default PageShell;