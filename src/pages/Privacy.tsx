import { Layout } from '@/components/layout/Layout';
import { usePageTitle } from '@/hooks/usePageTitle';
import { business, businessAddress } from '@/lib/business';

const mailLink = (
  <a href={`mailto:${business.email}`} className="text-primary underline underline-offset-2">
    {business.email}
  </a>
);

const h2 = 'text-2xl font-semibold text-foreground mb-4';
const ul = 'list-disc list-inside space-y-2 ml-4';

export default function Privacy() {
  usePageTitle('Privacy Policy | NextDeveloper');

  return (
    <Layout>
      <div className="container mx-auto px-4 py-16 min-h-screen">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold mb-2 glow-text">Privacy Policy</h1>
          <p className="text-sm text-muted-foreground mb-8">Last updated: 3 December 2026</p>

          <div className="space-y-8 text-muted-foreground">
            <p>
              {business.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) is based at {businessAddress}. Contact: {mailLink},{' '}
              <a href={business.phoneHref} className="text-primary underline underline-offset-2">
                {business.phoneDisplay}
              </a>
              . This policy explains what we collect on nextdeveloper.in and why.
            </p>

            <section>
              <h2 className={h2}>1. What we collect</h2>
              <ul className={ul}>
                <li>
                  <strong className="text-foreground">Account details:</strong> your name and email address when you
                  create an account, your profile picture if you sign in with Google, and your sign-in method (email
                  and password, or Google).
                </li>
                <li>
                  <strong className="text-foreground">Orders and membership:</strong> what you buy or subscribe to,
                  the amount, date and payment status, and the payment reference from our payment provider. At
                  checkout you also enter a name and a mobile number. The mobile number is sent to Razorpay for the
                  payment and is not stored in our database. When a payment succeeds we also get a Telegram
                  notification that shows your name, mobile number, product, amount and payment reference, and for
                  products delivered through Telegram the confirmation page opens a chat with us with the same
                  details filled in. <strong className="text-foreground">We do not see or store your card or UPI
                  details.</strong>
                </li>
                <li>
                  <strong className="text-foreground">Support payments:</strong> the amount, whether it is monthly,
                  and the name, email address and message you enter on the Support page.
                </li>
                <li>
                  <strong className="text-foreground">Newsletter:</strong> your email address, if you subscribe.
                </li>
                <li>
                  <strong className="text-foreground">Messages:</strong> your name, email address, project type,
                  budget range and message when you send an inquiry from the Services page, and anything you write
                  to us by email.
                </li>
                <li>
                  <strong className="text-foreground">Reviews:</strong> the name, rating and comment you post on an AI
                  product page. These are shown publicly.
                </li>
                <li>
                  <strong className="text-foreground">Technical data:</strong> our host and the services below may keep
                  ordinary server logs (such as IP address and browser type) for security and to run the site. We do
                  not use analytics or advertising trackers.
                </li>
              </ul>
            </section>

            <section>
              <h2 className={h2}>2. Why we use it</h2>
              <p>
                To run your account, deliver what you bought, take payments, answer your questions, prevent misuse and
                improve the site. We send newsletter emails only to people who subscribed. To stop them, write to{' '}
                {mailLink}.
              </p>
            </section>

            <section>
              <h2 className={h2}>3. Who else sees it</h2>
              <p className="mb-4">
                We share data only with the services we use to run the site. They may use it only to provide those
                services. We do not sell your personal data.
              </p>
              <ul className={ul}>
                <li>
                  <strong className="text-foreground">Supabase:</strong> sign-in, our database and file storage.
                </li>
                <li>
                  <strong className="text-foreground">Google:</strong> if you choose &ldquo;Continue with Google&rdquo;,
                  Google signs you in. The site also loads its fonts from Google Fonts, so Google receives your IP
                  address when a page loads.
                </li>
                <li>
                  <strong className="text-foreground">Razorpay:</strong> payments. Razorpay&rsquo;s checkout script is
                  loaded on our pages, and Razorpay handles your payment details under its own privacy policy.
                </li>
                <li>
                  <strong className="text-foreground">Telegram:</strong> receives the payment notification and the
                  chat message described above.
                </li>
                <li>
                  <strong className="text-foreground">Resend:</strong> sends our emails, such as the newsletter welcome
                  email and inquiry messages.
                </li>
                <li>
                  <strong className="text-foreground">Vercel:</strong> hosts the website.
                </li>
              </ul>
            </section>

            <section>
              <h2 className={h2}>4. Cookies and browser storage</h2>
              <p>
                We do not set advertising or tracking cookies. Your browser&rsquo;s local storage keeps your sign-in
                session and your light or dark theme choice on your device. Razorpay&rsquo;s checkout script may set
                its own cookies for payment security.
              </p>
            </section>

            <section>
              <h2 className={h2}>5. How long we keep it</h2>
              <p>
                Account data until you ask us to delete the account. Order records for as long as Indian tax and
                accounting rules require. Newsletter data until you unsubscribe. Messages for as long as needed to answer you.
              </p>
            </section>

            <section>
              <h2 className={h2}>6. Your choices</h2>
              <p>
                You can ask us to show, correct or delete your data, or to stop newsletter emails, by writing to{' '}
                {mailLink} from the address on your account. We reply within 30 days.
              </p>
            </section>

            <section>
              <h2 className={h2}>7. Security</h2>
              <p>
                We use encrypted connections and limit who can reach the data. No system is completely secure, so keep
                your password private.
              </p>
            </section>

            <section>
              <h2 className={h2}>8. Children</h2>
              <p>The site is not meant for children under 13, and we do not knowingly collect their data.</p>
            </section>

            <section>
              <h2 className={h2}>9. Changes</h2>
              <p>
                If we change this policy we update the date above and, for important changes, tell account holders by
                email.
              </p>
            </section>

            <section>
              <h2 className={h2}>10. Grievance contact</h2>
              <p>
                {business.name}, {businessAddress}. Email: {mailLink}.
              </p>
            </section>
          </div>
        </div>
      </div>
    </Layout>
  );
}
