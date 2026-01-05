'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Download as DownloadIcon,
  Smartphone,
  Monitor,
  Gamepad2,
  Star,
  Shield,
  Zap,
} from 'lucide-react';
import { useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_DOWNLOAD = {
  title: 'Téléchargez Maintenant',
  subtitle: 'Disponible sur toutes vos plateformes préférées',
  description:
    "Commencez à empiler des valises dès aujourd'hui ! Notre jeu d'arcade addictif vous attend sur mobile, tablette et ordinateur.",
  primaryCta: 'Télécharger Gratuitement',
  primaryHref: '/download/mobile',
  secondaryCta: 'Voir sur Steam',
  secondaryHref: '/download/steam',
  platforms: [
    { name: 'Mobile', description: 'iOS & Android', size: '45 MB', rating: '4.8' },
    { name: 'Desktop', description: 'Windows, Mac, Linux', size: '120 MB', rating: '4.9' },
    { name: 'Console', description: 'PlayStation, Xbox, Switch', size: '250 MB', rating: '4.7' },
  ],
  features: [
    { title: 'Installation Rapide', description: 'Prêt à jouer en moins de 2 minutes' },
    { title: 'Synchronisation Cloud', description: 'Vos scores sauvegardés partout' },
    { title: 'Mises à Jour Auto', description: 'Toujours la dernière version' },
  ],
  requirements: 'Système requis : iOS 12+, Android 8+, Windows 10+',
  fileSize: 'À partir de 45 MB',
  version: 'Version 2.1.0',
} as const;

type DownloadProps = Partial<typeof DEFAULT_DOWNLOAD>;

export default function Download(props: DownloadProps) {
  const config = { ...DEFAULT_DOWNLOAD, ...props };
  const navigate = useSmartNavigation();
  const [selectedPlatform, setSelectedPlatform] = useState(0);

  const handlePrimaryDownload = () => {
    navigate(config.primaryHref);
  };

  const handleSecondaryDownload = () => {
    navigate(config.secondaryHref);
  };

  const handlePlatformSelect = (index: number) => {
    setSelectedPlatform(index);
  };

  return (
    <section id="download" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-4 max-w-2xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
          <p className="text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="description">{config.description}</span>
          </p>
        </div>

        {/* Platform Selection */}
        <div className="grid gap-6 md:grid-cols-3 mb-12">
          {config.platforms.map((platform, idx) => (
            <Card
              key={idx}
              className={`cursor-pointer transition-all duration-300 hover:shadow-lg ${
                selectedPlatform === idx
                  ? 'bg-primary text-primary-foreground ring-2 ring-primary'
                  : 'bg-card text-card-foreground hover:bg-accent'
              }`}
              onClick={() => handlePlatformSelect(idx)}
            >
              <CardContent className="p-6 text-center">
                <div className="mb-4 flex justify-center">
                  {idx === 0 && <Smartphone className="h-12 w-12" />}
                  {idx === 1 && <Monitor className="h-12 w-12" />}
                  {idx === 2 && <Gamepad2 className="h-12 w-12" />}
                </div>
                <h3 className="text-xl font-semibold mb-2">
                  <span data-editable={`platforms[${idx}].name`}>{platform.name}</span>
                </h3>
                <p className="text-sm opacity-90 mb-3">
                  <span data-editable={`platforms[${idx}].description`}>
                    {platform.description}
                  </span>
                </p>
                <div className="flex justify-center items-center gap-4 text-sm">
                  <Badge variant="secondary" className="bg-background/20">
                    <span data-editable={`platforms[${idx}].size`}>{platform.size}</span>
                  </Badge>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-current" />
                    <span data-editable={`platforms[${idx}].rating`}>{platform.rating}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Download Buttons */}
        <div className="text-center mb-16">
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-6">
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-lg"
              onClick={handlePrimaryDownload}
              data-editable-href="primaryHref"
              data-href={config.primaryHref}
            >
              <DownloadIcon className="h-5 w-5 mr-2" />
              <span data-editable="primaryCta">{config.primaryCta}</span>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="px-8 py-6 text-lg"
              onClick={handleSecondaryDownload}
              data-editable-href="secondaryHref"
              data-href={config.secondaryHref}
            >
              <span data-editable="secondaryCta">{config.secondaryCta}</span>
            </Button>
          </div>

          <div className="text-sm text-muted-foreground space-y-1">
            <p>
              <span data-editable="requirements">{config.requirements}</span>
            </p>
            <p>
              <span data-editable="fileSize">{config.fileSize}</span> •{' '}
              <span data-editable="version">{config.version}</span>
            </p>
          </div>
        </div>

        {/* Features */}
        <div className="grid gap-8 md:grid-cols-3">
          {config.features.map((feature, idx) => (
            <div key={idx} className="text-center">
              <div className="mb-4 flex justify-center text-primary">
                {idx === 0 && <Zap className="h-8 w-8" />}
                {idx === 1 && <Shield className="h-8 w-8" />}
                {idx === 2 && <DownloadIcon className="h-8 w-8" />}
              </div>
              <h3 className="text-lg font-semibold mb-2">
                <span data-editable={`features[${idx}].title`}>{feature.title}</span>
              </h3>
              <p className="text-muted-foreground">
                <span data-editable={`features[${idx}].description`}>{feature.description}</span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
