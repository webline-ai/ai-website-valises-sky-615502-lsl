'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Play, Trophy, Gamepad2, Zap, Star, Target } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_GALLERY = {
  title: 'Galerie de Gameplay',
  subtitle: "Découvrez l'action en images",
  description:
    "Plongez dans l'univers addictif de notre jeu d'arcade où chaque valise qui tombe est un nouveau défi à relever.",
  ctaText: 'Jouer Maintenant',
  ctaHref: '/download',
  screenshots: [
    {
      title: 'Gameplay Principal',
      description: 'Attrapez les valises qui tombent du ciel avec précision',
      imageUrl:
        'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&h=600&fit=crop&q=80',
      imageAlt: 'Gameplay principal du jeu de valises',
      category: 'Gameplay',
    },
    {
      title: 'Mode Défi',
      description: 'Testez vos réflexes dans des niveaux de plus en plus intenses',
      imageUrl:
        'https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=800&h=600&fit=crop&q=80',
      imageAlt: 'Mode défi avec valises multiples',
      category: 'Défi',
    },
    {
      title: 'Système de Score',
      description: "Maîtrisez l'art de l'empilement pour maximiser vos points",
      imageUrl:
        'https://images.unsplash.com/photo-1556075798-4825dfaaf498?w=800&h=600&fit=crop&q=80',
      imageAlt: 'Interface de score et classement',
      category: 'Score',
    },
    {
      title: 'Effets Visuels',
      description: 'Des animations fluides qui défient la gravité',
      imageUrl:
        'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=800&h=600&fit=crop&q=80',
      imageAlt: 'Effets visuels et animations',
      category: 'Visuel',
    },
    {
      title: 'Interface Intuitive',
      description: 'Une expérience utilisateur pensée pour tous les joueurs',
      imageUrl:
        'https://images.unsplash.com/photo-1551103782-8ab07afd45c1?w=800&h=600&fit=crop&q=80',
      imageAlt: 'Interface utilisateur du jeu',
      category: 'Interface',
    },
    {
      title: 'Moments Épiques',
      description: 'Vivez des moments de pure adrénaline arcade',
      imageUrl:
        'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&h=600&fit=crop&q=80',
      imageAlt: 'Moments épiques de gameplay',
      category: 'Action',
    },
  ],
  features: [
    {
      title: 'Gameplay Addictif',
      description: 'Simple à apprendre, impossible à maîtriser complètement',
    },
    {
      title: 'Réflexes Ultimes',
      description: 'Testez et améliorez vos temps de réaction',
    },
    {
      title: 'Défis Progressifs',
      description: "Des niveaux qui s'adaptent à votre progression",
    },
  ],
} as const;

type GalleryProps = Partial<typeof DEFAULT_GALLERY>;

export default function Gallery(props: GalleryProps) {
  const config = { ...DEFAULT_GALLERY, ...props };
  const navigate = useSmartNavigation();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = ['all', 'Gameplay', 'Défi', 'Score', 'Visuel', 'Interface', 'Action'];

  const filteredScreenshots =
    selectedCategory === 'all'
      ? config.screenshots
      : config.screenshots.filter(screenshot => screenshot.category === selectedCategory);

  const handlePlayClick = () => {
    navigate(config.ctaHref);
  };

  return (
    <section id="gallery" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-4">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-8">
            <span data-editable="description">{config.description}</span>
          </p>

          <Button
            size="lg"
            onClick={handlePlayClick}
            data-editable-href="ctaHref"
            data-href={config.ctaHref}
            className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            <Play className="mr-2 h-5 w-5" />
            <span data-editable="ctaText">{config.ctaText}</span>
          </Button>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map(category => (
            <Badge
              key={category}
              variant={selectedCategory === category ? 'default' : 'secondary'}
              className="cursor-pointer px-4 py-2 text-sm transition-colors hover:bg-accent hover:text-accent-foreground"
              onClick={() => setSelectedCategory(category)}
            >
              {category === 'all' ? 'Tout' : category}
            </Badge>
          ))}
        </div>

        {/* Screenshots Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mb-16">
          {filteredScreenshots.map((screenshot, idx) => (
            <Card
              key={idx}
              className="bg-card text-card-foreground overflow-hidden group hover:shadow-lg transition-shadow"
            >
              <div className="relative overflow-hidden">
                <Image
                  src={screenshot.imageUrl}
                  alt={screenshot.imageAlt}
                  data-editable-src={`screenshots[${idx}].imageUrl`}
                  width={800}
                  height={600}
                  className="w-full h-64 object-cover transition-transform group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Play className="h-12 w-12 text-white" />
                </div>
                <Badge className="absolute top-4 right-4 bg-primary text-primary-foreground">
                  <span data-editable={`screenshots[${idx}].category`}>{screenshot.category}</span>
                </Badge>
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-2">
                  <span data-editable={`screenshots[${idx}].title`}>{screenshot.title}</span>
                </h3>
                <p className="text-muted-foreground">
                  <span data-editable={`screenshots[${idx}].description`}>
                    {screenshot.description}
                  </span>
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Features Highlight */}
        <div className="bg-muted/50 rounded-lg p-8">
          <h3 className="text-2xl font-bold text-center mb-8">
            Pourquoi ce jeu est-il si addictif ?
          </h3>
          <div className="grid gap-6 md:grid-cols-3">
            {config.features.map((feature, idx) => (
              <div key={idx} className="text-center">
                <div className="mb-4 flex justify-center text-primary">
                  {idx === 0 && <Trophy className="h-8 w-8" />}
                  {idx === 1 && <Zap className="h-8 w-8" />}
                  {idx === 2 && <Target className="h-8 w-8" />}
                </div>
                <h4 className="text-lg font-semibold mb-2">
                  <span data-editable={`features[${idx}].title`}>{feature.title}</span>
                </h4>
                <p className="text-muted-foreground">
                  <span data-editable={`features[${idx}].description`}>{feature.description}</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
