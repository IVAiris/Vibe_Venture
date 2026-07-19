import Link from "next/link";
import Container from "./Container";

const navLinks = [
  { href: "/#o-nas", label: "О нас" },
  { href: "/#plusy", label: "Плюсы" },
  { href: "/#voprosy", label: "Вопросы" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200 bg-white/90 backdrop-blur">
      <Container className="flex items-center justify-between gap-4 py-4">
        <Link
          href="/"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-zinc-300 text-xs font-semibold text-zinc-900"
        >
          VV
        </Link>

        <nav className="hidden items-center gap-2 sm:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-2 text-sm text-zinc-700 hover:bg-zinc-100"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/#forma"
          className="shrink-0 rounded-full bg-amber-400 px-4 py-2 text-sm font-medium text-zinc-900 hover:bg-amber-300"
        >
          Оставить заявку
        </Link>
      </Container>
    </header>
  );
}
