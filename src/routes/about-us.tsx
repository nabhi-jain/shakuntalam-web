import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, LineChart } from "lucide-react";
import logo from "@/assets/shakuntalam-logo-transparent.png";

export const Route = createFileRoute("/about-us")({
  head: () => ({
    meta: [
      { title: "About Us | Shakuntlam Securities" },
      {
        name: "description",
        content:
          "Learn more about Shakuntlam Securities and our commitment to providing innovative financial solutions.",
      },
    ],
  }),
  component: AboutUsPage,
});

function AboutUsPage() {

  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border bg-background/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-5 lg:px-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to home
          </Link>
          <img
            src={logo}
            alt="Shakuntlam Securities Private Limited"
            className="h-auto w-44 sm:w-52"
          />
        </div>
      </header>

      <article className="mx-auto max-w-5xl px-5 py-12 lg:px-8 lg:py-16">
        <h1 className="font-display text-4xl leading-tight sm:text-5xl lg:text-6xl">
          About Us
        </h1>

        <div className="mt-12 space-y-10 text-base leading-8 text-foreground/85">
          <section>
            <p>
              Shakuntlam Securities Private Limited is committed to providing
              accessible, transparent, and customer-focused financial services.
              We aim to make financial solutions easier to understand and access
              through a responsible and technology-driven approach. Our focus is
              on building trust, maintaining transparency, and ensuring a smooth
              customer experience while adhering to applicable regulatory
              requirements. We strive to create long-term relationships by
              understanding customer needs and delivering reliable services with
              integrity and accountability.
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}
