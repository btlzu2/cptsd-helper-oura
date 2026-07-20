import type { Metadata } from "next";

export const metadata: Metadata = { title: "Terms of Service" };

export default function TermsPage() {
  return <main className="policy">
    <p className="eyebrow">Terms of service</p>
    <h1>Terms for a personal tool.</h1>
    <p className="updated">Effective July 19, 2026</p>

    <p>CPTSD Helper is a private, noncommercial application made for a single user. By connecting an Oura account, the user authorizes the application to retrieve the selected Oura information for personal journaling and symptom-monitoring purposes.</p>

    <h2>Permitted use</h2>
    <p>The application is intended solely for the authorized user&apos;s personal use. The user is responsible for access to the user&apos;s devices, Oura account, Apple account, and any records exported or shared from the application.</p>

    <h2>No medical relationship</h2>
    <p>The application does not provide medical advice, diagnosis, treatment, monitoring by a clinician, or emergency assistance. Its observations and summaries may be incomplete or incorrect and must not be treated as a substitute for professional judgment.</p>

    <h2>Availability and accuracy</h2>
    <p>Sleep and health information depends on data supplied by Oura, Apple, connected devices, and the user. Synchronization can be delayed or unavailable. The application is provided as-is for personal use, without a guarantee that it will always be available, complete, or error-free.</p>

    <h2>Third-party services</h2>
    <p>Use of Oura, iCloud, CloudKit, and Apple platforms remains subject to those providers&apos; terms and policies. CPTSD Helper is not affiliated with or endorsed by Oura Health Oy or Apple Inc.</p>

    <h2>Disconnecting</h2>
    <p>The user may stop using the Oura connection at any time by disconnecting it in CPTSD Helper or revoking its access from Oura account settings. Existing imported records can be removed using the application&apos;s data-management tools.</p>

    <h2>Contact</h2>
    <p>Questions about these terms can be sent to <a href="mailto:rejohnsonil@gmail.com">rejohnsonil@gmail.com</a>.</p>
  </main>;
}
