'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Gamepad2, Zap, Trophy, Target, Clock, Users } from 'lucide-react';

const DEFAULT_FEATURES = {
  title: 'Fonctionnalités du Jeu',
  subtitle: "Découvrez tout ce qui rend ce jeu d'empilement si addictif",
  features: [
    {
      title: 'Gameplay Intuitif',
      description:
        "Attrapez les valises qui tombent du ciel avec des contrôles simples et réactifs. Un seul doigt suffit pour maîtriser l'art de l'empilement.",
    },
    {
      title: 'Défis Progressifs',
      description:
        'La vitesse augmente progressivement, testant vos réflexes et votre précision. Chaque niveau apporte son lot de nouveaux défis.',
    },
    {
      title: 'Système de Score',
      description:
        'Gagnez des points pour chaque valise empilée avec succès. Battez vos records personnels et grimpez dans les classements.',
    },
    {
      title: 'Physique Réaliste',
      description:
        'Les valises obéissent aux lois de la gravité avec une physique authentique qui rend chaque empilement unique et imprévisible.',
    },
    {
      title: 'Modes de Jeu',
      description:
        "Profitez de différents modes : classique pour s'entraîner, chronométré pour l'adrénaline, et survie pour les plus courageux.",
    },
    {
      title: 'Multijoueur Local',
      description:
        "Défiez vos amis en mode multijoueur local. Qui sera le maître de l'empilement ? La compétition n'a jamais été aussi amusante.",
    },
  ],
} as const;

type FeaturesProps = Partial<typeof DEFAULT_FEATURES>;

export default function Features(props: FeaturesProps) {
  const config = { ...DEFAULT_FEATURES, ...props };

  return (
    <section id="features" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {config.features.map((feature, idx) => (
            <Card
              key={idx}
              className="bg-card text-card-foreground border-border hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <CardContent className="p-6">
                {/* Icon */}
                <div className="mb-4 flex items-center justify-between">
                  <div className="p-3 rounded-lg bg-primary/10 text-primary">
                    {idx === 0 && <Gamepad2 className="h-6 w-6" />}
                    {idx === 1 && <Zap className="h-6 w-6" />}
                    {idx === 2 && <Trophy className="h-6 w-6" />}
                    {idx === 3 && <Target className="h-6 w-6" />}
                    {idx === 4 && <Clock className="h-6 w-6" />}
                    {idx === 5 && <Users className="h-6 w-6" />}
                  </div>
                  <Badge variant="secondary" className="text-xs">
                    {idx < 3 ? 'Essentiel' : 'Avancé'}
                  </Badge>
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold mb-3">
                  <span data-editable={`features[${idx}].title`}>{feature.title}</span>
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  <span data-editable={`features[${idx}].description`}>{feature.description}</span>
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
            <Gamepad2 className="h-4 w-4" />
            <span>Prêt à défier la gravité ?</span>
          </div>
        </div>
      </div>
    </section>
  );
}
