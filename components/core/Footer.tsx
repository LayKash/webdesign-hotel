import Link from "next/link";
import { content } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="bg-neutral-900 text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          <div className="lg:col-span-1">
            <h3 className="text-xl font-serif font-semibold italic mb-4">
              {content.business.name}
            </h3>
            <p className="text-sm text-neutral-400 leading-relaxed">
              {content.business.description}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-medium tracking-[0.2em] uppercase text-neutral-400 mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {content.navLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-neutral-300 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-medium tracking-[0.2em] uppercase text-neutral-400 mb-4">
              Contact
            </h4>
            <ul className="space-y-2 text-sm text-neutral-300">
              <li>{content.business.address}</li>
              <li>
                <a href={`tel:${content.business.phone}`} className="hover:text-white transition-colors">
                  {content.business.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${content.business.email}`} className="hover:text-white transition-colors">
                  {content.business.email}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-medium tracking-[0.2em] uppercase text-neutral-400 mb-4">
              Follow Us
            </h4>
            <div className="flex gap-4">
              {content.business.socialLinks.instagram && (
                <a href={content.business.socialLinks.instagram} className="text-neutral-400 hover:text-white transition-colors" target="_blank" rel="noopener noreferrer">
                  Instagram
                </a>
              )}
              {content.business.socialLinks.facebook && (
                <a href={content.business.socialLinks.facebook} className="text-neutral-400 hover:text-white transition-colors" target="_blank" rel="noopener noreferrer">
                  Facebook
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-neutral-800 text-center">
          <p className="text-xs text-neutral-500">
            &copy; {new Date().getFullYear()} {content.business.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
