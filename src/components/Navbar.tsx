import { useEffect, useRef, useState, type MouseEvent as ReactMouseEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { profile } from '../data/profile';
import { useLenis } from '../hooks/useLenis';

const NAV_OFFSET = -80;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);
  const { scrollTo, stop, start } = useLenis();
  const navigate = useNavigate();
  const location = useLocation();

  // Global scroll progress line + background on scroll.
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const p = max > 0 ? window.scrollY / max : 0;
        if (progressRef.current) progressRef.current.style.transform = `scaleX(${p})`;
        setScrolled(window.scrollY > 24);
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Active section tracking (only for sections that exist yet).
  useEffect(() => {
    const els = profile.nav
      .map((n) => document.getElementById(n.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!els.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) setActive(visible[visible.length - 1].target.id);
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [location.pathname]);

  // Lock scroll + Escape-to-close while the mobile menu is open.
  useEffect(() => {
    if (open) stop();
    else start();
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, stop, start]);

  const go = (e: ReactMouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => scrollTo(`#${id}`, { offset: NAV_OFFSET }), 140);
    } else {
      scrollTo(`#${id}`, { offset: NAV_OFFSET });
    }
  };

  const goHome = (e: ReactMouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setOpen(false);
    if (location.pathname !== '/') navigate('/');
    else scrollTo(0);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-[70]">
      <div className="absolute inset-x-0 top-0 h-[2px] bg-white/5" aria-hidden="true">
        <div
          ref={progressRef}
          className="h-full origin-left scale-x-0 bg-gradient-to-r from-violet to-lavender"
        />
      </div>

      <div className="mx-auto mt-3 w-full max-w-5xl px-4 md:mt-4 md:px-6">
        <nav
          aria-label="Primary"
          className={`flex items-center justify-between rounded-full border px-5 py-3 transition-all duration-500 ${
            scrolled ? 'border-line bg-[#0c0b14]/80 shadow-[0_8px_40px_rgba(0,0,0,0.35)] backdrop-blur-md' : 'border-white/5 bg-transparent'
          }`}
        >
          <Link
            to="/"
            onClick={goHome}
            aria-label="DANIII — back to top"
            className="font-display text-lg font-bold tracking-[0.08em] text-fog transition-colors hover:text-lavender"
          >
            {profile.wordmark}
            <span className="text-lavender">.</span>
          </Link>

          <ul className="hidden items-center gap-7 md:flex">
            {profile.nav.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => go(e, item.id)}
                  aria-current={active === item.id ? 'true' : undefined}
                  className={`nav-link text-[0.7rem] uppercase tracking-[0.24em] transition-colors duration-300 ${
                    active === item.id ? 'is-active text-lavender' : 'text-mist hover:text-fog'
                  }`}
                >
                  {item.label}
                  <span className="nav-ind" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-fog transition-colors hover:border-violet/60 hover:text-lavender md:hidden"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[90] flex flex-col bg-[#06050b]/97 backdrop-blur-xl md:hidden"
          >
            <div className="flex items-center justify-between px-5 py-5">
              <span className="font-display text-lg font-bold tracking-[0.08em] text-fog">
                {profile.wordmark}
                <span className="text-lavender">.</span>
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-fog transition-colors hover:border-violet/60 hover:text-lavender"
              >
                <X size={18} />
              </button>
            </div>

            <nav aria-label="Mobile" className="flex flex-1 flex-col justify-center px-8">
              {profile.nav.map((item, i) => (
                <motion.a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => go(e, item.id)}
                  initial={{ y: 44, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 18, opacity: 0 }}
                  transition={{ delay: 0.05 * i, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="group flex items-baseline gap-4 border-b border-white/5 py-4"
                >
                  <span className="font-display text-xs text-violet">0{i + 1}</span>
                  <span className="font-display text-4xl font-semibold text-fog transition-colors group-hover:text-lavender">
                    {item.label}
                  </span>
                  <ArrowUpRight
                    size={18}
                    className="ml-auto self-center text-mist opacity-0 transition-all duration-300 group-hover:opacity-100"
                  />
                </motion.a>
              ))}
            </nav>

            <div className="px-8 pb-10 pt-6">
              <p className="text-[0.62rem] uppercase tracking-[0.42em] text-mist">{profile.tagline}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}