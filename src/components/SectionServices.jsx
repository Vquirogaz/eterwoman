import { motion } from 'framer-motion';
import ScrollReveal from './ScrollReveal';
import { useLanguage } from '../context/LanguageContext';

export default function SectionServices() {
  const { t } = useLanguage();

  const services = [
    {
      icon: '🧘',
      title: t('services.meditation.title'),
      description: t('services.meditation.description'),
    },
    {
      icon: '📚',
      title: t('services.courses.title'),
      description: t('services.courses.description'),
    },
    {
      icon: '💎',
      title: t('services.memberships.title'),
      description: t('services.memberships.description'),
    },
    {
      icon: '✨',
      title: t('services.affirmations.title'),
      description: t('services.affirmations.description'),
    },
  ];

  return (
    <section id="services" className="py-20 md:py-32 bg-gradient-to-b from-eter-support1 to-eter-support2">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-center mb-4 gradient-text">
            {t('services.title')}
          </h2>
          <p className="text-center text-eter-textLight/70 mb-12 max-w-2xl mx-auto">
            Servicios diseñados para acompañarte en cada paso de tu transformación
          </p>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {services.map((service, index) => (
            <ScrollReveal key={index} delay={index * 0.1}>
              <motion.div
                whileHover={{ scale: 1.03, y: -5 }}
                className="card-glow text-center h-full flex flex-col"
              >
                <div className="text-5xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-heading font-semibold mb-3 text-eter-secondary">
                  {service.title}
                </h3>
                <p className="text-eter-textLight/80 flex-grow">
                  {service.description}
                </p>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}


