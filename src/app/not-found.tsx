import { ButtonLink } from "@/components/button";

export default function NotFound() {
  return (
    <section className="wrap py-32">
      <h1 className="font-display text-5xl">Page not found</h1>
      <p className="mt-4 text-lg">The link may be old or mistyped.</p>
      <div className="mt-8"><ButtonLink href="/">Back to home</ButtonLink></div>
    </section>
  );
}
