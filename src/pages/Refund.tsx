import { Layout } from '@/components/layout/Layout';
import { usePageTitle } from '@/hooks/usePageTitle';
import { business, businessAddress } from '@/lib/business';

export default function Refund() {
  usePageTitle('Refund Policy | NextDeveloper');

  return (
    <Layout>
      <div className="container mx-auto px-4 py-16 min-h-screen">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold mb-8 glow-text">Refund Policy</h1>

          <p className="text-foreground mb-8">
            These terms are between you and {business.name}, {businessAddress}. Questions:{' '}
            <a href={`mailto:${business.email}`} className="text-primary underline underline-offset-2">{business.email}</a>,{' '}
            <a href={business.phoneHref} className="text-primary underline underline-offset-2">{business.phoneDisplay}</a>.
          </p>

          <div className="p-6 bg-muted/40 border border-border rounded-lg mb-8">
            <p className="text-lg font-semibold text-foreground">
              Refunds are not offered for digital products once delivered, except where the product is defective,
              not delivered, or you were charged twice.
            </p>
          </div>

          <div className="space-y-8 text-muted-foreground">
            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">Digital Products</h2>
              <p className="mb-4">
                All our products are digital goods. Once your access key is delivered or you have downloaded the
                product, we do not refund a change of mind. We do refund when:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>the product is defective,</li>
                <li>the product was not delivered, or</li>
                <li>you were charged twice for the same order.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">Membership Subscriptions</h2>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>You can cancel anytime from your account settings</li>
                <li>Access continues until the end of your billing period</li>
                <li>The refund rule above applies to membership payments too</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">Before You Purchase</h2>
              <p className="mb-4">
                Please review all product details carefully before making a purchase:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Read the product description thoroughly</li>
                <li>Check system requirements and compatibility</li>
                <li>Review all features and what's included</li>
                <li>Contact us with any questions before purchasing</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">How to ask for a refund</h2>
              <p>
                To ask for a refund in those cases, email{' '}
                <a href={`mailto:${business.email}`} className="text-primary underline underline-offset-2">{business.email}</a>{' '}
                within 7 days with your order reference and the email you used to buy. We reply within two working
                days.
              </p>
            </section>

            <p className="text-sm mt-8">Last updated: 3 December 2026</p>
          </div>
        </div>
      </div>
    </Layout>
  );
}
