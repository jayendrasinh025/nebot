import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, Globe, Phone } from 'lucide-react';
import { Button } from '@/src/components/ui/button';

interface PrivacyPolicyPageProps {
  onBackHome: (targetSection?: string) => void;
}

const POLICY_TOC = [
  { id: 'pp-1', label: '01. Introduction' },
  { id: 'pp-2', label: '02. Services Covered' },
  { id: 'pp-3', label: '03. Information We Collect' },
  { id: 'pp-4', label: '04. How We Use Information' },
  { id: 'pp-5', label: '05. Social Media & Ads Data' },
  { id: 'pp-6', label: '06. WhatsApp Business API' },
  { id: 'pp-7', label: '07. AI & Automated Systems' },
  { id: 'pp-8', label: '08. Website & E-commerce' },
  { id: 'pp-9', label: '09. Sharing of Information' },
  { id: 'pp-10', label: '10. Data Security' },
  { id: 'pp-11', label: '11. Data Retention' },
  { id: 'pp-12', label: '12. Cookies & Analytics' },
  { id: 'pp-13', label: '13. Third-Party Platforms' },
  { id: 'pp-14', label: '14. Customer Responsibilities' },
  { id: 'pp-15', label: '15. Your Privacy Rights' },
  { id: 'pp-16', label: "16. Children's Privacy" },
  { id: 'pp-17', label: '17. International Processing' },
  { id: 'pp-18', label: '18. Policy Changes' },
  { id: 'pp-19', label: '19. Contact Us' },
];

