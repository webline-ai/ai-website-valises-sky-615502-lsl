'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Star, Quote } from 'lucide-react';
import { useState, useEffect } from 'react';

const DEFAULT_TESTIMONIALS = {
  title: 'Ce que disent nos joueurs',
  subtitle:
    "Découvrez pourquoi des milliers de joueurs sont déjà accros à notre jeu d'empilement !",
  testimonials: [
    {
      name: 'Marie Dubois',
      role: 'Joueuse passionnée',
      content:
        "Impossible de décrocher ! Le concept est génial et les réflexes sont vraiment mis à l'épreuve. Parfait pour les pauses détente.",
      rating: 5,
      avatar:
        'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&q=80',
      initials: 'MD',
    },
    {
      name: 'Thomas Martin',
      role: 'Gamer arcade',
      content:
        "Un gameplay addictif qui me rappelle les meilleurs jeux d'arcade ! Simple à comprendre mais difficile à maîtriser.",
      rating: 5,
      avatar:
        'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&q=80',
      initials: 'TM',
    },
    {
      name: 'Sophie Laurent',
      role: 'Streameuse gaming',
      content:
        "Mes viewers adorent quand je joue à ce jeu ! L'effet de suspense quand les valises tombent est juste parfait.",
      rating: 5,
      avatar:
        'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&q=80',
      initials: 'SL',
    },
  ],
} as const;

type TestimonialsProps = Partial<typeof DEFAULT_TESTIMONIALS>;

export default function Testimonials(props: TestimonialsProps) {
  const config = { ...DEFAULT_TESTIMONIALS, ...props };
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % config.testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [config.testimonials.length]);

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < rating ? 'text-yellow-500 fill-current' : 'text-muted-foreground'
        }`}
      />
    ));
  };

  return (
    <section id="testimonials" className="bg-muted/30 text-foreground py-20">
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

        {/* Featured Testimonial */}
        <div className="max-w-4xl mx-auto mb-16">
          <Card className="bg-card text-card-foreground border-0 shadow-lg">
            <CardContent className="p-8 sm:p-12">
              <div className="flex flex-col items-center text-center">
                <Quote className="h-12 w-12 text-primary mb-6 opacity-20" />

                <blockquote className="text-xl sm:text-2xl font-medium mb-8 leading-relaxed">
                  <span data-editable={`testimonials[${currentIndex}].content`}>
                    {config.testimonials[currentIndex].content}
                  </span>
                </blockquote>

                <div className="flex items-center gap-4 mb-4">
                  <Avatar className="h-16 w-16">
                    <AvatarImage
                      src={config.testimonials[currentIndex].avatar}
                      alt={config.testimonials[currentIndex].name}
                      data-editable-src={`testimonials[${currentIndex}].avatar`}
                    />
                    <AvatarFallback className="bg-primary text-primary-foreground text-lg font-semibold">
                      <span data-editable={`testimonials[${currentIndex}].initials`}>
                        {config.testimonials[currentIndex].initials}
                      </span>
                    </AvatarFallback>
                  </Avatar>

                  <div className="text-left">
                    <div className="font-semibold text-lg">
                      <span data-editable={`testimonials[${currentIndex}].name`}>
                        {config.testimonials[currentIndex].name}
                      </span>
                    </div>
                    <div className="text-muted-foreground">
                      <span data-editable={`testimonials[${currentIndex}].role`}>
                        {config.testimonials[currentIndex].role}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-1">
                  {renderStars(config.testimonials[currentIndex].rating)}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* All Testimonials Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {config.testimonials.map((testimonial, idx) => (
            <Card
              key={idx}
              className={`bg-card text-card-foreground transition-all duration-300 hover:shadow-lg cursor-pointer ${
                idx === currentIndex ? 'ring-2 ring-primary' : ''
              }`}
              onClick={() => setCurrentIndex(idx)}
            >
              <CardContent className="p-6">
                <div className="flex gap-1 mb-4">{renderStars(testimonial.rating)}</div>

                <blockquote className="text-sm text-muted-foreground mb-6 line-clamp-4">
                  <span data-editable={`testimonials[${idx}].content`}>{testimonial.content}</span>
                </blockquote>

                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10">
                    <AvatarImage
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      data-editable-src={`testimonials[${idx}].avatar`}
                    />
                    <AvatarFallback className="bg-primary text-primary-foreground text-sm">
                      <span data-editable={`testimonials[${idx}].initials`}>
                        {testimonial.initials}
                      </span>
                    </AvatarFallback>
                  </Avatar>

                  <div>
                    <div className="font-medium text-sm">
                      <span data-editable={`testimonials[${idx}].name`}>{testimonial.name}</span>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      <span data-editable={`testimonials[${idx}].role`}>{testimonial.role}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Navigation Dots */}
        <div className="flex justify-center gap-2 mt-12">
          {config.testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                idx === currentIndex
                  ? 'bg-primary scale-125'
                  : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
              }`}
              aria-label={`Voir le témoignage ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
