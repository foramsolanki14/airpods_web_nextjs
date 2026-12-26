import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-6xl flex-col items-start px-6 py-24">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
        404 Error
      </p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-[#1d1d1f] sm:text-4xl">
        Page not found
      </h1>
      <p className="mt-3 max-w-md text-base leading-7 text-zinc-600">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex h-11 items-center justify-center rounded-full bg-[#1d1d1f] px-6 text-sm font-medium text-white transition-colors hover:bg-zinc-800"
      >
        Back to Home
      </Link>
    </section>
  );
}
