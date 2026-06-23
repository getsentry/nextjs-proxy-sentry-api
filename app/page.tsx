import Link from "next/link";

const links = [
  { href: "/about", label: "About", type: "static" },
  { href: "/dashboard", label: "Dashboard", type: "dynamic" },
  { href: "/products", label: "Products", type: "dynamic" },
];

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-8 p-16">
      <div className="flex flex-col items-center gap-2 text-center">
        <h1 className="text-3xl font-semibold tracking-tight">
          Next.js proxy + Sentry metrics
        </h1>
        <p className="max-w-md text-zinc-600 dark:text-zinc-400">
          Each navigation passes through <code>proxy.ts</code>, which emits a{" "}
          <code>page.view</code> metric to Sentry. Click around to generate traffic.
        </p>
      </div>
      <nav className="flex flex-wrap items-center justify-center gap-4">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="rounded-full border border-black/[.08] px-5 py-2 transition-colors hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a]"
          >
            {link.label}
            <span className="ml-2 text-xs text-zinc-500">{link.type}</span>
          </Link>
        ))}
      </nav>
    </main>
  );
}
