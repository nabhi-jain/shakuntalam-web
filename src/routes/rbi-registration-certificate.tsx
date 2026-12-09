import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import logo from "@/assets/shakuntalam-logo-transparent.png";

export const Route = createFileRoute("/rbi-registration-certificate")({
  head: () => ({
    meta: [
      {
        title:
          "RBI Registration – Certificate of Registration | Shakuntlam Securities",
      },
      {
        name: "description",
        content:
          "RBI registration and Certificate of Registration information for Shakuntlam Securities Private Limited.",
      },
    ],
  }),
  component: RbiRegistrationCertificatePage,
});

function RbiRegistrationCertificatePage() {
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
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          <ShieldCheck className="size-3.5 text-primary" aria-hidden="true" />
          Regulatory Information
        </div>
        <h1 className="font-display text-4xl leading-tight sm:text-5xl lg:text-6xl">
          RBI Registration – Certificate of Registration
        </h1>

        <div className="mt-12 space-y-10 text-base leading-8 text-foreground/85">
          <section>
            <p>
              Shakuntlam Securities Private Limited is committed to maintaining
              transparency and complying with applicable regulatory requirements.
            </p>
            <p className="mt-4">
              Where applicable, the Company's registration details and
              Certificate of Registration (CoR) issued by the Reserve Bank of
              India (RBI) shall be made available on this page for public reference.
            </p>
          </section>

          <section>
            <h2 className="mb-4 font-display text-2xl text-foreground sm:text-3xl">
              Regulatory Details
            </h2>
            <ul className="list-disc space-y-2 pl-6 marker:text-primary">
              <li>Company Name: Shakuntlam Securities Private Limited</li>
              <li>
                Corporate Identification Number (CIN): U74899DL1995PTC071722
              </li>
              <li>Category of NBFC: [To be updated, if applicable]</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-4 font-display text-2xl text-foreground sm:text-3xl">
              Certificate of Registration
            </h2>
            <a
              href="https://shakuntalam-prod.s3.ap-south-1.amazonaws.com/website/documents/shakuntlam+-rbi+(1).pdf"
              target="_blank"
              rel="noreferrer"
              className="block rounded-lg border border-dashed border-border bg-card p-6 text-primary hover:border-primary hover:underline"
            >
              View the RBI-issued Certificate of Registration
            </a>
          </section>

          <section>
            <p>
              For further information regarding NBFC registration and regulatory
              guidelines, customers may visit the official{" "}
              <a
                className="font-medium text-primary hover:underline"
                href="https://www.rbi.org.in/"
                target="_blank"
                rel="noreferrer"
              >
                Reserve Bank of India website
              </a>
              .
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}
