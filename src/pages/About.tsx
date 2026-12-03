import { Link } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { usePageTitle } from '@/hooks/usePageTitle';
import { business, businessAddress } from '@/lib/business';

export default function About() {
  usePageTitle('About | NextDeveloper');

  return (
    <Layout>
      <div className="container mx-auto px-4 py-16 min-h-screen">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold mb-8 glow-text">About NextDeveloper</h1>

          <div className="space-y-8 text-muted-foreground">
            <section>
              <p>
                NextDeveloper is a software studio in New Delhi that builds websites, mobile apps and AI tools for
                businesses and for developers who are just starting out. We design, build and maintain web and
                Android applications, and we publish templates, tutorials and AI assistants that help other people
                build their own projects.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">What we do</h2>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Website, mobile app and AI development for clients</li>
                <li>Ready-to-use templates and source code in our shop</li>
                <li>Free tutorials and documentation for new developers</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">How we work</h2>
              <p>
                We keep projects simple, explain what we build in plain language and are open about what each piece
                costs. If something is outside what we do well, we say so.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">Where we are</h2>
              <address className="not-italic">
                <p>{businessAddress}.</p>
                <p className="mt-2">
                  Email:{' '}
                  <a href={`mailto:${business.email}`} className="text-primary underline underline-offset-2">
                    {business.email}
                  </a>
                  . Phone:{' '}
                  <a href={business.phoneHref} className="text-primary underline underline-offset-2">
                    {business.phoneDisplay}
                  </a>
                  .
                </p>
              </address>
              <p className="mt-4">
                <Link to="/contact" className="text-primary underline underline-offset-2">
                  Contact us
                </Link>
              </p>
            </section>
          </div>
        </div>
      </div>
    </Layout>
  );
}
