import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import logo from "@/assets/shakuntalam-logo-transparent.png";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy | Shakuntlam Securities" },
      {
        name: "description",
        content:
          "How Shakuntlam Securities collects, uses and protects personal information.",
      },
    ],
  }),
  component: PrivacyPolicyPage,
});

function PrivacyPolicyPage() {
  const sections: Array<{
    title: string;
    paragraphs?: string[];
    subsections?: Array<{ title: string; paragraphs?: string[]; items?: string[] }>;
  }> = [
    {
      title: "1. About the Company",
      paragraphs: [
        "Company Name: Shakuntlam Securities Private Limited",
        "Corporate Identification Number (CIN): U74899DL1995PTC071722",
        "Registered Office: 1st Floor, 130, D-Mall, Netaji Subhash Place Road, Netaji Subhash Place, New Delhi, North West Delhi, Delhi – 110034.",
        "Website: https://www.shakuntlamsecurities.in/",
        "The Company provides financial services through its Website and may work with regulated financial institutions, lending partners, technology service providers and other third-party service providers to facilitate the delivery of its services.",
      ],
    },
    {
      title: "2. Information We Collect",
      paragraphs: [
        "Depending on the services you access and your interaction with us, we may collect the following categories of information.",
      ],
      subsections: [
        {
          title: "2.1 Personal and Identification Information",
          items: [
            "Full name.",
            "Mobile number and email address.",
            "Date of birth and age.",
            "Residential and communication address.",
            "Gender, where required for the relevant service.",
            "PAN details and other tax-related identification information.",
            "Aadhaar-related information and KYC details, where permitted by applicable law.",
            "Identity and address proof documents.",
            "Photograph, selfie and other verification information submitted by you.",
            "Any other information required for customer identification, onboarding and verification.",
          ],
        },
        {
          title: "2.2 Financial and Employment Information",
          items: [
            "Employment and occupation details.",
            "Employer and business details, where applicable.",
            "Income and salary information.",
            "Bank account details.",
            "Bank statements and transaction information.",
            "Account Aggregator information, where you provide the required consent.",
            "Existing loan and repayment details.",
            "Credit history and credit bureau reports.",
            "Credit scores and related financial assessment information.",
            "Other information required for financial assessment and servicing.",
          ],
        },
        {
          title: "2.3 KYC and Verification Information",
          items: [
            "PAN verification details.",
            "Aadhaar-based information and documents, where legally permitted.",
            "DigiLocker-fetched documents, where applicable.",
            "Address and identity verification documents.",
            "Selfie or photograph submitted for verification.",
            "Verification responses received from authorised KYC service providers.",
            "Other documents or information required to complete the KYC process.",
          ],
          paragraphs: ["The information collected will depend on the service being requested and the applicable regulatory requirements."],
        },
        {
          title: "2.4 Information Automatically Collected",
          items: [
            "IP address.",
            "Browser type and version.",
            "Device and operating system information.",
            "Website access date and time.",
            "Pages visited and time spent on the Website.",
            "Website navigation and interaction details.",
            "Referring website or source.",
            "Technical logs, error reports and diagnostic information.",
            "Cookie identifiers and similar tracking information.",
          ],
          paragraphs: ["This information may be collected through cookies, analytics tools and other similar technologies."],
        },
        {
          title: "2.5 Communication and User-Submitted Information",
          items: [
            "Submit an enquiry or service request.",
            "Contact our customer support team.",
            "Communicate with us through email, telephone or other available channels.",
            "Submit feedback, complaints or suggestions.",
            "Provide additional documents or information during the onboarding or servicing process.",
          ],
          paragraphs: ["We may collect information that you provide when you:", "We may also maintain records of communications to handle requests, resolve complaints and improve our services."],
        },
      ],
    },
    {
      title: "3. Purpose of Collecting and Processing Information",
      paragraphs: ["We collect and process your information only for purposes connected with our business operations, services and applicable legal or regulatory requirements.", "These purposes may include:"],
      subsections: [
        { title: "", items: [
          "Customer registration and onboarding: To identify you, create and maintain your customer records and process your service requests.",
          "KYC and identity verification: To verify your identity, address and other relevant details through authorised verification mechanisms and service providers.",
          "Loan and financial assessment: To evaluate your eligibility, financial profile, repayment capacity and creditworthiness.",
          "Credit bureau checks: To obtain and assess credit information and reports from authorised credit information companies, where permitted and with the required consent.",
          "Bank account and financial verification: To verify bank account details, income information and financial transactions where required for the services.",
          "Service delivery: To process applications, facilitate financial services, manage customer relationships and provide relevant support.",
          "Repayment and account servicing: To maintain records relating to repayments, outstanding amounts, transactions and other servicing activities.",
          "Communication: To send application updates, verification notifications, transaction alerts, service-related communications and responses to your queries.",
          "Fraud prevention and security: To detect, prevent and investigate suspicious activities, unauthorised access, fraud and other security risks.",
          "Legal and regulatory compliance: To comply with applicable laws, RBI requirements, court orders, regulatory directions and other statutory obligations.",
          "Website improvement: To analyse Website usage, identify technical issues, improve functionality and enhance the user experience.",
          "Customer support and grievance handling: To address complaints, resolve disputes and maintain records of customer interactions.",
          "Marketing and promotional communication: Where permitted by applicable law and based on the required consent or other lawful basis, to share information about our products, services and offers. You may opt out of promotional communications.",
        ]},
      ],
    },
    {
      title: "4. Legal Basis for Processing Information",
      paragraphs: ["We process personal information where there is a lawful basis to do so under applicable law. Depending on the nature of the activity, this may include:"],
      subsections: [{ title: "", items: [
        "Your consent, where consent is required.",
        "Processing necessary to provide a service requested by you or to take steps before entering into a contractual relationship.",
        "Compliance with applicable legal and regulatory obligations.",
        "Prevention and detection of fraud, misuse and security risks.",
        "Other lawful grounds permitted under applicable data protection laws.",
      ]}],
      paragraphs: ["Where processing is based on consent, you may withdraw your consent in accordance with this Policy and applicable law. Withdrawal of consent will not affect processing already carried out lawfully before the withdrawal."],
    },
    {
      title: "5. Sharing and Disclosure of Information",
      paragraphs: ["We do not sell your personal information. However, we may share your information with the following categories of recipients where necessary for the purposes described in this Policy and in accordance with applicable law."],
      subsections: [
        { title: "5.1 Regulated Financial Institutions and Lending Partners", paragraphs: ["We may share relevant information with banks, Non-Banking Financial Companies (NBFCs), lending partners and other regulated financial institutions for purposes such as:", "Processing financial or loan applications; assessing eligibility and creditworthiness; completing KYC and verification; facilitating loan processing and disbursement; managing repayments and servicing; and meeting applicable regulatory and reporting requirements.", "Where required, we will obtain your consent before sharing your personal information with the relevant third party."] },
        { title: "5.2 KYC and Verification Service Providers", paragraphs: ["We may share relevant information with authorised KYC, identity verification and document verification service providers for validating your identity and documents.", "These providers may include PAN verification agencies, Aadhaar-related verification service providers, DigiLocker integration providers and other authorised vendors, depending on the verification process used."] },
        { title: "5.3 Credit Information Companies", paragraphs: ["We may share relevant information with authorised credit information companies and obtain credit reports or related information for credit assessment and other permitted purposes, subject to applicable law and required consent."] },
        { title: "5.4 Technology and Infrastructure Service Providers", items: ["Website hosting and cloud infrastructure.", "Data storage and backup.", "Data processing and analytics.", "Communication and notification services.", "Information security and fraud monitoring.", "Technical support and system maintenance."], paragraphs: ["Such providers may process information on our behalf and are expected to protect the information in accordance with applicable contractual and legal requirements."] },
        { title: "5.5 Payment and Banking Service Providers", paragraphs: ["Where required for processing financial transactions, we may share relevant information with banks, payment gateways, payment aggregators and other authorised payment service providers."] },
        { title: "5.6 Government and Regulatory Authorities", paragraphs: ["We may disclose information to government authorities, regulators, law enforcement agencies, courts or other competent authorities where required or permitted under applicable law, regulation, legal proceedings or official directions."] },
        { title: "5.7 Professional Advisors and Auditors", paragraphs: ["We may share relevant information with our legal advisors, auditors, consultants and other professional service providers where necessary for legitimate business, compliance or legal purposes."] },
        { title: "5.8 Business Transfers", paragraphs: ["In the event of a merger, restructuring, acquisition, transfer or sale of business or assets, relevant information may be transferred to the concerned entity, subject to applicable law and appropriate safeguards."] },
      ],
      paragraphs: ["We take reasonable steps to ensure that third parties receiving personal information are subject to appropriate confidentiality, security and data protection obligations."],
    },
    {
      title: "6. Cookies and Website Tracking Technologies",
      paragraphs: ["Our Website may use cookies, web beacons, pixels, analytics tools and similar technologies to improve Website functionality and understand how visitors interact with the Website.", "These technologies may be used to:"],
      subsections: [{ title: "", items: ["Remember Website preferences.", "Understand Website traffic and usage patterns.", "Analyse visitor interactions.", "Improve Website performance and user experience.", "Identify technical issues and security risks.", "Measure the effectiveness of Website content and communication campaigns."] }],
      paragraphs: ["You may manage or disable cookies through your browser settings. However, disabling certain cookies may affect the availability or functionality of some Website features.", "Third-party analytics or tracking providers may also use their own technologies in accordance with their respective privacy policies."],
    },
    {
      title: "7. Third-Party Websites and Services",
      paragraphs: ["Our Website may contain links to third-party websites, services or platforms. These third-party services may have their own privacy policies, terms and data collection practices.", "We do not control the privacy practices or content of such third-party websites. You are advised to review their respective privacy policies before providing your information.", "Where you use third-party services integrated into our processes, the information shared with such providers may also be governed by their applicable terms and privacy policies."],
    },
    {
      title: "8. Data Storage and Retention",
      paragraphs: ["We retain personal information only for as long as necessary to fulfil the purposes for which it was collected, provide the requested services, comply with legal and regulatory obligations, resolve disputes and protect our legitimate business interests.", "The retention period may vary depending on the nature of the information and the applicable legal or regulatory requirements.", "In particular:"],
      subsections: [{ title: "", items: [
        "KYC and identity information: May be retained for the period required under applicable KYC, RBI and other regulatory requirements.",
        "Financial and transaction records: May be retained for the period prescribed under applicable financial, accounting, tax and regulatory requirements.",
        "Credit and loan-related information: May be retained as required for loan processing, servicing, recovery, reporting and regulatory compliance.",
        "Communication and complaint records: May be retained for handling customer requests, resolving disputes and maintaining appropriate records.",
        "Website logs and analytics information: May be retained for technical, security, analytical and operational purposes for an appropriate period.",
      ]}],
      paragraphs: ["Once the applicable retention period expires and the information is no longer required for any lawful purpose, we will take reasonable steps to securely delete or anonymise it, subject to applicable law and legitimate retention requirements.", "Certain information may continue to remain in secure backup systems for a limited period in accordance with our backup and data management processes."],
    },
    {
      title: "9. Data Security",
      paragraphs: ["We take reasonable technical, organisational and administrative measures to protect personal information against unauthorised access, disclosure, alteration, loss, misuse or destruction.", "Our security measures may include:"],
      subsections: [{ title: "", items: [
        "Access controls and role-based access restrictions.",
        "Authentication and authorisation mechanisms.",
        "Encryption and secure transmission of information, where appropriate.",
        "Secure data storage and backup practices.",
        "Monitoring of systems and access logs.",
        "Periodic review of security practices.",
        "Confidentiality obligations for employees and service providers.",
        "Measures to identify and address security vulnerabilities.",
      ]}],
      paragraphs: ["Access to personal information is restricted to authorised personnel and service providers who require such access for legitimate business or operational purposes.", "While we take reasonable steps to safeguard your information, no method of electronic transmission or storage can be guaranteed to be completely secure.", "In the event of a personal data breach, we will take appropriate steps to investigate, contain and address the incident and provide notifications to affected individuals and relevant authorities as required under applicable law."],
    },
    {
      title: "10. Data Sharing and Processing Through Third-Party Providers",
      paragraphs: ["We may use third-party service providers and technology partners to support our Website, customer onboarding, KYC, financial assessment, credit checks, payment processing and other business operations.", "These providers may process personal information on our behalf or independently in accordance with their respective legal and contractual obligations.", "We take reasonable steps to ensure that such service providers maintain appropriate security measures and process personal information only for authorised purposes.", "Where a third party processes your information under its own privacy policy, you may also be required to review and accept the applicable terms and disclosures of that provider."],
    },
    {
      title: "11. Your Rights and Choices",
      paragraphs: ["Subject to applicable laws and the nature of the information being processed, you may have the following rights:"],
      subsections: [
        { title: "11.1 Right to Access Information", paragraphs: ["You may request information about the personal data being processed by us and the relevant details of its processing, as permitted under applicable law."] },
        { title: "11.2 Right to Correction and Updating", paragraphs: ["You may request correction or updating of personal information that is inaccurate, incomplete or outdated."] },
        { title: "11.3 Right to Erasure", paragraphs: ["You may request deletion of your personal information where permitted under applicable law. We may retain certain information where required for legal, regulatory, contractual, accounting or legitimate business purposes."] },
        { title: "11.4 Right to Withdraw Consent", paragraphs: ["Where we process your personal information based on consent, you may withdraw that consent by contacting us through the details provided in this Policy.", "Withdrawal of consent may affect our ability to provide certain services or continue processing your application."] },
        { title: "11.5 Right to Raise a Grievance", paragraphs: ["You may raise a grievance regarding the collection, use, storage, processing or sharing of your personal information by contacting our Grievance Officer."] },
        { title: "11.6 Right to Nominate", paragraphs: ["Where applicable under Indian data protection laws, you may nominate another individual to exercise your rights in the event of your death or incapacity."] },
      ],
      paragraphs: ["We may request reasonable information to verify your identity before processing any request. We will respond to requests within the timelines prescribed under applicable law."],
    },
    {
      title: "12. Consent Management and Withdrawal",
      paragraphs: ["Where consent is required for collecting or processing personal information, we will provide appropriate information about the purpose of processing and seek your consent through the relevant Website interface or other communication channel.", "You may withdraw your consent by contacting us using the details provided in this Policy.", "Please note:"],
      subsections: [{ title: "", items: ["Withdrawal of consent will apply prospectively.", "It will not affect processing carried out before withdrawal on a lawful basis.", "We may be unable to provide certain services if the information is necessary for providing those services.", "We may continue to retain or process information where required or permitted under applicable law."] }],
    },
    {
      title: "13. Communication and Marketing Preferences",
      paragraphs: ["We may contact you through SMS, email, telephone calls or other communication channels for purposes including:", "Customer onboarding and KYC updates; application and service status updates; transaction and repayment notifications; important service-related announcements; customer support and grievance resolution; and regulatory or legally required communications.", "Where permitted by applicable law and based on the required consent or other lawful basis, we may also send promotional or marketing communications.", "You may opt out of promotional communications by following the unsubscribe instructions provided in the communication or by contacting us.", "Please note that opting out of promotional communications will not prevent us from sending essential transactional, service-related or legally required communications."],
    },
    {
      title: "14. Information Relating to Minors",
      paragraphs: ["Our financial services are intended for individuals who are legally eligible to access the relevant services.", "We do not knowingly collect personal information from individuals who are below the age of 18 for independent access to financial services. If we become aware that information has been collected from a minor in a manner that violates applicable law, we will take appropriate steps in accordance with applicable legal requirements."],
    },
    {
      title: "15. Cross-Border Data Processing",
      paragraphs: ["Your information may be stored or processed using infrastructure or service providers located in India or other jurisdictions, where applicable.", "Any cross-border transfer or processing of personal information will be undertaken in accordance with applicable Indian data protection laws and regulatory requirements.", "We take reasonable steps to ensure that appropriate safeguards are in place for such processing."],
    },
    {
      title: "16. Changes to This Privacy Policy",
      paragraphs: ["We may update or modify this Privacy Policy from time to time to reflect changes in our business practices, technology, services, legal requirements or regulatory obligations.", "Any updated version will be published on our Website with the revised “Last Updated” date.", "We encourage you to review this Privacy Policy periodically to remain informed about how we collect, use and protect your personal information.", "Where required under applicable law, we will provide additional notice or obtain fresh consent for material changes in our data processing practices."],
    },
    {
      title: "17. Grievance Redressal",
      paragraphs: ["If you have any questions, concerns or complaints regarding the collection, use, storage, processing or disclosure of your personal information, you may contact our Grievance Officer using the details below.", "Grievance Officer", "Name: Nisha", "Designation: Grievance Redressal Officer", "Phone: 7290830691", "Email: support@shakuntlamsecurities.in", "We will review and address grievances within the timelines prescribed under applicable laws and regulations."],
    },
    {
      title: "18. Nodal Officer Details",
      paragraphs: ["For matters requiring escalation or communication with the Nodal Officer, you may contact:", "Nodal Officer", "Name: Nisha", "Phone: 7290830691", "Email: support@shakuntlamsecurities.in"],
    },
    {
      title: "19. Contact Us",
      paragraphs: ["For questions or requests relating to this Privacy Policy or the processing of your personal information, you may contact us at:", "Shakuntlam Securities Private Limited", "CIN: U74899DL1995PTC071722", "Website: https://www.shakuntlamsecurities.in/", "Address: 1st Floor, 130, D-Mall, Netaji Subhash Place Road, Netaji Subhash Place, New Delhi, North West Delhi, Delhi – 110034.", "Email: support@shakuntlamsecurities.in", "Phone: 7290830691"],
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
          <ShieldCheck className="size-3.5 text-primary" aria-hidden="true" />
          Privacy
        </div>
        <h1 className="font-display text-4xl leading-tight sm:text-5xl lg:text-6xl">
          Privacy Policy
        </h1>
        <div className="mt-6 space-y-4 max-w-4xl leading-8 text-foreground/85">
          <p>
            Shakuntlam Securities Private Limited (“Company”, “we”, “us” or “our”) is committed to protecting the privacy and personal information of individuals who visit or use our website, https://www.shakuntlamsecurities.in/ (“Website”), or interact with us through our services.
          </p>
          <p>
            This Privacy Policy explains how we collect, receive, use, store, process, disclose and protect your personal information when you access our Website, submit information, apply for financial products or services, or communicate with us.
          </p>
          <p>
            This Privacy Policy applies to all visitors, applicants, borrowers, customers and other individuals whose personal information is collected or processed by us through the Website or in connection with our services (“User”, “you” or “your”).
          </p>
          <p>
            Please read this Privacy Policy along with our Terms and Conditions and other applicable policies or disclosures available on our Website.
          </p>
          <p>
            By accessing our Website or voluntarily providing your information, you acknowledge that you have read and understood this Privacy Policy. Where consent is required under applicable law, we will seek your consent before processing the relevant information.
          </p>
        </div>

        <div className="mt-12 space-y-10 text-base leading-8 text-foreground/85">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="mb-4 font-display text-2xl text-foreground sm:text-3xl">
                {section.title}
              </h2>
              {section.paragraphs?.map((paragraph) => (
                <p className="mt-4 first:mt-0" key={paragraph}>
                  {paragraph}
                </p>
              ))}
              {section.subsections?.map((subsection) => (
                <div className="mt-6" key={subsection.title || subsection.items?.[0]}>
                  {subsection.title && (
                    <h3 className="mb-3 font-display text-xl text-foreground sm:text-2xl">
                      {subsection.title}
                    </h3>
                  )}
                  {subsection.paragraphs?.map((paragraph) => (
                    <p className="mt-3" key={paragraph}>
                      {paragraph}
                    </p>
                  ))}
                  {subsection.items && (
                    <ol className="mt-3 list-decimal space-y-2 pl-6 marker:font-semibold marker:text-primary">
                      {subsection.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ol>
                  )}
                </div>
              ))}
            </section>
          ))}
        </div>
      </article>
    </main>
  );
}
