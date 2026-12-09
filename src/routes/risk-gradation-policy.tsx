import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, LineChart } from "lucide-react";
import logo from "@/assets/shakuntalam-logo-transparent.png";

export const Route = createFileRoute("/risk-gradation-policy")({
  head: () => ({
    meta: [
      { title: "Risk Gradation Policy | Shakuntlam Securities" },
      {
        name: "description",
        content:
          "How Shakuntlam Securities assesses borrower risk and applies risk-based pricing.",
      },
    ],
  }),
  component: RiskGradationPolicyPage,
});

function RiskGradationPolicyPage() {
  const factors = [
    {
      title: "1. Profile, Financial Stability, and Market Reputation",
      items: [
        "The borrower's personal and professional background.",
        "Financial position, including income, assets, and liabilities.",
        "Reputation in the market and past financial conduct.",
      ],
    },
    {
      title: "2. Credit History and Relationship Duration",
      items: [
        "Historical credit behaviour as reflected in credit bureau reports.",
        "Length and quality of the borrower's relationship with the Company, wherever applicable.",
      ],
    },
    {
      title: "3. Group Strength and Future Potential",
      items: [
        "Financial and operational strength of the borrower's group or associated entities, wherever applicable.",
        "Overall customer relationship and potential for future business opportunities.",
      ],
    },
    {
      title: "4. Repayment Capacity",
      intro: "The borrower's repayment ability may be assessed based on:",
      items: ["Cash flows.", "Other financial commitments.", "Expected earnings."],
    },
    {
      title: "5. Segment-Specific Risk",
      paragraphs: [
        "The interest rate, default risks, and other risks associated with the borrower's customer segment or industry.",
      ],
    },
    {
      title: "6. Security for the Loan",
      paragraphs: [
        "The quality, value, and type of assets provided as collateral or security for the loan, wherever applicable.",
      ],
    },
    {
      title: "7. Loan-to-Value Ratio (LTV)",
      paragraphs: [
        "The proportion of the loan amount to the market value of the secured asset, wherever applicable.",
      ],
    },
    {
      title: "8. Mode of Payment",
      paragraphs: [
        "The borrower's preferred mode of payment, such as automated transfers, cash, or cheques, and the reliability of the selected payment method.",
      ],
    },
    {
      title: "9. Loan Tenure",
      paragraphs: [
        "The duration of the loan and its impact on the borrower's repayment capacity and overall risk exposure.",
      ],
    },
    {
      title: "10. Geography (Location)",
      paragraphs: [
        "The borrower's geographic location and associated risks, including economic conditions and other location-specific factors.",
      ],
    },
    {
      title: "11. End Use",
      paragraphs: [
        "Verification of the intended use of the loan amount to ensure compliance with applicable regulations and the Company's risk management principles.",
      ],
    },
    {
      title: "12. Regulatory Guidelines",
      paragraphs: [
        "Compliance with applicable guidelines and directions issued by the Reserve Bank of India (RBI) and other relevant regulatory authorities.",
      ],
    },
    {
      title: "13. Legal and Case-Specific Factors",
      items: [
        "Adherence to applicable laws and regulations.",
        "Unique circumstances or case-specific factors that may influence the borrower's risk profile.",
      ],
    },
  ];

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
          <LineChart className="size-3.5 text-primary" aria-hidden="true" />
          NBFC Lending Policy
        </div>
        <h1 className="font-display text-4xl leading-tight sm:text-5xl lg:text-6xl">
          Risk Gradation Policy
        </h1>

        <div className="mt-12 space-y-10 text-base leading-8 text-foreground/85">
          <section>
            <p>
              This policy outlines the risk gradation framework followed by
              Shakuntlam Securities Private Limited (“Company”) to evaluate and
              manage the risks associated with lending to borrowers. The
              objective is to ensure a systematic and transparent approach to
              credit risk assessment while adhering to applicable regulatory
              and legal requirements.
            </p>
            <p className="mt-4">
              This policy applies to loan facilities offered by the Company to
              individuals, businesses, and other eligible entities, as
              applicable.
            </p>
            <p className="mt-4">The risk gradation process helps determine:</p>
            <ol className="mt-3 list-decimal space-y-2 pl-6 marker:font-semibold marker:text-primary">
              <li>The creditworthiness of borrowers.</li>
              <li>Appropriate loan terms, including interest rates and repayment schedules.</li>
              <li>Measures to mitigate potential risks.</li>
            </ol>
          </section>

          <section>
            <h2 className="mb-4 font-display text-2xl text-foreground sm:text-3xl">
              I. Factors Considered for Risk Gradation
            </h2>
            <p>
              The Company may assess the following factors when determining the
              risk category of borrowers:
            </p>
            <div className="mt-6 space-y-6">
              {factors.map((factor) => (
                <div key={factor.title}>
                  <h3 className="font-display text-xl text-foreground sm:text-2xl">
                    {factor.title}
                  </h3>
                  {"intro" in factor && (
                    <p className="mt-2">{factor.intro}</p>
                  )}
                  {"paragraphs" in factor &&
                    factor.paragraphs?.map((paragraph) => (
                      <p className="mt-2" key={paragraph}>
                        {paragraph}
                      </p>
                    ))}
                  {"items" in factor && (
                    <ol className="mt-3 list-decimal space-y-2 pl-6 marker:text-primary">
                      {factor.items?.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ol>
                  )}
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="mb-4 font-display text-2xl text-foreground sm:text-3xl">
              II. Risk Grading Framework
            </h2>
            <p>
              Based on the factors mentioned above, borrowers may be classified
              into the following risk categories:
            </p>
            <ol className="mt-4 list-decimal space-y-4 pl-6 marker:font-semibold marker:text-primary">
              <li>
                <strong>Low Risk</strong>
                <p className="mt-1">
                  Borrowers with a strong credit history, stable financial position,
                  and reliable repayment capacity.
                </p>
              </li>
              <li>
                <strong>Moderate Risk</strong>
                <p className="mt-1">
                  Borrowers with an average credit history or those operating in
                  customer segments or industries with moderate risk levels.
                </p>
              </li>
              <li>
                <strong>High Risk</strong>
                <p className="mt-1">
                  Borrowers with limited credit history, weak financial stability,
                  or exposure to high-risk industries or geographies.
                </p>
              </li>
            </ol>
          </section>

          <section>
            <h2 className="mb-4 font-display text-2xl text-foreground sm:text-3xl">
              III. Mitigation Measures
            </h2>
            <p>
              To minimize potential risks, the Company may take the following
              measures, as applicable:
            </p>
            <ol className="mt-4 list-decimal space-y-2 pl-6 marker:font-semibold marker:text-primary">
              <li>Adjust loan terms, including interest rates, loan tenure, or repayment schedules.</li>
              <li>Request additional collateral or guarantees, wherever applicable.</li>
              <li>Monitor high-risk borrowers more frequently.</li>
              <li>Provide financial guidance or counselling to borrowers, where considered necessary.</li>
            </ol>
          </section>

          <section>
            <h2 className="mb-4 font-display text-2xl text-foreground sm:text-3xl">
              IV. Compliance and Review
            </h2>
            <ol className="list-decimal space-y-3 pl-6 marker:font-semibold marker:text-primary">
              <li>
                The risk gradation process shall be carried out in accordance
                with applicable RBI guidelines and other relevant laws and regulations.
              </li>
              <li>
                This policy shall be reviewed at least annually or as and when
                required to address changes in the regulatory framework, business
                practices, or market conditions.
              </li>
            </ol>
          </section>

          <section>
            <h2 className="mb-4 font-display text-2xl text-foreground sm:text-3xl">
              V. RBI Sachet Portal and Complaint Management System (CMS)
            </h2>
            <p>
              The Company shall provide easy access to the following Reserve
              Bank of India (RBI) portals on its official website to enable
              customers to access relevant information and grievance redressal
              mechanisms:
            </p>
            <ol className="mt-4 list-decimal space-y-3 pl-6 marker:font-semibold marker:text-primary">
              <li>
                <strong>RBI Sachet Portal:</strong> Customers may visit the{" "}
                <a
                  className="font-medium text-primary hover:underline"
                  href="https://sachet.rbi.org.in/"
                  target="_blank"
                  rel="noreferrer"
                >
                  RBI Sachet Portal
                </a>{" "}
                to submit complaints relating to financial frauds and activities
                falling within the portal's scope.
              </li>
              <li>
                <strong>RBI Complaint Management System (CMS):</strong> Customers
                may visit the{" "}
                <a
                  className="font-medium text-primary hover:underline"
                  href="https://cms.rbi.org.in/"
                  target="_blank"
                  rel="noreferrer"
                >
                  RBI CMS Portal
                </a>{" "}
                to lodge complaints against RBI-regulated entities, subject to
                the applicable eligibility criteria and grievance redressal
                framework.
              </li>
            </ol>
            <p className="mt-4">
              The above links shall be made available prominently on the
              Company's website for customer awareness and ease of access.
            </p>
          </section>

          <section>
            <h2 className="mb-4 font-display text-2xl text-foreground sm:text-3xl">
              VI. Disclaimer
            </h2>
            <p>
              The risk gradation of borrowers is a dynamic process and may change
              based on changes in the borrower's financial position, repayment
              behaviour, market conditions, or other relevant factors.
            </p>
            <p className="mt-4">
              The Company reserves the right to reassess and revise the risk
              category assigned to a borrower whenever considered necessary,
              based on the information available and applicable regulatory
              requirements.
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}
