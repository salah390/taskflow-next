import Link from "next/link";

export default function DashboardPage() {
  return (
    <div className="mx-auto w-full max-w-4xl px-6 py-16">
      <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
      <p className="mt-3 text-zinc-600 dark:text-zinc-400">
        Les projets seront chargés après.
      </p>

      <div className="mt-8">
        <Link className="underline underline-offset-4" href="/projects/1">
          Ouvrir un projet exemple
        </Link>
      </div>
    </div>
  );
}

