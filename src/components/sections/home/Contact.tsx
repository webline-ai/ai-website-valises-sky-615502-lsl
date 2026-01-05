'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Mail, MessageSquare, Send } from 'lucide-react';
import { useFormSubmit } from '@/hooks/useFormSubmit';

const DEFAULT_CONTACT = {
  title: 'Contactez-nous',
  subtitle: "Une question sur le jeu ? Besoin d'aide ? Notre équipe est là pour vous !",
  formTitle: 'Envoyez-nous un message',
  formDescription: 'Nous vous répondrons dans les plus brefs délais',
  nameLabel: 'Nom complet',
  namePlaceholder: 'Votre nom',
  emailLabel: 'Adresse email',
  emailPlaceholder: 'votre@email.com',
  messageLabel: 'Message',
  messagePlaceholder: 'Décrivez votre question ou suggestion...',
  submitText: 'Envoyer le message',
  submittingText: 'Envoi en cours...',
  contactMethods: [
    {
      title: 'Support technique',
      description: 'Problèmes de jeu, bugs ou questions techniques',
    },
    {
      title: 'Suggestions',
      description: 'Partagez vos idées pour améliorer le jeu',
    },
    {
      title: 'Partenariats',
      description: 'Collaborations et opportunités business',
    },
  ],
} as const;

type ContactProps = Partial<typeof DEFAULT_CONTACT>;

export default function Contact(props: ContactProps) {
  const config = { ...DEFAULT_CONTACT, ...props };
  const { handleSubmit, isSubmitting, isSuccess, message } = useFormSubmit();

  return (
    <section id="contact" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Methods */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-semibold mb-6 text-foreground">
                Comment pouvons-nous vous aider ?
              </h3>
              <div className="space-y-6">
                {config.contactMethods.map((method, idx) => (
                  <Card
                    key={idx}
                    className="bg-card text-card-foreground border-border hover:bg-accent/50 transition-colors"
                  >
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="text-primary mt-1">
                          {idx === 0 && <MessageSquare className="h-6 w-6" />}
                          {idx === 1 && <Mail className="h-6 w-6" />}
                          {idx === 2 && <Send className="h-6 w-6" />}
                        </div>
                        <div>
                          <h4 className="font-semibold text-lg mb-2">
                            <span data-editable={`contactMethods[${idx}].title`}>
                              {method.title}
                            </span>
                          </h4>
                          <p className="text-muted-foreground">
                            <span data-editable={`contactMethods[${idx}].description`}>
                              {method.description}
                            </span>
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <Card className="bg-card text-card-foreground border-border">
              <CardContent className="p-8">
                <div className="mb-6">
                  <h3 className="text-2xl font-semibold mb-2">
                    <span data-editable="formTitle">{config.formTitle}</span>
                  </h3>
                  <p className="text-muted-foreground">
                    <span data-editable="formDescription">{config.formDescription}</span>
                  </p>
                </div>

                {message && (
                  <div
                    className={`mb-6 p-4 rounded-lg ${
                      isSuccess
                        ? 'bg-green-50 text-green-800 border border-green-200'
                        : 'bg-red-50 text-red-800 border border-red-200'
                    }`}
                  >
                    {message}
                  </div>
                )}

                <form
                  onSubmit={handleSubmit}
                  className="space-y-6"
                  data-form-id="695c0e22ea0eb489c0ac0916"
                >
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-foreground">
                      <span data-editable="nameLabel">{config.nameLabel}</span>
                    </Label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      required
                      disabled={isSubmitting}
                      placeholder={config.namePlaceholder}
                      className="bg-background border-input text-foreground placeholder:text-muted-foreground focus:ring-ring"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-foreground">
                      <span data-editable="emailLabel">{config.emailLabel}</span>
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      required
                      disabled={isSubmitting}
                      placeholder={config.emailPlaceholder}
                      className="bg-background border-input text-foreground placeholder:text-muted-foreground focus:ring-ring"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-foreground">
                      <span data-editable="messageLabel">{config.messageLabel}</span>
                    </Label>
                    <Textarea
                      id="message"
                      name="message"
                      required
                      disabled={isSubmitting}
                      placeholder={config.messagePlaceholder}
                      rows={5}
                      className="bg-background border-input text-foreground placeholder:text-muted-foreground focus:ring-ring resize-none"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
                  >
                    <Send className="h-4 w-4 mr-2" />
                    <span data-editable={isSubmitting ? 'submittingText' : 'submitText'}>
                      {isSubmitting ? config.submittingText : config.submitText}
                    </span>
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
