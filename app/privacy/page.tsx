import React from "react";

export default function Page() {
  return (
    <div className="flex justify-center px-4 py-16">
        
      <div className="prose dark:prose-invert py-20 max-w-3xl">
      <p>Last updated: December 23, 2026</p>
        <h1>Privacy Policy</h1>

        <p>
          RewriteMate (“we”, “us”, or “our”) is committed to protecting your
          privacy. This Privacy Policy explains how we handle your information
          when you use the RewriteMate iOS and macOS applications (“the App”).
        </p>

        <p>
          In short: we keep the account and subscription details needed to give
          you what you paid for. We do not store or cache the text you write,
          your requests, or the AI replies on our servers.
        </p>

        <h2>1. Information We Store</h2>

        <h3>1.1 Account</h3>
        <p>When you sign in, we store:</p>
        <ul>
          <li>Your email address</li>
          <li>Your sign-in identifier (for example, from Sign in with Apple)</li>
          <li>Your name and profile picture, if your sign-in provider shares them</li>
        </ul>
        <p>We do not receive your Apple ID password.</p>

        <h3>1.2 Subscription and Usage Allowance</h3>
        <p>To track your plan and how much of it you have used, we store:</p>
        <ul>
          <li>Your plan, its status and renewal or expiry date</li>
          <li>Purchase records we receive from Apple through our subscription provider, or from our web payment provider</li>
          <li>How many rewrites are left in your allowance and when it was last used</li>
        </ul>
        <p>
          We never receive your full payment card number. For web purchases, our
          payment provider may share the card brand and last four digits.
        </p>

        <h3>1.3 What We Do Not Store</h3>
        <ul>
          <li>Text you type, paste, select or generate</li>
          <li>Your requests to the AI or its replies</li>
          <li>Your documents, contacts, photos or files</li>
          <li>Your location or advertising identifier (IDFA)</li>
        </ul>

        <h2>2. How We Use This Information</h2>
        <p>
          Only to sign you in, give you access to your subscription and
          allowance, send sign-in codes, prevent misuse, answer your requests and
          meet legal obligations. We do not use it for advertising or profiling.
        </p>

        <h2>3. AI Processing</h2>
        <p>
          When you ask for a rewrite, translation or other AI action, the text
          for that request is sent to an external AI provider, either through our
          server or directly from the App. Nothing is sent until you ask.
        </p>
        <ul>
          <li>Providers we use include Google, OpenAI, Anthropic and xAI.</li>
          <li>We do not store or cache the text or the reply on our servers.</li>
          <li>
            The provider handles the text under its own API terms, which may
            allow it to keep data for a limited time, for example to detect
            abuse.
          </li>
          <li>Do not submit information you are not allowed to share with such a service.</li>
        </ul>

        <h2>4. Server Logs</h2>
        <p>
          Our servers keep ordinary technical logs, such as the time and address
          of a request and errors, to keep the service working. They are not
          meant to contain your writing.
        </p>

        <h2>5. GDPR Compliance (EU/EEA Users)</h2>
        <p>RewriteMate acts as the Data Controller for minimal data collected.</p>

        <p>Under GDPR, you have the right to:</p>
        <ul>
          <li>Access your data</li>
          <li>Request deletion</li>
          <li>Request correction</li>
          <li>Request portability</li>
          <li>Restrict or object to processing</li>
          <li>Withdraw consent</li>
        </ul>

        <p>
          Because we store extremely minimal data, requests can be fulfilled
          quickly.
        </p>

        <p>To exercise your rights, contact:</p>
        <p><strong>hi@rewritemate.app</strong></p>

        <h3>Legal Basis</h3>
        <ul>
          <li>Contractual necessity</li>
          <li>Legitimate interest (fraud prevention, integrity)</li>
          <li>Legal obligation (payment compliance)</li>
        </ul>

        <h2>6. Data Sharing</h2>
        <p>
          We do not sell or rent your data. We share only what is needed with the
          services that run the App:
        </p>
        <ul>
          <li>Apple and Google (sign-in and purchases)</li>
          <li>RevenueCat and Lemon Squeezy (subscription management)</li>
          <li>Loops (sending sign-in codes by email)</li>
          <li>AI providers (the text of the request you make)</li>
          <li>Our hosting and database providers</li>
        </ul>

        <h2>7. Data Storage, Security, &amp; Transfers</h2>
        <ul>
          <li>Data is encrypted in transit (HTTPS/TLS)</li>
          <li>Account and subscription data is kept while your account is open and as long as payment or legal obligations require</li>
          <li>Any international transfers follow GDPR safeguards (e.g., SCCs)</li>
        </ul>

        <h2>8. Children’s Privacy</h2>
        <p>
          RewriteMate is not intended for children under 13. We do not knowingly
          collect data from children.
        </p>

        <h2>9. Changes to This Policy</h2>
        <p>
          We may update this Privacy Policy periodically and will update the
          date at the top.
        </p>

        <h2>10. Contact Us</h2>
        <p>
          For privacy questions or GDPR requests, contact:
        </p>
        <p>
          <strong>hi@rewritemate.app</strong><br />
        </p>
      </div>
    </div>
  );
}