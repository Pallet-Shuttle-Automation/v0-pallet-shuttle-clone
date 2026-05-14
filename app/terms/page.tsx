import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHero } from "@/components/page-hero"

export const metadata = {
  title: "Terms of Service | Pallet Shuttle Automation",
  description: "Terms of Service for Pallet Shuttle Automation, LLC. Read our terms and conditions for using our website and services.",
}

export default function TermsPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          title="Terms of Service"
          subtitle="Terms and conditions for using our services"
          badge="Legal"
          ctaText=""
        />

        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto prose prose-lg">
              <p className="text-muted-foreground text-lg mb-8">
                Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
              </p>

              <h2 className="text-2xl font-bold text-foreground mb-4">Acceptance of Terms</h2>
              <p className="text-muted-foreground mb-6">
                By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to these terms, please do not use this website.
              </p>

              <h2 className="text-2xl font-bold text-foreground mb-4">Use of Website</h2>
              <p className="text-muted-foreground mb-6">
                This website is provided for informational purposes about Pallet Shuttle Automation&apos;s products and services. You may not use the site for any illegal or unauthorized purpose. You agree not to reproduce, duplicate, copy, sell, resell, or exploit any portion of the website without express written permission.
              </p>

              <h2 className="text-2xl font-bold text-foreground mb-4">Intellectual Property</h2>
              <p className="text-muted-foreground mb-6">
                All content on this website, including text, graphics, logos, images, and software, is the property of Pallet Shuttle Automation, LLC or its content suppliers and is protected by United States and international copyright laws.
              </p>

              <h2 className="text-2xl font-bold text-foreground mb-4">Product Information</h2>
              <p className="text-muted-foreground mb-6">
                We strive to provide accurate product information. However, we do not warrant that product descriptions or other content is accurate, complete, reliable, current, or error-free. Please contact us directly for the most up-to-date specifications and pricing.
              </p>

              <h2 className="text-2xl font-bold text-foreground mb-4">Limitation of Liability</h2>
              <p className="text-muted-foreground mb-6">
                Pallet Shuttle Automation, LLC shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your access to or use of, or inability to access or use, the website or any content on the website.
              </p>

              <h2 className="text-2xl font-bold text-foreground mb-4">Changes to Terms</h2>
              <p className="text-muted-foreground mb-6">
                We reserve the right to modify these terms at any time. Changes will be effective immediately upon posting to the website. Your continued use of the website following the posting of changes constitutes your acceptance of such changes.
              </p>

              <h2 className="text-2xl font-bold text-foreground mb-4">Contact Us</h2>
              <p className="text-muted-foreground mb-6">
                If you have any questions about these Terms of Service, please contact us at info@palletshuttle.com or call (615) 488-9934.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
