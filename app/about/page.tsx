export default function About() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 p-16">
      <h1 className="text-3xl font-semibold tracking-tight">About</h1>
      <p className="text-zinc-600 dark:text-zinc-400">
        A static route. The proxy classifies this as <code>route_type=static</code>.
      </p>
    </main>
  );
}
