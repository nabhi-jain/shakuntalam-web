import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Scale } from "lucide-react";
import logo from "@/assets/shakuntalam-logo-transparent.png";

export const Route = createFileRoute("/terms-and-conditions")({
  head: () => ({
    meta: [
      { title: "Terms and Conditions of Use | Shakuntlam Securities" },
      {
        name: "description",
        content:
          "Terms governing use of the Shakuntlam Securities website and services.",
      },
    ],
  }),
  component: TermsAndConditionsPage,
});

function TermsAndConditionsPage() {
  const sections: Array<{
    title: string;
    paragraphs?: string[];
    ordered?: string[];
    unordered?: string[];
    unorderedLabel?: string;
    trailing?: string[];
  }> = [
    {
      title: "1. Introduction",
      paragraphs: [
        'Shakuntlam Securities Private Limited (the "Company", "we", "our" or "us") is a Non-Banking Financial Company (NBFC) engaged in providing financial services in accordance with applicable laws and regulations.',
        'The Company operates its official website at https://www.shakuntlamsecurities.in/ (the "Website") to provide information about its financial products and services and facilitate customer onboarding, loan applications, verification and other related activities.',
        'These Terms and Conditions ("Terms") govern your access to and use of the Website and the services offered by the Company (collectively referred to as the "Services").',
        'By accessing or using the Website, you ("User", "Customer", "you" or "your") agree to be bound by these Terms, our Privacy Policy and other applicable policies published by the Company.',
        "You represent and warrant that:",
      ],
      ordered: [
        "You are at least 18 years of age.",
        "You are legally competent to enter into a binding agreement.",
        "You are an Indian resident, wherever such residency is required for the Services.",
        "All information and documents submitted by you are true, accurate and complete.",
      ],
      trailing: [
        "If you do not agree with these Terms, you should discontinue using the Website and Services.",
        "The Company reserves the right to modify or update these Terms from time to time. Any changes will be published on the Website, and the updated Terms shall become effective from the date specified therein.",
      ],
    },
    {
      title: "2. Services",
      paragraphs: [
        "The Company provides financial services as permitted under its applicable regulatory registration and business operations.",
        "The Services may include:",
      ],
      ordered: [
        "Providing information about the Company's financial products and services.",
        "Online loan application and customer onboarding through the Website.",
        "Collection and verification of customer information and documents.",
        "Know Your Customer (KYC) verification.",
        "Credit assessment and borrower eligibility evaluation.",
        "Loan application processing and approval.",
        "Loan disbursement to eligible customers.",
        "Loan repayment management and tracking.",
        "Customer support and grievance redressal.",
        "Other financial services introduced by the Company from time to time.",
      ],
      trailing: [
        "The availability of any particular financial product or service shall be subject to the Company's eligibility criteria, internal policies, applicable regulatory requirements and approval processes.",
        "Submission of a loan application does not guarantee loan approval or disbursement.",
        "The applicable loan amount, interest rate, tenure, processing fees, repayment schedule and other charges shall be communicated to the customer through the applicable Key Fact Statement (KFS), loan agreement or other relevant documentation before execution of the loan.",
      ],
    },
    {
      title: "3. Customer Onboarding and Registration",
      ordered: [
        "To access certain Services, customers may be required to register or submit an application through the Website by providing information such as their name, mobile number, email address and other details requested by the Company.",
        "Customers shall provide accurate, complete and updated information during registration and throughout their association with the Company.",
        "Customers may be required to verify their mobile number, email address or other details through OTP or other authentication mechanisms.",
        "Customers shall be responsible for maintaining the confidentiality of their login credentials and authentication information, wherever applicable.",
        "Customers must immediately inform the Company if they become aware of any unauthorized access to their account or personal information.",
        "The Company reserves the right to restrict, suspend or reject access to its Services if any information provided by the customer is found to be false, incomplete, misleading or suspicious.",
        "The Company may communicate with customers through SMS, email, telephone calls, WhatsApp or other permitted communication channels regarding loan applications, verification, repayments, account-related information and Services.",
      ],
    },
    {
      title: "4. Know Your Customer (KYC) and Verification",
      ordered: [
        "Customers may be required to submit identity, address, financial and other documents necessary for KYC verification and regulatory compliance.",
        "KYC documents may include PAN, Aadhaar or other officially valid documents, bank account details, photographs, selfies and other documents as required under applicable regulations.",
        "The customer authorizes the Company and its authorized service providers to collect, process and verify the information and documents submitted for KYC and related verification purposes, in accordance with applicable laws and the Company's Privacy Policy.",
        "The Company may use authorized third-party service providers, government-approved verification mechanisms and other permitted sources to validate customer information.",
        "The Company may request additional documents or information whenever required for verification, credit assessment or regulatory compliance.",
        "Customers are responsible for ensuring that all submitted documents and information are genuine, valid and up to date.",
        "The Company reserves the right to place an application on hold, reject an application or restrict Services if the submitted information cannot be verified or if discrepancies are identified.",
        "Completion of KYC does not guarantee loan approval or disbursement.",
      ],
    },
    {
      title: "5. Loan Application and Approval",
      ordered: [
        "Customers may submit loan applications through the Website or other channels authorized by the Company.",
        "The Company may evaluate loan applications based on customer information, credit history, income details, repayment capacity and other relevant eligibility parameters.",
        "The Company reserves the right to approve, reject or request additional information for any loan application in accordance with its credit policies and applicable regulatory requirements.",
        "The loan amount, interest rate, tenure, processing fee, repayment schedule and other applicable charges shall be communicated to the customer before loan execution.",
        "Customers must review and accept the applicable KFS, loan agreement and other relevant documents before the loan is disbursed.",
        "Loan disbursement shall be subject to successful completion of the required verification, documentation, approvals and other applicable conditions.",
        "The Company shall not be responsible for delays caused by incomplete documentation, incorrect information, third-party service provider issues or banking network disruptions, subject to applicable laws and regulatory requirements.",
      ],
    },
    {
      title: "6. Loan Repayment and Customer Obligations",
      ordered: [
        "Customers are responsible for repaying the loan amount along with applicable interest, fees and charges as specified in the loan agreement and repayment schedule.",
        "Customers must ensure that sufficient funds are available in their designated bank accounts for scheduled repayments.",
        "Repayments may be facilitated through authorized payment service providers, banking channels, UPI, NACH mandates or other permitted payment methods.",
        "Customers shall ensure that their repayment details and bank account information are accurate and updated.",
        "Any applicable late payment charges, penal charges or other fees shall be disclosed in the relevant loan documentation.",
        "Customers shall be responsible for ensuring timely repayment of their outstanding obligations.",
        "The Company may undertake repayment reminders and follow-up communications through permitted communication channels.",
        "Any recovery activity shall be conducted in accordance with applicable RBI guidelines and the Company's Fair Practices Code.",
      ],
    },
    {
      title: "7. Third-Party Service Providers",
      ordered: [
        "The Company may engage third-party service providers to facilitate various activities, including KYC verification, credit bureau checks, payment processing, banking services, technology infrastructure, communication and other operational activities.",
        "Such third-party services may be subject to the respective service providers' terms, conditions and privacy policies.",
        "The Company shall take appropriate measures to engage authorized service providers in accordance with applicable laws and regulatory requirements.",
        "The Company shall not be responsible for interruptions or technical failures attributable to third-party systems, subject to its obligations under applicable laws.",
        "Customers are advised not to share confidential information such as OTPs, UPI PINs, passwords or banking credentials with any person.",
        "The Company will never ask customers to disclose their UPI PIN, passwords or OTPs over telephone calls or through unauthorized communication channels.",
      ],
    },
    {
      title: "8. Customer Responsibilities",
      paragraphs: ["Customers agree to:"],
      ordered: [
        "Provide genuine, accurate and complete information during registration, KYC and loan application processes.",
        "Submit valid documents whenever requested by the Company.",
        "Maintain the confidentiality of login credentials and authentication information, wherever applicable.",
        "Use the Website and Services only for lawful purposes.",
        "Comply with all applicable laws and regulations.",
        "Ensure timely repayment of loan obligations.",
        "Inform the Company about any changes in personal, contact or banking information.",
        "Not misuse the Website or attempt unauthorized access to the Company's systems.",
      ],
      unorderedLabel: "Customers shall not:",
      unordered: [
        "Provide false, misleading or fraudulent information.",
        "Use another person's identity or documents without authorization.",
        "Attempt to manipulate or interfere with the Website.",
        "Upload malicious software or harmful content.",
        "Attempt unauthorized access to the Company's systems or data.",
        "Use the Services for any unlawful activity, including fraud, money laundering or other prohibited activities.",
      ],
      trailing: ["The Company reserves the right to take appropriate action, including restricting access or reporting suspicious activities to relevant authorities, wherever required under applicable laws."],
    },
    {
      title: "9. Intellectual Property Rights",
      ordered: [
        "All content, information, text, graphics, logos, designs, software and other materials available on the Website are owned by or licensed to the Company.",
        "Customers are granted a limited, non-exclusive, non-transferable and revocable right to access and use the Website for its intended purposes.",
        "Customers shall not copy, reproduce, modify, distribute, publish or commercially exploit any content or material available on the Website without prior written permission from the Company.",
        "All trademarks, service marks, logos and other intellectual property displayed on the Website shall remain the property of their respective owners.",
      ],
    },
    {
      title: "10. Privacy and Consent to Use Data",
      ordered: [
        "The Company may collect and process customer information in accordance with its Privacy Policy and applicable data protection laws.",
        "Information collected may include personal details, contact information, identity documents, financial information, credit-related information, banking details and other information necessary for providing the Services.",
        "Customer information may be shared with authorized third-party service providers, credit information companies, banks, financial institutions, regulatory authorities and other permitted entities for legitimate business, verification, credit assessment, servicing and compliance purposes.",
        "The Company may use customer information to process loan applications, perform KYC verification, assess creditworthiness, manage repayments and provide customer support.",
        "The Company may disclose information to government authorities, regulators, law enforcement agencies or judicial bodies wherever required under applicable laws or legal orders.",
        "The Company shall take reasonable measures to protect customer information against unauthorized access, disclosure, alteration or misuse.",
        "Further details regarding collection, storage, use and sharing of personal information are provided in the Company's Privacy Policy.",
      ],
    },
    {
      title: "11. Record Maintenance",
      ordered: [
        "The Company may maintain records relating to customer onboarding, KYC verification, loan applications, loan agreements, disbursements, repayments and other relevant transactions.",
        "Such records may be maintained electronically or in physical form in accordance with applicable laws and regulatory requirements.",
        "Customers are advised to retain copies of their loan agreements, repayment receipts and other relevant transaction records for their reference.",
        "The Company may request additional information or documentation from customers whenever required for verification, record maintenance or regulatory compliance.",
      ],
    },
    {
      title: "12. Fees and Charges",
      ordered: [
        "Customers may be required to pay applicable processing fees, interest, taxes and other charges associated with the financial products and Services.",
        "Details of applicable charges shall be disclosed in the KFS, loan agreement or other relevant documentation before the customer accepts the loan.",
        "Any changes to applicable fees or charges shall be communicated in accordance with applicable regulatory requirements.",
        "Customers shall be responsible for making payments towards their outstanding obligations within the prescribed timelines.",
      ],
    },
    {
      title: "13. Disclaimer and Limitation of Liability",
      ordered: [
        "The Company makes reasonable efforts to ensure that the Website remains accessible and functional. However, uninterrupted or error-free availability cannot be guaranteed.",
        "The Company shall not be responsible for temporary service interruptions arising from maintenance, technical failures, network disruptions or circumstances beyond its reasonable control.",
        "Information available on the Website is intended for general information and should not be considered a guarantee of loan approval or availability of financial services.",
        "The Company shall not be responsible for losses arising from incorrect or misleading information submitted by customers, unauthorized sharing of credentials or misuse of customer accounts, except to the extent attributable to the Company's acts or omissions under applicable law.",
        "Nothing in these Terms shall exclude or limit any liability that cannot legally be excluded or limited under applicable Indian laws or RBI directions.",
      ],
    },
    {
      title: "14. Indemnity",
      paragraphs: ["Customers agree to indemnify and hold harmless the Company, its directors, officers, employees and authorized representatives against claims, losses, damages and expenses arising from:"],
      ordered: [
        "Breach of these Terms by the customer.",
        "Submission of false, inaccurate or misleading information.",
        "Fraudulent or unauthorized use of the Website by the customer.",
        "Violation of applicable laws or third-party rights by the customer.",
      ],
      trailing: ["This clause shall apply only to the extent permitted under applicable laws."],
    },
    {
      title: "15. Suspension and Termination",
      ordered: [
        "The Company reserves the right to restrict or suspend access to the Website or Services in cases of suspected fraud, misuse, security concerns, regulatory requirements or violation of these Terms.",
        "The Company may discontinue or restrict any Service in accordance with applicable laws and contractual obligations.",
        "Termination or suspension of access to the Website shall not affect any outstanding repayment obligations under an existing loan agreement.",
        "Customers shall remain responsible for all outstanding dues and obligations until they are fully settled.",
      ],
    },
    {
      title: "16. Modification of Services",
      paragraphs: [
        "The Company reserves the right to introduce, modify, suspend or discontinue any feature or Service available through the Website, subject to applicable laws and regulatory requirements.",
        "Any material changes affecting existing customers or their contractual obligations shall be communicated as required under applicable laws and agreements.",
      ],
    },
    {
      title: "17. Governing Law and Jurisdiction",
      paragraphs: [
        "These Terms shall be governed by and interpreted in accordance with the laws of India.",
        "Subject to applicable laws and the terms of the relevant loan agreement, courts having competent jurisdiction in New Delhi, Delhi, shall have jurisdiction over disputes arising from these Terms.",
        "Nothing in this clause shall restrict the rights of customers to approach the appropriate regulatory authorities, consumer forums or other competent legal forums as permitted under applicable laws.",
      ],
    },
    {
      title: "18. Grievance Redressal Mechanism",
      paragraphs: [
        "The Company is committed to providing fair, transparent and timely resolution of customer complaints and grievances.",
        "Customers may contact the Grievance Redressal Officer for complaints relating to loan applications, KYC verification, loan servicing, repayments, customer support or other Services provided by the Company.",
        "Grievance Redressal Officer Details",
      ],
      unordered: [
        "Name: Nisha",
        "Designation: Grievance Redressal Officer",
        "Phone Number: 7290830691",
        "Email ID: support@shakuntlamsecurities.in",
        "Address: 1st Floor, 130, D-Mall, Netaji Subhash Place Road, Netaji Subhash Place, New Delhi, North West Delhi, Delhi – 110034.",
      ],
      trailing: [
        "The Company shall endeavour to acknowledge and resolve complaints within the timelines prescribed under applicable regulatory requirements.",
        "If a complaint is not resolved within the prescribed period or the customer is not satisfied with the resolution, the customer may escalate the complaint to the appropriate regulatory authority, including the RBI Complaint Management System or the RBI Ombudsman, wherever applicable.",
      ],
    },
    {
      title: "19. Nodal Officer Details",
      paragraphs: [
        "For further escalation of unresolved complaints, customers may contact the Company's Nodal Officer.",
        "Nodal Officer Details",
      ],
      unordered: [
        "Name: Nisha",
        "Designation: Nodal Officer",
        "Phone Number: 7290830691",
        "Email ID: support@shakuntlamsecurities.in",
        "Address: 1st Floor, 130, D-Mall, Netaji Subhash Place Road, Netaji Subhash Place, New Delhi, North West Delhi, Delhi – 110034.",
      ],
    },
    {
      title: "20. Miscellaneous Provisions",
      paragraphs: [
        "1. Amendments",
        "The Company reserves the right to amend these Terms from time to time. Updated Terms shall be published on the Website.",
        "2. Severability",
        "If any provision of these Terms is held to be invalid or unenforceable, the remaining provisions shall continue to remain in effect.",
        "3. Assignment",
        "Customers shall not transfer or assign their rights or obligations under these Terms without the Company's prior written consent. The Company may assign or transfer its rights and obligations in accordance with applicable laws.",
        "4. Notices",
        "All formal notices and communications to the Company may be sent to:",
        "Email: support@shakuntlamsecurities.in",
        "Website: https://www.shakuntlamsecurities.in/",
        "Address: 1st Floor, 130, D-Mall, Netaji Subhash Place Road, Netaji Subhash Place, New Delhi, North West Delhi, Delhi – 110034.",
        "5. No Waiver",
        "Failure by the Company to enforce any provision of these Terms shall not constitute a waiver of its rights under these Terms.",
        "6. Entire Agreement",
        "These Terms, together with the Privacy Policy, applicable loan agreements and other relevant policies, constitute the terms governing the customer's use of the Website and Services.",
      ],
    },
    {
      title: "21. Contact Information",
      paragraphs: [
        "For any questions, clarifications or concerns regarding these Terms and Conditions, customers may contact:",
        "Shakuntlam Securities Private Limited",
        "CIN: U74899DL1995PTC071722",
        "Website: https://www.shakuntlamsecurities.in/",
        "Address: 1st Floor, 130, D-Mall, Netaji Subhash Place Road, Netaji Subhash Place, New Delhi, North West Delhi, Delhi – 110034.",
        "Email: support@shakuntlamsecurities.in",
        "Phone: 7290830691",
        "Disclaimer: These Terms and Conditions are subject to applicable Indian laws, Reserve Bank of India directions and other regulatory requirements governing NBFC operations. In case of any inconsistency, applicable laws and regulatory directions shall prevail.",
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
          <Scale className="size-3.5 text-primary" aria-hidden="true" />
          Legal
        </div>
        <h1 className="font-display text-4xl leading-tight sm:text-5xl lg:text-6xl">
          Terms and Conditions of Use
        </h1>

        <div className="mt-12 space-y-10 text-base leading-8 text-foreground/85">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="mb-3 font-display text-2xl text-foreground sm:text-3xl">
                {section.title}
              </h2>
              {section.paragraphs?.map((paragraph) => (
                <p className="mt-4 first:mt-0" key={paragraph}>
                  {paragraph}
                </p>
              ))}
              {section.ordered && (
                <ol className="mt-4 list-decimal space-y-2 pl-6 marker:font-semibold marker:text-primary">
                  {section.ordered.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ol>
              )}
              {section.unorderedLabel && (
                <p className="mt-4">{section.unorderedLabel}</p>
              )}
              {section.unordered && (
                <ul className="mt-3 list-disc space-y-2 pl-6 marker:text-primary">
                  {section.unordered.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
              {section.trailing?.map((paragraph) => (
                <p className="mt-4" key={paragraph}>
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </div>
      </article>
    </main>
  );
}
