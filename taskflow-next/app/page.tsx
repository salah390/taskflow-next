import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-6 py-16">
      <div className="w-full max-w-2xl rounded-2xl border border-black/10 bg-white p-10 shadow-sm dark:border-white/10 dark:bg-black">
        <h1 className="text-3xl font-semibold tracking-tight">
          Bienvenue sur TaskFlow
        </h1>
        <p className="mt-3 text-base text-zinc-600 dark:text-zinc-400">
          Gestion de projets collaboratifs.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            className="inline-flex h-11 items-center justify-center rounded-full bg-foreground px-6 text-sm font-medium text-background hover:opacity-90"
            href="/login"
          >
            Se connecter
          </Link>
          <Link
            className="inline-flex h-11 items-center justify-center rounded-full border border-black/10 px-6 text-sm font-medium hover:bg-black/[.04] dark:border-white/15 dark:hover:bg-white/10"
            href="/dashboard"
          >
            Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}