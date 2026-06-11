import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";

export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-8 px-6 py-24 text-center">
      <div className="flex flex-col items-center gap-3">
        <span className="rounded-full border px-3 py-1 text-xs font-medium text-muted-foreground">
          Project scaffold ready
        </span>
        <h1 className="max-w-xl text-4xl font-semibold tracking-tight sm:text-5xl">
          Collab Docs
        </h1>
        <p className="max-w-md text-base text-muted-foreground">
          A lightweight collaborative document editor scaffold. The dashboard and
          editor will be wired up in the upcoming feature steps.
        </p>
      </div>
      <div className="flex gap-3">
        <Link href="/dashboard" className={buttonVariants({ size: "lg" })}>
          Go to dashboard
        </Link>
        <a
          href="https://nextjs.org/docs"
          target="_blank"
          rel="noreferrer"
          className={buttonVariants({ variant: "outline", size: "lg" })}
        >
          Next.js docs
        </a>
      </div>
    </main>
  );
}
