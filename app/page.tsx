import Link from "next/link";

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="eyebrow">CPTSD Helper · Oura connection</div>
        <h1>Sleep context, handled with care.</h1>
        <p className="lede">
          CPTSD Helper is a private, single-user journaling and symptom-monitoring
          application. Its optional Oura connection adds sleep context to the
          user&apos;s own records—without advertising, analytics, or data brokerage.
        </p>
        <div className="pill-row" aria-label="Privacy highlights">
          <span>Single-user</span>
          <span>Noncommercial</span>
          <span>No tracking</span>
        </div>
      </section>

      <section className="content-grid" aria-label="How the connection works">
        <article className="card featured">
          <p className="card-number">01</p>
          <h2>You choose to connect</h2>
          <p>
            Oura access begins only after the user explicitly authorizes CPTSD
            Helper through Oura&apos;s secure authorization screen. Access can be
            revoked at any time.
          </p>
        </article>
        <article className="card">
          <p className="card-number">02</p>
          <h2>Your data stays yours</h2>
          <p>
            Credentials and authorization tokens are stored in the device
            Keychain. Health data is stored on the user&apos;s devices and may sync
            through the user&apos;s private iCloud or CloudKit account.
          </p>
        </article>
        <article className="card">
          <p className="card-number">03</p>
          <h2>No audience behind the curtain</h2>
          <p>
            There are no ads, analytics, cookies, or third-party data sales. The
            application is built for one person, not a marketing profile.
          </p>
        </article>
      </section>

      <section className="statement">
        <p className="eyebrow">Plain language, on purpose</p>
        <h2>A personal tool—not a medical service.</h2>
        <p>
          CPTSD Helper helps its user notice patterns and prepare better context
          for conversations with qualified clinicians. It does not diagnose,
          prescribe, replace professional care, or provide emergency services.
        </p>
        <div className="link-row">
          <Link href="/privacy">Read the privacy policy</Link>
          <Link href="/terms">Read the terms</Link>
        </div>
      </section>
    </main>
  );
}
