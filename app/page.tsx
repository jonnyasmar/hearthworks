export default function Home() {
  return (
    <main className="flex-1 flex flex-col items-center justify-center px-6 relative">
      <div className="max-w-xl text-center space-y-6">
        <h1 className="text-5xl sm:text-6xl font-semibold tracking-tight">
          Hearthworks
        </h1>
        <p className="text-lg sm:text-xl text-neutral-400">
          We build apps and software.
        </p>
        <p className="text-sm text-neutral-500">
          Something new is on the way.
        </p>
      </div>
      <footer className="absolute bottom-6 inset-x-0 text-center text-xs text-neutral-600">
        © {new Date().getFullYear()} Hearthworks, LLC
      </footer>
    </main>
  );
}
