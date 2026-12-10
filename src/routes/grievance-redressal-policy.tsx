import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, MessageSquareWarning } from "lucide-react";
import logo from "@/assets/shakuntalam-logo-transparent.png";

export const Route = createFileRoute("/grievance-redressal-policy")({
  head: () => ({
    meta: [
      {
        title: "Grievance Redressal Policy | Shakuntlam Securities",
      },
      {
        name: "description",
        content:
          "Customer complaint, grievance redressal and escalation process for Shakuntlam Securities Private Limited.",
      },
    ],
  }),
  component: GrievanceRedressalPolicyPage,
});

function GrievanceRedressalPolicyPage() {
  const sections: Array<{
    title: string;
    intro?: string;
    paragraphs?: string[];
    items?: string[];
    numbered?: string[][];
    trailing?: string;
  }> = [
    {
      title: "1. Objectives",
      intro: "The objectives of this Policy are to:",
      items: [
        "Provide customers with a simple and accessible mechanism to raise complaints.",
        "Ensure that customer complaints are acknowledged and resolved within a reasonable timeframe.",
        "Ensure fair and consistent treatment of all customers.",
        "Establish clear responsibilities for handling and escalating complaints.",
        "Identify recurring issues and take corrective measures to improve service quality.",
        "Ensure compliance with applicable RBI guidelines and other regulatory requirements.",
      ],
    },
    {
      title: "2. Scope of the Policy",
      paragraphs: [
        "This Policy applies to all customers and applicants who interact with the Company in relation to its financial products and services.",
        "It covers complaints relating to, but not limited to:",
      ],
      items: [
        "Loan applications, processing and disbursement.",
        "Loan terms, charges, interest and repayment-related matters.",
        "Loan account statements, outstanding balances and repayment records.",
        "Payment collection, repayment allocation and refund-related issues.",
        "Customer communication and service-related concerns.",
        "Incorrect information or discrepancies in customer accounts.",
        "Conduct of employees, representatives or outsourced service providers.",
        "Any other deficiency in services provided by the Company.",
      ],
      trailing:
        "The Company shall remain responsible for addressing customer complaints even where any part of its operations or services is handled through an outsourced service provider.",
    },
    {
      title: "3. Grievance Redressal Officer",
      paragraphs: [
        "The Company has designated a Grievance Redressal Officer (GRO) to receive, review and resolve customer complaints.",
        "Name: Nisha",
        "Designation: Grievance Redressal Officer",
        "Contact Number: 7290830691",
        "Email Address: support@shakuntlamsecurities.in",
        "Customers may contact the Grievance Redressal Officer through the above channels for any complaints or concerns relating to the Company's products and services.",
      ],
      items: [
        "Receiving and registering customer complaints.",
        "Reviewing the nature and details of each complaint.",
        "Coordinating with the relevant internal departments or service providers.",
        "Ensuring that complaints are investigated and resolved appropriately.",
        "Communicating the resolution or status of complaints to customers.",
        "Maintaining records of complaints and their resolution.",
        "Identifying recurring complaints and recommending corrective actions.",
      ],
    },
    {
      title: "4. Procedure for Submitting a Complaint",
      paragraphs: [
        "Customers may submit their complaints through any of the following channels:",
        "A. Email: support@shakuntlamsecurities.in",
        "B. Telephone: 7290830691",
        "C. Written Communication:",
        "Shakuntlam Securities Private Limited, 1st Floor, 130, D-Mall, Netaji Subhash Place Road, Netaji Subhash Place, New Delhi, North West Delhi, Delhi – 110034.",
        "D. Website:",
        "Customers may submit complaints through the contact or grievance section available at https://www.shakuntlamsecurities.in/.",
        "Customers are encouraged to provide the following information:",
      ],
      items: [
        "Full name of the customer.",
        "Registered mobile number and email address.",
        "Loan account number or application reference number, wherever applicable.",
        "Details of the issue or complaint.",
        "Relevant supporting documents, screenshots or transaction references, if available.",
      ],
      trailing:
        "The Company may request additional information or documents where required to investigate the complaint.",
    },
    {
      title: "5. Complaint Handling and Resolution Process",
      numbered: [
        [
          "Step 1: Receipt and Registration",
          "Every complaint received through the available communication channels shall be recorded in the Company's grievance register or complaint management system.",
        ],
        [
          "Step 2: Acknowledgement",
          "The Company shall acknowledge receipt of the complaint and provide a complaint reference number, wherever applicable, to help the customer track its status.",
        ],
        [
          "Step 3: Review and Investigation",
          "The Grievance Redressal Officer shall review the complaint and coordinate with the relevant department, employee or service provider to investigate the matter. The Company may seek additional information or documents from the customer wherever necessary.",
        ],
        [
          "Step 4: Resolution",
          "Based on the investigation, the Company shall take appropriate corrective action and communicate the outcome to the customer. Where the complaint cannot be resolved immediately, the customer shall be informed about the status and the expected time required for resolution.",
        ],
        [
          "Step 5: Closure",
          "Once the complaint has been addressed, the Company shall communicate the resolution to the customer and update its complaint records accordingly.",
        ],
      ],
    },
    {
      title: "6. Timeframe for Resolution",
      paragraphs: [
        "The Company shall endeavour to resolve customer complaints as promptly as possible.",
        "Acknowledgement of complaint: Within 5 working days",
        "Initial review and assignment: Within 5 working days",
        "Resolution of complaint: Within 30 days of receipt",
        "Communication of resolution: Upon resolution",
      ],
      trailing:
        "If a complaint requires additional investigation or coordination with external service providers, the Company shall keep the customer informed about the progress. If the Company is unable to resolve the complaint within 30 days, it shall communicate the reasons for the delay and the further course of action. These timelines are proposed service standards and are subject to any shorter or different timelines prescribed under applicable law or RBI directions.",
    },
    {
      title: "7. Escalation Matrix",
      numbered: [
        [
          "Level 1 – Customer Support",
          "Email: support@shakuntlamsecurities.in | Contact Number: 7290830691",
        ],
        [
          "Level 2 – Grievance Redressal Officer",
          "Name: Nisha | Designation: Grievance Redressal Officer | Email: support@shakuntlamsecurities.in | Contact Number: 7290830691",
        ],
        [
          "Level 3 – Nodal Officer / Senior Management",
          "If unresolved or not satisfactory, escalate to the Nodal Officer or designated senior management representative. Name: Nisha | Designation: Nodal Officer | Email: support@shakuntlamsecurities.in | Contact Number: 7290830691",
        ],
        [
          "Level 4 – Regulatory Escalation",
          "Where the Company is covered under the applicable Reserve Bank – Integrated Ombudsman Scheme or another RBI grievance framework, customers may approach the appropriate RBI mechanism. RBI Complaint Management System: https://cms.rbi.org.in/ | RBI Website: https://www.rbi.org.in/",
        ],
      ],
    },
    {
      title: "8. Fair Treatment of Customers",
      items: [
        "All customer complaints are handled fairly, objectively and without discrimination.",
        "Customers are treated with respect and provided clear information regarding their complaints.",
        "No customer is treated unfairly for raising a genuine complaint.",
        "Employees and representatives handling complaints maintain appropriate confidentiality.",
        "Complaints are reviewed independently and resolved based on facts and applicable policies.",
        "Customers are not subjected to undue inconvenience during the grievance redressal process.",
      ],
    },
    {
      title: "9. Grievances Relating to Outsourced Services",
      paragraphs: [
        "Where any service or activity is performed by an outsourced service provider, the Company shall remain responsible for ensuring appropriate grievance redressal.",
        "Customers may raise complaints relating to such services directly with the Company through the channels specified in this Policy.",
        "The Company shall coordinate with the relevant service provider, wherever required, to investigate and resolve the complaint.",
        "Outsourcing of any activity shall not affect the customer's right to seek redressal from the Company.",
      ],
    },
    {
      title: "10. Record Keeping and Monitoring",
      intro:
        "The Company shall maintain appropriate records of customer complaints, including:",
      items: [
        "Date of receipt of the complaint.",
        "Customer details and complaint reference number.",
        "Nature and description of the complaint.",
        "Department or person responsible for handling the complaint.",
        "Actions taken during the investigation.",
        "Resolution provided to the customer.",
        "Date of closure or current status of the complaint.",
      ],
      trailing:
        "The Company shall periodically review complaint records to identify recurring issues, operational gaps and areas requiring improvement.",
    },
    {
      title: "11. Reporting and Review",
      paragraphs: [
        "The Grievance Redressal Officer shall periodically review the complaints received and their resolution status.",
        "A summary of complaints, pending matters, resolution timelines and recurring issues shall be placed before the appropriate management authority and the Board of Directors at intervals decided by the Company and as required under applicable regulatory guidelines.",
        "The Board of Directors shall oversee the effectiveness of the grievance redressal mechanism and recommend improvements wherever necessary.",
      ],
    },
    {
      title: "12. Policy Review and Amendments",
      paragraphs: [
        "This Policy shall be reviewed periodically and whenever required due to changes in applicable laws, RBI directions, regulatory requirements or the Company's business operations.",
        "Any amendments to this Policy shall be approved by the appropriate authority within the Company.",
        "The latest version of this Policy shall be made available on the Company's website.",
      ],
    },
    {
      title: "13. Contact Information",
      paragraphs: [
        "Shakuntlam Securities Private Limited",
        "Registered Office: 1st Floor, 130, D-Mall, Netaji Subhash Place Road, Netaji Subhash Place, New Delhi, North West Delhi, Delhi – 110034.",
        "CIN: U74899DL1995PTC071722",
        "RBI Certificate of Registration No.: 14.01530",
        "Website: https://www.shakuntlamsecurities.in/",
        "Email: support@shakuntlamsecurities.in",
        "Contact Number: 7290830691",
        "Disclaimer: This Policy shall be interpreted in accordance with applicable laws, RBI directions and regulatory requirements. In case of any inconsistency, applicable statutory or regulatory provisions shall prevail.",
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
          <MessageSquareWarning
            className="size-3.5 text-primary"
            aria-hidden="true"
          />
          Customer Grievance Policy
        </div>
        <h1 className="font-display text-4xl leading-tight sm:text-5xl lg:text-6xl">
          Grievance Redressal Policy
        </h1>

        <div className="mt-8 space-y-4 max-w-4xl leading-8 text-foreground/85">
          <p>
            Shakuntlam Securities Private Limited is a Non-Banking Financial
            Company registered with the Reserve Bank of India under Section
            45-IA of the Reserve Bank of India Act, 1934.
          </p>
          <p>
            The Company is committed to providing fair, transparent and
            efficient services. This Customer Grievance Redressal Policy
            establishes a structured mechanism for receiving, registering,
            reviewing and resolving customer complaints in a fair and timely
            manner.
          </p>
        </div>

        <div className="mt-12 space-y-10 text-base leading-8 text-foreground/85">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="mb-4 font-display text-2xl text-foreground sm:text-3xl">
                {section.title}
              </h2>
              {section.intro && <p>{section.intro}</p>}
              {section.paragraphs?.map((paragraph) => (
                <p className="mt-3 first:mt-0" key={paragraph}>
                  {paragraph}
                </p>
              ))}
              {section.items && (
                <ol className="mt-4 list-decimal space-y-2 pl-6 marker:font-semibold marker:text-primary">
                  {section.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ol>
              )}
              {section.numbered && (
                <ol className="mt-4 list-decimal space-y-4 pl-6 marker:font-semibold marker:text-primary">
                  {section.numbered.map(([title, detail]) => (
                    <li key={title}>
                      <strong>{title}</strong>
                      <p className="mt-1">{detail}</p>
                    </li>
                  ))}
                </ol>
              )}
              {section.trailing && <p className="mt-4">{section.trailing}</p>}
            </section>
          ))}
        </div>
      </article>
    </main>
  );
}
