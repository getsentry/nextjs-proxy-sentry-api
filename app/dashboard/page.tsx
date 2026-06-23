export default function Dashboard() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 p-16">
      <h1 className="text-3xl font-semibold tracking-tight">Dashboard</h1>
      <p className="text-zinc-600 dark:text-zinc-400">
        A dynamic route. The proxy classifies this as <code>route_type=dynamic</code>.
      </p>
    </main>
  );
}
