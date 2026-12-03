import { Layout } from '@/components/layout/Layout';
import { usePageTitle } from '@/hooks/usePageTitle';
import { business, businessAddress } from '@/lib/business';

export default function Contact() {
  usePageTitle('Contact | NextDeveloper');

  return (
    <Layout>
      <div className="container mx-auto px-4 py-16 min-h-screen">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold mb-8 glow-text">Contact us</h1>

          <div className="space-y-8 text-muted-foreground">
            <p>
              We reply to messages within two working days (Monday to Saturday, 10:00 to 18:00 India time).
            </p>

            <address className="not-italic space-y-3">
              <p>
                <strong className="text-foreground">Email:</strong>{' '}
                <a href={`mailto:${business.email}`} className="text-primary underline underline-offset-2">
                  {business.email}
                </a>
              </p>
              <p>
                <strong className="text-foreground">Phone:</strong>{' '}
                <a href={business.phoneHref} className="text-primary underline underline-offset-2">
                  {business.phoneDisplay}
                </a>
              </p>
              <p>
                <strong className="text-foreground">Address:</strong> {business.name}, {businessAddress}
              </p>
            </address>

            <p>
              For help with an order or a membership, include the email address you used to sign up. Please do not
              send passwords, card numbers or identity documents by email or message.
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}