export const PrivacyPolicyPage: React.FC<PrivacyPolicyPageProps> = ({
  onBackHome,
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const scrollToClause = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <article className="relative pt-32 sm:pt-36 pb-24 sm:pb-32 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1280px]">
        {/* Back Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10"
        >
          <button
            type="button"
            onClick={() => onBackHome('home')}
            className="inline-flex items-center gap-2 text-xs tracking-[0.16em] text-white/70 hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded-sm py-1"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>BACK TO NEXBOT HOME</span>
          </button>
        </motion.div>

        {/* Editorial Page Header */}
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="pb-12 sm:pb-16 border-b border-white/15"
        >
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs tracking-[0.18em] text-[hsl(var(--muted-foreground))] font-medium">
            <span>LEGAL &amp; PRIVACY</span>
            <span aria-hidden="true">·</span>
            <span>EFFECTIVE DATE: 17 NOVEMBER 2026</span>
            <span aria-hidden="true">·</span>
            <span>LAST UPDATED: 17 NOVEMBER 2026</span>
          </div>

          <h1
            className="mt-5 font-display text-5xl sm:text-6xl md:text-7xl lg:text-[84px] font-normal leading-[0.98] tracking-[-0.02em] text-white max-w-4xl"
            style={{ textWrap: 'balance' }}
          >
            Privacy{' '}
            <span className="italic text-white/72">Policy</span>
          </h1>

          <p className="mt-6 text-base sm:text-lg text-[hsl(var(--muted-foreground))] max-w-2xl leading-relaxed">
            How Nexbot Solutions collects, processes, shares, and protects
            personal and business information across our websites, digital
            services, creative productions, and automation solutions.
          </p>
        </motion.header>

        {/* Main 2-Column Editorial Layout: Sticky Index + Full Policy Prose */}
        <div className="pt-12 sm:pt-16 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Desktop Sticky Table of Contents */}
          <aside
            aria-label="Privacy Policy Sections"
            className="hidden lg:block lg:col-span-4 sticky top-28"
          >
            <div className="border-t border-white/15 pt-5">
              <div className="text-xs tracking-[0.18em] text-white/50 mb-4">
                CONTENTS
              </div>
              <nav className="flex flex-col space-y-2">
                {POLICY_TOC.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => scrollToClause(e, item.id)}
                    className="text-sm text-[hsl(var(--muted-foreground))] hover:text-white transition-colors py-0.5 tabular-nums"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          {/* Policy Document Body */}
          <div className="lg:col-span-8 space-y-14 sm:space-y-16 text-[15px] sm:text-base text-white/80 leading-[1.75]">
            {/* 1. Introduction */}
            <section id="pp-1" className="scroll-mt-28 space-y-4">
              <h2 className="font-display text-3xl sm:text-4xl font-normal text-white tracking-tight">
                1. Introduction
              </h2>
              <p>
                Welcome to Nexbot Solutions (&ldquo;Nexbot&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;).
              </p>
              <p>
                At Nexbot Solutions, we provide digital services, technology
                solutions, creative services and business automation tools to
                help businesses grow and operate more efficiently.
              </p>
              <p>
                We respect your privacy and are committed to protecting the
                personal and business information you share with us.
              </p>
              <p>
                This Privacy Policy explains what information we collect, how we
                use it, when we share it, and how we protect it when you visit
                our website, contact us, purchase our services or use our
                digital solutions.
              </p>
              <p className="text-white/90">
                By using our website or services, you acknowledge this Privacy
                Policy.
              </p>
            </section>

            {/* 2. Services Covered by This Policy */}
            <section
              id="pp-2"
              className="scroll-mt-28 pt-10 border-t border-white/10 space-y-6"
            >
              <h2 className="font-display text-3xl sm:text-4xl font-normal text-white tracking-tight">
                2. Services Covered by This Policy
              </h2>
              <p>
                This Privacy Policy applies to all services provided by Nexbot
                Solutions, including:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8 pt-2">
                <div className="space-y-2.5">
                  <h3 className="font-display text-2xl text-white font-normal">
                    A. Website Development
                  </h3>
                  <ul className="space-y-1.5 text-sm sm:text-[15px] text-[hsl(var(--muted-foreground))] list-disc pl-5">
                    <li>Business and corporate websites.</li>
                    <li>Landing pages and lead-generation websites.</li>
                    <li>E-commerce websites.</li>
                    <li>Shopify and online store solutions.</li>
                    <li>Website redesign and maintenance.</li>
                    <li>Domain, hosting and technical setup assistance.</li>
                  </ul>
                </div>

                <div className="space-y-2.5">
                  <h3 className="font-display text-2xl text-white font-normal">
                    B. Social Media Management
                  </h3>
                  <ul className="space-y-1.5 text-sm sm:text-[15px] text-[hsl(var(--muted-foreground))] list-disc pl-5">
                    <li>Instagram and Facebook account management.</li>
                    <li>Social media content planning.</li>
                    <li>Content scheduling and publishing.</li>
                    <li>Profile optimisation.</li>
                    <li>Social media strategy and reporting.</li>
                  </ul>
                </div>

                <div className="space-y-2.5">
                  <h3 className="font-display text-2xl text-white font-normal">
                    C. Video Production &amp; Creative Content
                  </h3>
                  <ul className="space-y-1.5 text-sm sm:text-[15px] text-[hsl(var(--muted-foreground))] list-disc pl-5">
                    <li>Promotional videos and reels.</li>
                    <li>Professional model-based video shoots.</li>
                    <li>Product photography and editing.</li>
                    <li>Graphic design and promotional posters.</li>
                    <li>AI-assisted video and image production.</li>
                    <li>Brand identity and visual presentation.</li>
                  </ul>
                </div>

                <div className="space-y-2.5">
                  <h3 className="font-display text-2xl text-white font-normal">
                    D. Digital Marketing &amp; Advertising
                  </h3>
                  <ul className="space-y-1.5 text-sm sm:text-[15px] text-[hsl(var(--muted-foreground))] list-disc pl-5">
                    <li>Meta Ads campaign management.</li>
                    <li>Facebook and Instagram advertising.</li>
                    <li>Lead generation campaigns.</li>
                    <li>Website traffic and conversion campaigns.</li>
                    <li>Brand awareness campaigns.</li>
                    <li>Audience research and campaign optimisation.</li>
                    <li>Advertising performance reporting.</li>
                  </ul>
                </div>

                <div className="space-y-2.5">
                  <h3 className="font-display text-2xl text-white font-normal">
                    E. WhatsApp Business Solutions
                  </h3>
                  <ul className="space-y-1.5 text-sm sm:text-[15px] text-[hsl(var(--muted-foreground))] list-disc pl-5">
                    <li>WhatsApp Business API integration.</li>
                    <li>Automated customer communication.</li>
                    <li>WhatsApp enquiry systems.</li>
                    <li>Appointment and booking automation.</li>
                    <li>Customer notifications.</li>
                    <li>Business messaging workflows.</li>
                  </ul>
                </div>

                <div className="space-y-2.5">
                  <h3 className="font-display text-2xl text-white font-normal">
                    F. AI &amp; Business Automation
                  </h3>
                  <ul className="space-y-1.5 text-sm sm:text-[15px] text-[hsl(var(--muted-foreground))] list-disc pl-5">
                    <li>AI-powered chatbots.</li>
                    <li>Automated customer support.</li>
                    <li>AI-based business assistants.</li>
                    <li>Workflow automation.</li>
                    <li>Lead management systems.</li>
                    <li>Business process automation.</li>
                    <li>Integration with third-party applications and services.</li>
                  </ul>
                </div>

                <div className="space-y-2.5">
                  <h3 className="font-display text-2xl text-white font-normal">
                    G. Digital Business Solutions
                  </h3>
                  <ul className="space-y-1.5 text-sm sm:text-[15px] text-[hsl(var(--muted-foreground))] list-disc pl-5">
                    <li>QR-based digital menus.</li>
                    <li>Digital product catalogues.</li>
                    <li>Custom web applications.</li>
                    <li>Business dashboards.</li>
                    <li>SaaS platforms and subscription-based software.</li>
                    <li>Custom digital tools and integrations.</li>
                  </ul>
                </div>

                <div className="space-y-2.5">
                  <h3 className="font-display text-2xl text-white font-normal">
                    H. Technical Support &amp; Consultation
                  </h3>
                  <ul className="space-y-1.5 text-sm sm:text-[15px] text-[hsl(var(--muted-foreground))] list-disc pl-5">
                    <li>Website maintenance.</li>
                    <li>Technical troubleshooting.</li>
                    <li>Digital strategy consultation.</li>
                    <li>Software configuration.</li>
                    <li>Third-party service integration.</li>
                    <li>Ongoing technical assistance.</li>
                  </ul>
                </div>
              </div>

              <p className="pt-2 text-sm text-[hsl(var(--muted-foreground))] italic">
                Not every service is necessarily available to every customer.
                Services are provided according to the agreed project scope.
              </p>
            </section>

            {/* 3. Information We Collect */}
            <section
              id="pp-3"
              className="scroll-mt-28 pt-10 border-t border-white/10 space-y-6"
            >
              <h2 className="font-display text-3xl sm:text-4xl font-normal text-white tracking-tight">
                3. Information We Collect
              </h2>
              <p>We may collect the following categories of information:</p>

              <div className="space-y-6">
                <div className="space-y-2">
                  <h3 className="font-display text-2xl text-white font-normal">
                    Personal Information
                  </h3>
                  <ul className="space-y-1.5 text-[hsl(var(--muted-foreground))] list-disc pl-5">
                    <li>Full name.</li>
                    <li>Phone number.</li>
                    <li>Email address.</li>
                    <li>Business or company name.</li>
                    <li>Location or city.</li>
                    <li>Contact and enquiry details.</li>
                  </ul>
                </div>

                <div className="space-y-2">
                  <h3 className="font-display text-2xl text-white font-normal">
                    Business Information
                  </h3>
                  <ul className="space-y-1.5 text-[hsl(var(--muted-foreground))] list-disc pl-5">
                    <li>Business descriptions.</li>
                    <li>Products and services information.</li>
                    <li>Business images, videos and logos.</li>
                    <li>Website and social media links.</li>
                    <li>Advertising requirements.</li>
                    <li>Business goals and target audiences.</li>
                    <li>Information necessary to deliver requested services.</li>
                  </ul>
                </div>

                <div className="space-y-2">
                  <h3 className="font-display text-2xl text-white font-normal">
                    Account &amp; Platform Information
                  </h3>
                  <p className="text-[hsl(var(--muted-foreground))]">
                    When providing services that require access to third-party
                    platforms, we may receive or process information such as:
                  </p>
                  <ul className="space-y-1.5 text-[hsl(var(--muted-foreground))] list-disc pl-5">
                    <li>Facebook and Instagram business account details.</li>
                    <li>Meta Business account information.</li>
                    <li>WhatsApp Business account information.</li>
                    <li>Business phone numbers.</li>
                    <li>Advertising account information.</li>
                    <li>Page permissions and access credentials or tokens.</li>
                    <li>Customer enquiries and communication data.</li>
                  </ul>
                  <p className="text-sm text-white/80 pt-1">
                    We only request information and permissions necessary to
                    provide the agreed services.
                  </p>
                </div>

                <div className="space-y-2">
                  <h3 className="font-display text-2xl text-white font-normal">
                    Technical Information
                  </h3>
                  <p className="text-[hsl(var(--muted-foreground))]">
                    When you visit our website, certain technical information
                    may be collected automatically, depending on the website
                    configuration and services used.
                  </p>
                  <p className="text-[hsl(var(--muted-foreground))]">
                    This may include:
                  </p>
                  <ul className="space-y-1.5 text-[hsl(var(--muted-foreground))] list-disc pl-5">
                    <li>IP address.</li>
                    <li>Browser type.</li>
                    <li>Device information.</li>
                    <li>Operating system.</li>
                    <li>Pages visited.</li>
                    <li>Website usage information.</li>
                    <li>Cookies and similar technologies, where enabled.</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* 4. How We Use Your Information */}
            <section
              id="pp-4"
              className="scroll-mt-28 pt-10 border-t border-white/10 space-y-4"
            >
              <h2 className="font-display text-3xl sm:text-4xl font-normal text-white tracking-tight">
                4. How We Use Your Information
              </h2>
              <p>
                We use collected information for legitimate business purposes,
                including:
              </p>
              <ol className="space-y-2 text-[hsl(var(--muted-foreground))] list-decimal pl-5 tabular-nums">
                <li>Responding to enquiries and customer requests.</li>
                <li>Preparing project proposals and quotations.</li>
                <li>Delivering website development and digital services.</li>
                <li>Managing advertising campaigns.</li>
                <li>Creating and publishing approved marketing content.</li>
                <li>Setting up WhatsApp automation and communication systems.</li>
                <li>Configuring AI chatbots and business workflows.</li>
                <li>Providing technical support and maintenance.</li>
                <li>Managing customer relationships and project communication.</li>
                <li>Processing invoices and service payments.</li>
                <li>Improving our website, products and services.</li>
                <li>Preventing fraud, misuse and unauthorised access.</li>
                <li>Complying with applicable legal requirements.</li>
              </ol>
              <p className="pt-2 text-white/90">
                We do not use customer information for unrelated purposes without
                an appropriate legal basis.
              </p>
            </section>

            {/* 5. Social Media & Advertising Data */}
            <section
              id="pp-5"
              className="scroll-mt-28 pt-10 border-t border-white/10 space-y-4"
            >
              <h2 className="font-display text-3xl sm:text-4xl font-normal text-white tracking-tight">
                5. Social Media &amp; Advertising Data
              </h2>
              <p>
                When customers hire Nexbot for social media management or
                advertising services, they may provide access to their Meta
                Business Suite, Facebook Pages, Instagram accounts and
                advertising accounts.
              </p>
              <p>We may process information such as:</p>
              <ul className="space-y-1.5 text-[hsl(var(--muted-foreground))] list-disc pl-5">
                <li>Advertising campaign data.</li>
                <li>Audience and targeting information.</li>
                <li>Ad performance statistics.</li>
                <li>Lead form submissions.</li>
                <li>Campaign budgets.</li>
                <li>Creative assets.</li>
                <li>Business account information.</li>
              </ul>
              <p>
                This information is used exclusively for the agreed marketing
                and advertising activities.
              </p>
              <p>
                Nexbot does not own the customer&apos;s advertising accounts or
                business assets.
              </p>
              <p className="text-[hsl(var(--muted-foreground))]">
                Customers remain responsible for their account ownership,
                advertising permissions, business information and compliance
                with the policies of the relevant platforms.
              </p>
            </section>

            {/* 6. WhatsApp Business API & Automation */}
            <section
              id="pp-6"
              className="scroll-mt-28 pt-10 border-t border-white/10 space-y-4"
            >
              <h2 className="font-display text-3xl sm:text-4xl font-normal text-white tracking-tight">
                6. WhatsApp Business API &amp; Automation
              </h2>
              <p>
                For WhatsApp Business integration and automation services, we
                may process:
              </p>
              <ul className="space-y-1.5 text-[hsl(var(--muted-foreground))] list-disc pl-5">
                <li>Business WhatsApp phone numbers.</li>
                <li>Business profile information.</li>
                <li>Message templates.</li>
                <li>Customer messages and enquiries.</li>
                <li>Message delivery information.</li>
                <li>Automation workflow data.</li>
                <li>Information required to configure and operate the integration.</li>
              </ul>
              <p>
                Depending on the project, data may be processed through
                Meta&apos;s WhatsApp Business Platform and other authorised
                technology providers.
              </p>
              <p>
                We use this information to configure, operate and maintain the
                requested WhatsApp services.
              </p>
              <p>
                Nexbot does not claim ownership of customer conversations or
                business data belonging to its clients.
              </p>
              <p className="text-[hsl(var(--muted-foreground))]">
                Businesses using our WhatsApp solutions are responsible for
                obtaining appropriate consent and providing necessary privacy
                disclosures to their customers.
              </p>
            </section>

            {/* 7. AI Services & Automated Systems */}
            <section
              id="pp-7"
              className="scroll-mt-28 pt-10 border-t border-white/10 space-y-4"
            >
              <h2 className="font-display text-3xl sm:text-4xl font-normal text-white tracking-tight">
                7. AI Services &amp; Automated Systems
              </h2>
              <p>
                Some of our services use artificial intelligence and third-party
                AI technologies.
              </p>
              <p>These may include:</p>
              <ul className="space-y-1.5 text-[hsl(var(--muted-foreground))] list-disc pl-5">
                <li>AI chatbots.</li>
                <li>Automated customer support.</li>
                <li>AI-assisted content creation.</li>
                <li>Business workflow automation.</li>
                <li>Automated enquiry handling.</li>
                <li>Data processing and information retrieval.</li>
              </ul>
              <p>
                Information provided to these systems may be processed by
                third-party technology providers, depending on the configuration
                of the service.
              </p>
              <p>
                We take reasonable steps to ensure that information is used only
                for the intended service.
              </p>
              <p className="text-[hsl(var(--muted-foreground))]">
                AI-generated responses may occasionally contain inaccuracies.
                Businesses should review important customer-facing information
                before relying on it.
              </p>
            </section>

            {/* 8. Website & E-commerce Information */}
            <section
              id="pp-8"
              className="scroll-mt-28 pt-10 border-t border-white/10 space-y-4"
            >
              <h2 className="font-display text-3xl sm:text-4xl font-normal text-white tracking-tight">
                8. Website &amp; E-commerce Information
              </h2>
              <p>
                When developing or maintaining websites and e-commerce
                platforms, we may handle information necessary for the project,
                including:
              </p>
              <ul className="space-y-1.5 text-[hsl(var(--muted-foreground))] list-disc pl-5">
                <li>Product catalogues.</li>
                <li>Customer enquiry details.</li>
                <li>Order information.</li>
                <li>Shipping information.</li>
                <li>Website account information.</li>
                <li>Payment integration configuration.</li>
                <li>Website analytics and performance data.</li>
              </ul>
              <p>
                Where payment gateways are integrated, payments are generally
                processed by the relevant payment service provider.
              </p>
              <p>
                Nexbot does not directly store customers&apos; complete debit or
                credit card details unless a separately agreed and appropriately
                secured system specifically requires such processing.
              </p>
              <p className="text-[hsl(var(--muted-foreground))]">
                Payment processing, refunds and transaction security are also
                governed by the relevant payment provider&apos;s terms and
                privacy policy.
              </p>
            </section>

            {/* 9. Sharing of Information */}
            <section
              id="pp-9"
              className="scroll-mt-28 pt-10 border-t border-white/10 space-y-4"
            >
              <h2 className="font-display text-3xl sm:text-4xl font-normal text-white tracking-tight">
                9. Sharing of Information
              </h2>
              <p className="text-white/95">
                We do not sell or rent personal information to third parties.
              </p>
              <p>
                However, information may be shared with authorised third parties
                when necessary to deliver our services.
              </p>
              <p>These may include:</p>
              <ul className="space-y-1.5 text-[hsl(var(--muted-foreground))] list-disc pl-5">
                <li>Meta Platforms and WhatsApp.</li>
                <li>Website hosting providers.</li>
                <li>Domain registrars.</li>
                <li>Cloud storage providers.</li>
                <li>Payment gateway providers.</li>
                <li>AI technology providers.</li>
                <li>Automation platforms.</li>
                <li>Analytics providers.</li>
                <li>Software and API integration partners.</li>
              </ul>
              <p>
                Information may also be disclosed where required by applicable
                law, regulation or a valid legal request.
              </p>
              <p className="text-[hsl(var(--muted-foreground))]">
                Third-party providers operate under their own terms, privacy
                policies and security practices.
              </p>
            </section>

            {/* 10. Data Security */}
            <section
              id="pp-10"
              className="scroll-mt-28 pt-10 border-t border-white/10 space-y-4"
            >
              <h2 className="font-display text-3xl sm:text-4xl font-normal text-white tracking-tight">
                10. Data Security
              </h2>
              <p>
                We take reasonable technical and organisational measures to
                protect personal and business information against:
              </p>
              <ul className="space-y-1.5 text-[hsl(var(--muted-foreground))] list-disc pl-5">
                <li>Unauthorised access.</li>
                <li>Accidental loss.</li>
                <li>Misuse.</li>
                <li>Unauthorised disclosure.</li>
                <li>Alteration or destruction.</li>
              </ul>
              <p>
                Access to customer information is restricted to authorised
                individuals who need it to deliver the relevant services.
              </p>
              <p className="text-[hsl(var(--muted-foreground))]">
                However, no online platform or electronic storage method can
                guarantee absolute security.
              </p>
            </section>

            {/* 11. Data Retention */}
            <section
              id="pp-11"
              className="scroll-mt-28 pt-10 border-t border-white/10 space-y-4"
            >
              <h2 className="font-display text-3xl sm:text-4xl font-normal text-white tracking-tight">
                11. Data Retention
              </h2>
              <p>
                We retain personal and business information only for as long as
                reasonably necessary to:
              </p>
              <ul className="space-y-1.5 text-[hsl(var(--muted-foreground))] list-disc pl-5">
                <li>Deliver requested services.</li>
                <li>Maintain customer relationships.</li>
                <li>Provide ongoing technical support.</li>
                <li>Fulfil contractual obligations.</li>
                <li>Maintain financial and business records.</li>
                <li>Meet applicable legal requirements.</li>
              </ul>
              <p>
                When information is no longer required, we take reasonable
                steps to delete or securely dispose of it, subject to applicable
                retention obligations.
              </p>
              <p className="text-[hsl(var(--muted-foreground))]">
                Customers may request deletion of information, subject to legal,
                contractual and technical limitations.
              </p>
            </section>

            {/* 12. Cookies & Website Analytics */}
            <section
              id="pp-12"
              className="scroll-mt-28 pt-10 border-t border-white/10 space-y-4"
            >
              <h2 className="font-display text-3xl sm:text-4xl font-normal text-white tracking-tight">
                12. Cookies &amp; Website Analytics
              </h2>
              <p>
                Our website may use cookies and similar technologies to:
              </p>
              <ul className="space-y-1.5 text-[hsl(var(--muted-foreground))] list-disc pl-5">
                <li>Improve website functionality.</li>
                <li>Understand visitor behaviour.</li>
                <li>Measure website performance.</li>
                <li>Improve user experience.</li>
                <li>Analyse traffic and engagement.</li>
              </ul>
              <p>
                You can manage or disable cookies through your browser settings.
              </p>
              <p className="text-[hsl(var(--muted-foreground))]">
                Disabling certain cookies may affect some website functionality.
              </p>
            </section>

            {/* 13. Third-Party Websites & Platforms */}
            <section
              id="pp-13"
              className="scroll-mt-28 pt-10 border-t border-white/10 space-y-4"
            >
              <h2 className="font-display text-3xl sm:text-4xl font-normal text-white tracking-tight">
                13. Third-Party Websites &amp; Platforms
              </h2>
              <p>
                Our website and services may contain links to third-party
                websites, applications and platforms.
              </p>
              <p>
                These may include Meta, WhatsApp, payment providers, hosting
                providers and other technology services.
              </p>
              <p>
                We do not control the privacy practices of these external
                services.
              </p>
              <p className="text-[hsl(var(--muted-foreground))]">
                Users should review the privacy policies of the relevant
                third-party providers before using their services.
              </p>
            </section>

            {/* 14. Customer Responsibilities */}
            <section
              id="pp-14"
              className="scroll-mt-28 pt-10 border-t border-white/10 space-y-4"
            >
              <h2 className="font-display text-3xl sm:text-4xl font-normal text-white tracking-tight">
                14. Customer Responsibilities
              </h2>
              <p>Customers using Nexbot services agree to:</p>
              <ul className="space-y-1.5 text-[hsl(var(--muted-foreground))] list-disc pl-5">
                <li>Provide accurate business and account information.</li>
                <li>
                  Obtain necessary permissions before sharing third-party
                  information.
                </li>
                <li>
                  Obtain appropriate consent before collecting or messaging
                  their customers.
                </li>
                <li>
                  Follow applicable privacy, advertising and platform policies.
                </li>
                <li>Maintain the security of their own business accounts.</li>
                <li>
                  Avoid sharing unnecessary sensitive personal information.
                </li>
              </ul>
              <p>
                Customers remain responsible for the information they collect
                directly from their own customers through websites, advertising
                campaigns, chatbots and communication systems.
              </p>
              <p className="text-[hsl(var(--muted-foreground))]">
                Where Nexbot processes such information on behalf of a customer,
                the processing will be subject to the agreed service scope and
                applicable contractual and legal requirements.
              </p>
            </section>

            {/* 15. Your Privacy Rights */}
            <section
              id="pp-15"
              className="scroll-mt-28 pt-10 border-t border-white/10 space-y-4"
            >
              <h2 className="font-display text-3xl sm:text-4xl font-normal text-white tracking-tight">
                15. Your Privacy Rights
              </h2>
              <p>Depending on applicable law, you may have the right to:</p>
              <ul className="space-y-1.5 text-[hsl(var(--muted-foreground))] list-disc pl-5">
                <li>Request access to your personal information.</li>
                <li>Request correction of inaccurate information.</li>
                <li>Request deletion of personal information.</li>
                <li>Withdraw consent where processing is based on consent.</li>
                <li>
                  Raise concerns regarding how your information is handled.
                </li>
                <li>Submit a privacy-related complaint.</li>
              </ul>
              <p>
                To exercise these rights, contact us using the details provided
                below.
              </p>
              <p className="text-[hsl(var(--muted-foreground))]">
                We may need to verify your identity before processing certain
                requests.
              </p>
            </section>

            {/* 16. Children's Privacy */}
            <section
              id="pp-16"
              className="scroll-mt-28 pt-10 border-t border-white/10 space-y-4"
            >
              <h2 className="font-display text-3xl sm:text-4xl font-normal text-white tracking-tight">
                16. Children&apos;s Privacy
              </h2>
              <p>
                Our services are primarily intended for businesses and
                individuals aged 18 or above.
              </p>
              <p>
                We do not knowingly collect personal information from children
                for independent commercial purposes.
              </p>
              <p className="text-[hsl(var(--muted-foreground))]">
                If you believe a child has provided personal information to us
                without appropriate authorisation, please contact us so we can
                review the matter.
              </p>
            </section>

            {/* 17. International Data Processing */}
            <section
              id="pp-17"
              className="scroll-mt-28 pt-10 border-t border-white/10 space-y-4"
            >
              <h2 className="font-display text-3xl sm:text-4xl font-normal text-white tracking-tight">
                17. International Data Processing
              </h2>
              <p>
                Some third-party services used by Nexbot may process or store
                information on servers located outside India.
              </p>
              <p className="text-[hsl(var(--muted-foreground))]">
                Where applicable, we take reasonable steps to ensure that such
                processing is carried out in accordance with applicable data
                protection requirements.
              </p>
            </section>

            {/* 18. Changes to This Privacy Policy */}
            <section
              id="pp-18"
              className="scroll-mt-28 pt-10 border-t border-white/10 space-y-4"
            >
              <h2 className="font-display text-3xl sm:text-4xl font-normal text-white tracking-tight">
                18. Changes to This Privacy Policy
              </h2>
              <p>We may update this Privacy Policy from time to time to reflect:</p>
              <ul className="space-y-1.5 text-[hsl(var(--muted-foreground))] list-disc pl-5">
                <li>New services and products.</li>
                <li>Changes in technology.</li>
                <li>Changes in our business practices.</li>
                <li>Changes in applicable laws and regulations.</li>
              </ul>
              <p className="text-[hsl(var(--muted-foreground))]">
                Updated versions will be published on this page with a revised
                Last Updated date.
              </p>
            </section>

            {/* 19. Contact Us */}
            <section
              id="pp-19"
              className="scroll-mt-28 pt-10 border-t border-white/10 space-y-6"
            >
              <h2 className="font-display text-3xl sm:text-4xl font-normal text-white tracking-tight">
                19. Contact Us
              </h2>
              <p>
                For questions, concerns, requests or complaints relating to this
                Privacy Policy, contact:
              </p>

              <div className="liquid-glass rounded-2xl p-6 sm:p-8 space-y-5">
                <div className="font-display text-3xl text-white">
                  Nexbot Solutions
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-white/10 text-sm">
                  <div className="space-y-1">
                    <div className="text-xs tracking-[0.16em] text-white/50">
                      WEBSITE
                    </div>
                    <a
                      href="https://nexbot.site"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-white hover:text-white/80 transition-colors"
                    >
                      <Globe className="h-3.5 w-3.5 text-white/60" />
                      <span>https://nexbot.site</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-white/50" />
                    </a>
                  </div>

                  <div className="space-y-1">
                    <div className="text-xs tracking-[0.16em] text-white/50">
                      PHONE / WHATSAPP
                    </div>
                    <a
                      href="tel:+919313409030"
                      className="inline-flex items-center gap-1.5 text-white hover:text-white/80 transition-colors tabular-nums"
                    >
                      <Phone className="h-3.5 w-3.5 text-white/60" />
                      <span>+91 93134 09030</span>
                    </a>
                  </div>
                </div>

                <p className="text-sm text-[hsl(var(--muted-foreground))] pt-1">
                  You can also contact us through the contact section of our
                  website. We will review and respond to privacy-related
                  enquiries within a reasonable period and in accordance with
                  applicable law.
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <Button
                    variant="default"
                    onClick={() => onBackHome('contact')}
                  >
                    <span>Go to Contact Section</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="glass"
                    onClick={() => onBackHome('home')}
                  >
                    <ArrowLeft className="h-4 w-4" />
                    <span>Return to Home</span>
                  </Button>
                </div>
              </div>

              <div className="pt-6 border-t border-white/10 text-xs text-[hsl(var(--muted-foreground))]">
                &copy; 2026 Nexbot Solutions. All Rights Reserved.
              </div>
            </section>
          </div>
        </div>
      </div>
    </article>
  );
};
