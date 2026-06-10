import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found | Rajesh Kumar Shah",
};

export default function NotFound() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-4 py-24 text-center">
      <h1 className="text-6xl font-heading font-bold text-primary">404</h1>
      <p className="mt-4 text-xl text-secondary">Page not found</p>
      <a
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-base font-medium text-white transition-colors hover:bg-blue-600"
      >
        Go Home
      </a>
    </div>
  );
}
