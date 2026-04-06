import PageHero from "@/components/core/PageHero";
import ContactForm from "@/components/core/ContactForm";
import { content } from "@/lib/content";
import { Phone, Mail, MapPin } from "lucide-react";

export default function ContactPage() {
  return (
    <>
      <PageHero title="Contact Us" subtitle="We'd love to hear from you" image="/images/hero-1.jpg" />

      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            <div className="lg:col-span-2">
              <h2 className="text-3xl font-serif font-semibold mb-8">Send Us a Message</h2>
              <ContactForm fields={content.contact.formFields} />
            </div>

            <div className="space-y-8">
              <div>
                <h3 className="text-lg font-serif font-semibold mb-4">Get in Touch</h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-primary-700 mt-0.5 shrink-0" />
                    <span className="text-sm text-neutral-600">{content.business.address}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-primary-700 mt-0.5 shrink-0" />
                    <a href={`tel:${content.business.phone}`} className="text-sm text-neutral-600 hover:text-primary-700 transition-colors">
                      {content.business.phone}
                    </a>
                  </li>
                  <li className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-primary-700 mt-0.5 shrink-0" />
                    <a href={`mailto:${content.business.email}`} className="text-sm text-neutral-600 hover:text-primary-700 transition-colors">
                      {content.business.email}
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
