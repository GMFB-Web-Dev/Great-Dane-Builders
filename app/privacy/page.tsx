import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { pageMetadata, siteOrigin } from "@/lib/seo";
import { contact } from "@/lib/site-data";

export const metadata = pageMetadata("/privacy");

export default function PrivacyPage() {
  return (
    <main className="legal-page">
      <Header />
      <article>
        <h1>Privacy Policy</h1>
        <p>Last updated <time dateTime="2026-12-22">22 December 2026</time></p>
        <p>
          Great Dane Builders Limited operates <a href={siteOrigin}>www.gdb.co.nz</a> from
          Auckland, New Zealand. This policy explains how we collect, use, share and
          protect personal information when you visit our website or contact us about
          building work.
        </p>

        <h2>Information we collect</h2>
        <p>
          Our enquiry form asks for your name, email address, the service you’re
          interested in and your message. We need these details to receive and respond
          to your enquiry through the form. You can also contact us by email or phone.
          In those conversations, you may share your phone number, property address or
          other details about your project.
        </p>
        <p>
          When you visit the site, our hosting provider may receive technical details
          such as your IP address, browser type, the pages requested and diagnostic
          information.
        </p>

        <h2>How we use your information</h2>
        <ul>
          <li>Respond to enquiries and discuss your plans for the property.</li>
          <li>Arrange site visits, prepare quotes and communicate about your project.</li>
          <li>Provide and coordinate the building services you request.</li>
          <li>Operate, secure and troubleshoot the website and enquiry form.</li>
          <li>Keep business records and meet our legal obligations.</li>
        </ul>

        <h2>Cookies and Google services</h2>
        <p>
          The website uses Google Tag Manager to manage scripts known as tags. When a
          measurement tag is enabled, it may use cookies or similar technologies to
          collect information such as pages viewed and interactions with the site.
        </p>
        <p>
          When an embedded Google Map loads, your browser connects to Google. Google may
          receive information such as your IP address and the page you’re viewing, and
          may set or read cookies.{" "}
          <a href="https://policies.google.com/technologies/partner-sites">
            How Google uses information from websites that use its services
          </a>.
        </p>
        <p>
          You can block or delete cookies in your browser settings. This may affect how
          embedded features work.
        </p>

        <h2>Who we share information with</h2>
        <p>
          Our team handles your enquiries. We use Vercel to host the website and Resend
          to deliver completed enquiry forms to our team by email.
        </p>
        <p>
          For work you ask us to quote for or manage, we may share relevant property and
          project details with the tradespeople involved. We may also share information
          with your permission or when the law requires or allows it.
        </p>
        <p>
          Some of our service providers may process or store information outside New
          Zealand. We remain responsible for information they handle on our behalf and
          apply the safeguards required by the Privacy Act 2020 when we disclose personal
          information overseas.
        </p>

        <h2>Retention and security</h2>
        <p>
          We keep personal information for as long as we need it to handle your enquiry
          or project, keep required business records or resolve disputes. We take
          reasonable steps to protect it from loss, misuse and unauthorised access,
          use or disclosure.
        </p>

        <h2>Your privacy rights</h2>
        <p>
          Under New Zealand’s Privacy Act 2020, you can ask for access to the personal
          information we hold about you and request a correction. If we decline a
          correction, you can ask us to attach your statement of correction to the
          information. We may ask you to verify your identity before responding to a
          request.
        </p>
        <p>
          Please contact us first if you have a privacy concern. If we can’t resolve it,
          you can raise it with the{" "}
          <a href="https://www.privacy.org.nz/your-rights/making-a-complaint-to-the-privacy-commissioner/">
            Office of the Privacy Commissioner
          </a>.
        </p>

        <h2>Links to other websites</h2>
        <p>
          Our site links to services such as Google Reviews and social media. When you
          follow one of those links, the other service’s privacy policy applies to the
          information it collects.
        </p>

        <h2>Changes to this policy</h2>
        <p>We’ll publish updates on this page and revise the date above.</p>

        <h2>Contact us</h2>
        <p>For privacy questions, requests or complaints, contact Great Dane Builders Limited.</p>
        <address>
          <a href={"mailto:" + contact.email}>{contact.email}</a>
          <br />
          <a href={contact.phoneHref}>{contact.phoneDisplay}</a>
          <br />
          Registered office at {contact.address}, New Zealand
        </address>
      </article>
      <Footer />
    </main>
  );
}
