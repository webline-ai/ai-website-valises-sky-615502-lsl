'use client';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FOOTER = {
  brandName: 'Valises Sky',
  tagline: "Attrapez, empilez, maîtrisez - Le jeu d'arcade qui défie la gravité !",
  copyright: '© 2024 Valises Sky. Tous droits réservés.',
  quickLinks: [
    { title: 'Accueil', href: '/' },
    { title: 'Télécharger', href: '/download' },
    { title: 'Galerie', href: '/gallery' },
  ],
  legalLinks: [
    { title: 'Mentions légales', href: '/legal' },
    { title: 'Politique de confidentialité', href: '/privacy' },
    { title: "Conditions d'utilisation", href: '/terms' },
  ],
  supportLinks: [
    { title: "Centre d'aide", href: '/help' },
    { title: 'Contact', href: '/contact' },
    { title: 'FAQ', href: '/faq' },
  ],
  contactInfo: {
    email: 'contact@valises-sky.com',
    phone: '+33 1 23 45 67 89',
    address: '123 Rue du Jeu, 75001 Paris',
  },
  socialLinks: [
    { platform: 'Facebook', href: 'https://facebook.com/valises-sky' },
    { platform: 'Twitter', href: 'https://twitter.com/valises_sky' },
    { platform: 'Instagram', href: 'https://instagram.com/valises.sky' },
    { platform: 'YouTube', href: 'https://youtube.com/@valises-sky' },
  ],
} as const;

type FooterProps = Partial<typeof DEFAULT_FOOTER>;

export default function Footer(props: FooterProps) {
  const config = { ...DEFAULT_FOOTER, ...props };
  const navigate = useSmartNavigation();

  const handleNavigation = (href: string) => {
    navigate(href);
  };

  return (
    <footer id="footer" className="bg-muted text-muted-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-12 lg:py-16">
          <div className="grid gap-8 lg:grid-cols-4 md:grid-cols-2">
            {/* Brand Section */}
            <div className="lg:col-span-1">
              <div className="mb-4">
                <h3 className="text-xl font-bold text-foreground">
                  <span data-editable="brandName">{config.brandName}</span>
                </h3>
                <p className="mt-2 text-sm">
                  <span data-editable="tagline">{config.tagline}</span>
                </p>
              </div>

              {/* Contact Info */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm">
                  <Mail className="h-4 w-4 text-primary" />
                  <span data-editable="contactInfo.email">{config.contactInfo.email}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Phone className="h-4 w-4 text-primary" />
                  <span data-editable="contactInfo.phone">{config.contactInfo.phone}</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <MapPin className="h-4 w-4 text-primary mt-0.5" />
                  <span data-editable="contactInfo.address">{config.contactInfo.address}</span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">Liens rapides</h4>
              <ul className="space-y-3">
                {config.quickLinks.map((link, idx) => (
                  <li key={idx}>
                    <Button
                      variant="ghost"
                      className="h-auto p-0 text-sm text-muted-foreground hover:text-primary justify-start"
                      onClick={() => handleNavigation(link.href)}
                      data-editable-href={`quickLinks[${idx}].href`}
                      data-href={link.href}
                    >
                      <span data-editable={`quickLinks[${idx}].title`}>{link.title}</span>
                    </Button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">Support technique</h4>
              <ul className="space-y-3">
                {config.supportLinks.map((link, idx) => (
                  <li key={idx}>
                    <Button
                      variant="ghost"
                      className="h-auto p-0 text-sm text-muted-foreground hover:text-primary justify-start"
                      onClick={() => handleNavigation(link.href)}
                      data-editable-href={`supportLinks[${idx}].href`}
                      data-href={link.href}
                    >
                      <span data-editable={`supportLinks[${idx}].title`}>{link.title}</span>
                    </Button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Social & Legal */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">Réseaux sociaux</h4>
              <div className="flex gap-3 mb-6">
                {config.socialLinks.map((social, idx) => (
                  <Button
                    key={idx}
                    variant="outline"
                    size="icon"
                    className="h-9 w-9 border-border hover:bg-accent hover:text-accent-foreground"
                    onClick={() => window.open(social.href, '_blank')}
                    data-editable-href={`socialLinks[${idx}].href`}
                    data-href={social.href}
                  >
                    {idx === 0 && <Facebook className="h-4 w-4" />}
                    {idx === 1 && <Twitter className="h-4 w-4" />}
                    {idx === 2 && <Instagram className="h-4 w-4" />}
                    {idx === 3 && <Youtube className="h-4 w-4" />}
                    <span className="sr-only">
                      <span data-editable={`socialLinks[${idx}].platform`}>{social.platform}</span>
                    </span>
                  </Button>
                ))}
              </div>

              <h5 className="font-medium text-foreground mb-3 text-sm">Mentions légales</h5>
              <ul className="space-y-2">
                {config.legalLinks.map((link, idx) => (
                  <li key={idx}>
                    <Button
                      variant="ghost"
                      className="h-auto p-0 text-xs text-muted-foreground hover:text-primary justify-start"
                      onClick={() => handleNavigation(link.href)}
                      data-editable-href={`legalLinks[${idx}].href`}
                      data-href={link.href}
                    >
                      <span data-editable={`legalLinks[${idx}].title`}>{link.title}</span>
                    </Button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <Separator className="bg-border" />

        {/* Copyright */}
        <div className="py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-center sm:text-left">
              <span data-editable="copyright">{config.copyright}</span>
            </p>
            <div className="flex items-center gap-4 text-xs">
              <span>Fait avec ❤️ pour les gamers</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
