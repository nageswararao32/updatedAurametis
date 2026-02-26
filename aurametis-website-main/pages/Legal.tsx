import React from 'react';
import { SEO } from '../components/SEO';

interface LegalPageProps {
  type: 'privacy' | 'terms' | 'cookies';
}

export const Legal: React.FC<LegalPageProps> = ({ type }) => {
  const currentDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const getTitle = () => {
    switch (type) {
      case 'privacy':
        return 'Privacy Policy';
      case 'terms':
        return 'Terms of Service';
      case 'cookies':
        return 'Cookie Policy';
      default:
        return 'Legal';
    }
  };

  const title = getTitle();

  return (
    <div className="pt-24 pb-20 animate-in fade-in duration-500 min-h-screen bg-slate-50 dark:bg-ngt-dark">
      <SEO
        title={`${title} | AuraMetis`}
        description={`Read AuraMetis ${title}.`}
        url={`https://aurametis.com/${type}`}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 md:p-12 shadow-sm border border-slate-200 dark:border-slate-700">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-2">
            {title}
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-8">
            Last updated: {currentDate}
          </p>

          <div className="prose dark:prose-invert max-w-none text-slate-600 dark:text-slate-300">
            {type === 'privacy' && (
              <>
                <p>
                  <strong>AuraMetis Solutions</strong> (“we,” “our,” or “us”) values your
                  privacy and is committed to protecting your personal information.
                  This Privacy Policy explains how we collect, use, disclose, and
                  safeguard information when you visit our website or use our services.
                </p>

                <h3>1. Information We Collect</h3>
                <ul>
                  <li>
                    <strong>Personal Information:</strong> Name, email address,
                    phone number, company name, and information voluntarily submitted
                    through contact forms or inquiries.
                  </li>
                  <li>
                    <strong>Technical & Usage Information:</strong> IP address,
                    browser type, device information, operating system, pages visited,
                    and usage data collected via cookies or analytics tools.
                  </li>
                  <li>
                    <strong>Business & Project Information:</strong> Information shared
                    during project discussions, service engagements, or support requests.
                  </li>
                </ul>

                <h3>2. How We Use Your Information</h3>
                <ul>
                  <li>Provide and improve our services</li>
                  <li>Respond to inquiries and communicate with clients</li>
                  <li>Deliver software and AI-powered solutions</li>
                  <li>Improve website performance and user experience</li>
                  <li>Ensure security, compliance, and operational integrity</li>
                </ul>

                <p>We do not sell or rent personal information to third parties.</p>

                <h3>3. Cookies & Tracking Technologies</h3>
                <p>
                  We use cookies and similar technologies to analyze traffic, understand
                  usage patterns, and improve website functionality. You may control
                  cookies through your browser settings.
                </p>

                <h3>4. Data Sharing & Disclosure</h3>
                <ul>
                  <li>With trusted service providers under confidentiality obligations</li>
                  <li>To comply with legal or regulatory requirements</li>
                  <li>To protect our rights, systems, or users</li>
                </ul>

                <h3>5. Data Security</h3>
                <p>
                  We implement reasonable technical and organizational security measures
                  to protect information. However, no digital system is completely secure.
                </p>

                <h3>6. Data Retention</h3>
                <p>
                  Information is retained only for as long as necessary to fulfill
                  business, legal, or contractual purposes.
                </p>

                <h3>7. Your Rights</h3>
                <ul>
                  <li>Request access to your personal information</li>
                  <li>Request correction or deletion</li>
                  <li>Withdraw consent where applicable</li>
                </ul>

                <p>
                  Requests may be sent to{' '}
                  <a
                    href="mailto:contact@aurametis.com"
                    className="text-ngt-blue hover:underline"
                  >
                    contact@aurametis.com
                  </a>
                  .
                </p>

                <h3>8. Third-Party Links</h3>
                <p>
                  Our website may contain links to third-party sites. We are not
                  responsible for their privacy practices or content.
                </p>

                <h3>9. Children’s Privacy</h3>
                <p>
                  Our services are not intended for individuals under 18 years of age.
                </p>

                <h3>10. Policy Updates</h3>
                <p>
                  This Privacy Policy may be updated periodically. Updates will be posted
                  on this page.
                </p>

                <h3>11. Contact</h3>
                <p>
                  For privacy-related inquiries:{' '}
                  <a
                    href="mailto:contact@aurametis.com"
                    className="text-ngt-blue hover:underline"
                  >
                    contact@aurametis.com
                  </a>
                </p>
              </>
            )}

            {type === 'terms' && (
              <>
                <p>
                  These Terms of Service govern your access to and use of AuraMetis
                  Solutions’ website, services, and software offerings.
                </p>

                <h3>1. Acceptance of Terms</h3>
                <p>
                  By accessing or using our services, you agree to be bound by these
                  Terms. If you do not agree, please do not use our services.
                </p>

                <h3>2. Services</h3>
                <p>
                  AuraMetis provides software development, web and mobile solutions,
                  AI integration, consulting, and related technical services.
                </p>

                <h3>3. User Responsibilities</h3>
                <ul>
                  <li>Provide accurate and lawful information</li>
                  <li>Use services only for lawful purposes</li>
                  <li>Not misuse or attempt to compromise systems</li>
                </ul>

                <h3>4. Intellectual Property</h3>
                <p>
                  All website content, branding, and materials are the property of
                  AuraMetis unless otherwise stated.
                </p>

                <h3>5. Confidentiality</h3>
                <p>
                  Both parties agree to maintain confidentiality of proprietary and
                  business information exchanged during engagements.
                </p>

                <h3>6. Payments</h3>
                <p>
                  Fees, billing terms, and payment schedules are governed by separate
                  agreements or invoices.
                </p>

                <h3>7. Availability</h3>
                <p>
                  Services are provided on a best-effort basis without guarantees of
                  uninterrupted availability.
                </p>

                <h3>8. Limitation of Liability</h3>
                <p>
                  To the extent permitted by law, AuraMetis shall not be liable for
                  indirect or consequential damages.
                </p>

                <h3>9. AI Disclaimer</h3>
                <p>
                  AI-generated outputs may contain inaccuracies. Clients are responsible
                  for validating outputs before use.
                </p>

                <h3>10. Governing Law</h3>
                <p>
                  These Terms are governed by the laws of India unless otherwise agreed.
                </p>

                <h3>11. Contact</h3>
                <p>
                  Legal inquiries:{' '}
                  <a
                    href="mailto:contact@aurametis.com"
                    className="text-ngt-blue hover:underline"
                  >
                    contact@aurametis.com
                  </a>
                </p>
              </>
            )}

            {type === 'cookies' && (
              <>
                <p>
                  This Cookie Policy explains how AuraMetis Solutions uses cookies and
                  similar technologies.
                </p>

                <h3>1. What Are Cookies?</h3>
                <p>
                  Cookies are small files stored on your device to enhance website
                  functionality and performance.
                </p>

                <h3>2. Types of Cookies</h3>
                <ul>
                  <li>Strictly necessary cookies</li>
                  <li>Performance and analytics cookies</li>
                  <li>Functional preference cookies</li>
                </ul>

                <h3>3. Managing Cookies</h3>
                <p>
                  You can control or disable cookies through browser settings. Disabling
                  cookies may affect site functionality.
                </p>

                <h3>4. Updates</h3>
                <p>
                  This policy may be updated periodically and posted on this page.
                </p>
                <h3>5. Third-Party Form Processing</h3>
                <p>
                  We use trusted third-party services such as Formspree or EmailJS to process contact form submissions. These services temporarily process personal information such as name, email address, message content, and technical metadata solely for the purpose of delivering form submissions to us. We do not allow these providers to use the data for their own marketing purposes.
                </p>
                <h3>5. Contact</h3>
                <p>
                  Cookie-related questions:{' '}
                  <a
                    href="mailto:contact@aurametis.com"
                    className="text-ngt-blue hover:underline"
                  >
                    contact@aurametis.com
                  </a>
                </p>
              </>
            )}

            <div className="mt-8 pt-8 border-t border-slate-200 dark:border-slate-700">
              <p className="text-sm">
                If you have questions regarding these policies, please contact us at{' '}
                <a
                  href="mailto:contact@aurametis.com"
                  className="text-ngt-blue hover:underline"
                >
                  contact@aurametis.com
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
