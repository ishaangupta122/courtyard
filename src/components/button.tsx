import Link from "next/link";
import { external } from "./social-links";

const styles = {
  white: "bg-white text-ink hover:bg-ink hover:text-lime",
  line: "border border-ink text-ink hover:bg-ink hover:text-lime",
};

export function ButtonLink({ href, tone = "line", children }: { href: string; tone?: keyof typeof styles; children: React.ReactNode }) {
  return (
    <Link href={href} {...(href.startsWith("http") ? external : {})} className={`inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-full px-5 sm:px-7 text-base font-medium transition-colors ${styles[tone]}`}>
      {children}
    </Link>
  );
}
