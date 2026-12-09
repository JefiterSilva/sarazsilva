'use client';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Menu, X } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { useReducedMotionSafe } from './fx/use-reduced-motion';

const links = [
  { href: '/#combo-projecao', label: 'Cursos' },
  { href: '/kit-midia-igreja', label: 'Kit Mídia Igreja' },
  { href: '/#materiais', label: 'Materiais' },
];

const comparisons = [
  { href: '/holyrics-vs-easyworship', label: 'Holyrics vs EasyWorship' },
  { href: '/holyrics-vs-propresenter', label: 'Holyrics vs ProPresenter' },
];

type SiteNavProps = {
  /** Substitui o botao padrao (usado na pagina do Kit Mídia, com rastreio de afiliado) */
  cta?: ReactNode;
};

/**
 * Ilha de navegacao flutuante. O fundo ganha corpo conforme a pagina rola
 * (estado visual ligado ao scroll, sem useState). No celular o menu
 * escala a partir do botao; a partir de md os tres links voltam para a pilula.
 */
const linkClass =
  'inline-flex min-h-11 items-center rounded-full px-4 text-sm font-medium transition-[color,background-color,transform] duration-[160ms] ease-out focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none active:scale-[0.97] hover-fine:bg-iron hover-fine:text-paper';

const SiteNav = ({ cta }: SiteNavProps) => {
  const { scrollY } = useScroll();
  const veil = useTransform(scrollY, [0, 96], [0.55, 0.92]);
  const pathname = usePathname();
  const reduce = useReducedMotionSafe();
  const menuId = useId();
  const navRef = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    const onPointer = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [open]);

  return (
    <header className="sticky top-[max(0.25rem,env(safe-area-inset-top))] z-40 px-3 pt-3 sm:px-6 [@media(max-height:480px)]:static">
      <motion.nav
        ref={navRef}
        aria-label="Principal"
        className="relative mx-auto flex h-14 w-full max-w-5xl items-center justify-between gap-2 rounded-full border border-seam pr-1.5 pl-3 backdrop-blur-md sm:gap-4 sm:pr-2 sm:pl-5 2xl:max-w-6xl"
      >
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full bg-coal"
          style={{ opacity: veil }}
        />
        <Link
          href="/"
          className="-mx-1 inline-flex min-h-11 items-center px-1 text-sm font-semibold tracking-tight whitespace-nowrap text-paper sm:-mx-2 sm:px-2"
        >
          Sara Silva
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={pathname === link.href ? 'page' : undefined}
                className={cn(
                  linkClass,
                  pathname === link.href ? 'text-paper' : 'text-mist'
                )}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1">
          <button
            type="button"
            className="flex size-11 items-center justify-center rounded-full text-paper transition-[background-color,transform] duration-[160ms] ease-out hover-fine:bg-iron focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none active:scale-[0.97] aria-expanded:bg-iron md:hidden"
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? (
              <X className="size-5" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Menu className="size-5" strokeWidth={1.75} aria-hidden="true" />
            )}
            <span className="sr-only">Menu</span>
          </button>
          <div
            id={menuId}
            inert={!open}
            aria-hidden={!open}
            className={cn(
              'absolute inset-x-0 top-[calc(100%+0.5rem)] origin-top-right rounded-card border border-seam bg-coal p-2 transition-[opacity,transform] duration-200 ease-out md:hidden',
              open ? 'opacity-100' : 'pointer-events-none opacity-0',
              reduce || open ? 'scale-100' : 'scale-[0.96]'
            )}
          >
            <ul className="flex flex-col">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={pathname === link.href ? 'page' : undefined}
                    className={cn(
                      linkClass,
                      'flex',
                      pathname === link.href ? 'bg-iron text-paper' : 'text-paper'
                    )}
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="mt-1 flex flex-col border-t border-seam pt-1">
              {comparisons.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={pathname === link.href ? 'page' : undefined}
                    className={cn(
                      linkClass,
                      'flex',
                      pathname === link.href
                        ? 'bg-iron text-paper'
                        : 'text-mist'
                    )}
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {cta ?? (
            <Button asChild className="px-3 sm:px-6">
              <Link href="/#combo-projecao">Quero ser aluno</Link>
            </Button>
          )}
        </div>
      </motion.nav>
    </header>
  );
};

export default SiteNav;
