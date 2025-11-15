import { motion } from 'framer-motion';
import ScrollReveal from './ScrollReveal';
import { useLanguage } from '../context/LanguageContext';

export default function SectionTestimonials() {
  const { t, language } = useLanguage();

  const testimonials = language === 'es' ? [
    {
      name: "María González",
      role: "Emprendedora",
      text: "Eterwoman me ayudó a encontrar mi voz interior. Las meditaciones guiadas de Valen son transformadoras. Ahora vivo con más confianza y amor propio.",
      rating: 5
    },
    {
      name: "Camila Rodríguez",
      role: "Diseñadora",
      text: "Los cursos online cambiaron completamente mi perspectiva. Valen tiene una forma única de conectar sabiduría ancestral con prácticas modernas. Totalmente recomendado.",
      rating: 5
    }
  ] : [
    {
      name: "Maria Gonzalez",
      role: "Entrepreneur",
      text: "Eterwoman helped me find my inner voice. Valen's guided meditations are transformative. I now live with more confidence and self-love.",
      rating: 5
    },
    {
      name: "Camila Rodriguez",
      role: "Designer",
      text: "The online courses completely changed my perspective. Valen has a unique way of connecting ancestral wisdom with modern practices. Highly recommended.",
      rating: 5
    }
  ];

  return (
    <section className="py-20 md:py-32 bg-gradient-to-b from-eter-support2 to-eter-support1">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-center mb-16 gradient-text">
            {t('testimonials.title')}
          </h2>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-6 md:gap-8 max-w-4xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <ScrollReveal key={index} delay={index * 0.1}>
              <motion.div
                whileHover={{ scale: 1.02, y: -5 }}
                className="card-glow h-full flex flex-col"
              >
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <svg
                      key={i}
                      className="w-5 h-5 text-eter-secondary"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-eter-textLight/90 mb-6 flex-grow italic">
                  "{testimonial.text}"
                </p>
                <div className="border-t border-eter-secondary/20 pt-4">
                  <p className="font-semibold text-eter-secondary">{testimonial.name}</p>
                  <p className="text-sm text-eter-textLight/70">{testimonial.role}</p>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}


