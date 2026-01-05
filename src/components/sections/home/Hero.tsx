'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Play, Gamepad2, Trophy, Zap } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';
import Image from 'next/image';

const DEFAULT_HERO = {
  title: 'SkyStack',
  subtitle: 'Attrapez, empilez, maîtrisez',
  description:
    "Le jeu d'arcade qui défie la gravité ! Testez vos réflexes dans cette expérience addictive où chaque valise compte.",
  ctaText: 'Jouer Maintenant',
  ctaHref: '/play',
  secondaryCtaText: 'Voir la Démo',
  secondaryCtaHref: '/demo',
  heroImageUrl:
    'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&h=600&fit=crop&q=80',
  heroImageAlt: "Jeu d'arcade moderne avec des éléments qui tombent",
  features: [
    {
      title: 'Gameplay Addictif',
      description: 'Simple à apprendre, impossible à maîtriser',
    },
    {
      title: 'Réflexes Ultimes',
      description: 'Défiez la gravité avec précision',
    },
    {
      title: 'Arcade Authentique',
      description: "L'expérience rétro-moderne parfaite",
    },
  ],
  stats: [
    { value: '10M+', label: 'Parties Jouées' },
    { value: '4.9★', label: 'Note Moyenne' },
    { value: '500K+', label: 'Joueurs Actifs' },
  ],
} as const;

type HeroProps = Partial<typeof DEFAULT_HERO>;

export default function Hero(props: HeroProps) {
  const config = { ...DEFAULT_HERO, ...props };
  const navigate = useSmartNavigation();
  const [isVisible, setIsVisible] = useState(false);
  const [animatedStats, setAnimatedStats] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    const timer = setTimeout(() => setAnimatedStats(true), 800);
    return () => clearTimeout(timer);
  }, []);

  const handlePlayClick = () => {
    navigate(config.ctaHref);
  };

  const handleDemoClick = () => {
    navigate(config.secondaryCtaHref);
  };

  return (
    <section id="hero" className="relative bg-background text-foreground overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content Column */}
          <div
            className={`space-y-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            {/* Badge */}
            <Badge variant="secondary" className="w-fit text-sm font-medium">
              <Gamepad2 className="h-4 w-4 mr-2" />
              <span data-editable="subtitle">{config.subtitle}</span>
            </Badge>

            {/* Main Heading */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
                <span
                  data-editable="title"
                  className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent"
                >
                  {config.title}
                </span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed max-w-lg">
                <span data-editable="description">{config.description}</span>
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                onClick={handlePlayClick}
                data-editable-href="ctaHref"
                data-href={config.ctaHref}
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 py-6 text-lg group"
              >
                <Play className="h-5 w-5 mr-2 group-hover:scale-110 transition-transform" />
                <span data-editable="ctaText">{config.ctaText}</span>
              </Button>

              <Button
                variant="outline"
                size="lg"
                onClick={handleDemoClick}
                data-editable-href="secondaryCtaHref"
                data-href={config.secondaryCtaHref}
                className="border-border hover:bg-accent hover:text-accent-foreground px-8 py-6 text-lg"
              >
                <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              {config.stats.map((stat, idx) => (
                <div
                  key={idx}
                  className={`text-center transition-all duration-700 delay-${idx * 200} ${animatedStats ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                >
                  <div className="text-2xl sm:text-3xl font-bold text-primary">
                    <span data-editable={`stats[${idx}].value`}>{stat.value}</span>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    <span data-editable={`stats[${idx}].label`}>{stat.label}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Image Column */}
          <div
            className={`relative transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}
          >
            <div className="relative">
              {/* Decorative Elements */}
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-primary/10 rounded-full blur-xl" />
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-accent/10 rounded-full blur-xl" />

              {/* Main Image */}
              <div className="relative bg-card rounded-2xl p-8 shadow-2xl border border-border">
                <Image
                  src={config.heroImageUrl}
                  alt={config.heroImageAlt}
                  data-editable-src="heroImageUrl"
                  width={600}
                  height={400}
                  className="w-full h-auto rounded-xl object-cover"
                  priority
                />

                {/* Floating Game Elements */}
                <div className="absolute top-4 right-4 bg-primary text-primary-foreground p-3 rounded-full shadow-lg animate-bounce">
                  <Trophy className="h-6 w-6" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="mt-20 lg:mt-32">
          <div className="grid md:grid-cols-3 gap-8">
            {config.features.map((feature, idx) => (
              <Card
                key={idx}
                className={`bg-card/50 backdrop-blur-sm border-border/50 hover:bg-card/80 transition-all duration-300 hover:scale-105 delay-${idx * 100}`}
              >
                <CardContent className="p-6 text-center">
                  <div className="mb-4 flex justify-center">
                    <div className="p-3 bg-primary/10 rounded-full text-primary">
                      {idx === 0 && <Gamepad2 className="h-8 w-8" />}
                      {idx === 1 && <Zap className="h-8 w-8" />}
                      {idx === 2 && <Trophy className="h-8 w-8" />}
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-card-foreground">
                    <span data-editable={`features[${idx}].title`}>{feature.title}</span>
                  </h3>
                  <p className="text-muted-foreground">
                    <span data-editable={`features[${idx}].description`}>
                      {feature.description}
                    </span>
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
