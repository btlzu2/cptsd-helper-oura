import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return <main className="policy">
    <p className="eyebrow">Privacy policy</p>
    <h1>Your data is not the product.</h1>
    <p className="updated">Effective July 19, 2026</p>

    <p>CPTSD Helper is a noncommercial, single-user personal journaling and symptom-monitoring application. This policy describes its optional connection to Oura.</p>

    <h2>Information accessed</h2>
    <p>CPTSD Helper accesses Oura data only after the user explicitly authorizes access through Oura. Depending on the scopes selected during authorization, this may include sleep, daily summary, heart-rate, and blood-oxygen information. The application requests only information needed to provide personal sleep and symptom context.</p>

    <h2>Storage and security</h2>
    <p>OAuth credentials and tokens are stored in the device Keychain. Health and journaling data is stored on the user&apos;s devices and may sync through the user&apos;s private iCloud or CloudKit account. The application does not operate a health-data collection server.</p>

    <h2>No tracking or sale</h2>
    <p>This website and application use no advertising, analytics, tracking pixels, or marketing cookies. Personal and health data is not sold, rented, used for advertising, or shared with third parties. Apple and Oura process information under their own policies when their services are used.</p>

    <h2>Retention and deletion</h2>
    <p>Data remains under the user&apos;s control in the application, on the user&apos;s devices, and in the user&apos;s private iCloud or CloudKit account when sync is enabled. The user can delete local application data and synced records through the application&apos;s data-management tools. Removing the application does not automatically delete records already stored in iCloud.</p>

    <h2>Revoking Oura access</h2>
    <p>The user can disconnect Oura inside CPTSD Helper and can revoke the application&apos;s authorization from the user&apos;s Oura account settings. Disconnecting stops future retrieval. Previously imported records remain until the user deletes them.</p>

    <h2>Medical and emergency use</h2>
    <p>CPTSD Helper is not a medical device, medical advice, a diagnostic service, or an emergency service. It is a personal reflection and recordkeeping tool. Health or safety concerns should be directed to an appropriate qualified professional or local emergency service.</p>

    <h2>Changes and contact</h2>
    <p>Material changes will be reflected on this page with a revised effective date. Questions or deletion requests can be sent to <a href="mailto:rejohnsonil@gmail.com">rejohnsonil@gmail.com</a>.</p>
  </main>;
}
