"use client";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex items-center justify-center bg-neutral-950 text-neutral-100">
        <div className="text-center space-y-4 px-6">
          <h2 className="text-2xl font-semibold">Something went wrong</h2>
          <button
            onClick={() => reset()}
            className="text-sm underline text-neutral-400 hover:text-neutral-200"
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
