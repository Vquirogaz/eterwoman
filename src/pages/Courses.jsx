import { motion } from 'framer-motion';
import ScrollReveal from '../components/ScrollReveal';
import { useLanguage } from '../context/LanguageContext';
import config from '../config.json';

// Imagen 3 - opcional
// Si tienes la imagen, colócala en src/assets/imagen3.jpg y descomenta la línea de abajo
// import imagen3 from '../assets/imagen3.jpg';
const imagen3 = null; // Temporalmente null hasta que agregues la imagen

export default function Courses() {
  const { t, language } = useLanguage();

  // Por ahora solo un curso disponible
  const courses = [
    {
      id: 1,
      title: language === 'es' ? 'Curso de Transformación Interior' : 'Inner Transformation Course',
      description: language === 'es' 
        ? 'Un programa completo diseñado para ayudarte a reconectar con tu esencia, desarrollar tu amor propio y vivir con autenticidad. Incluye meditaciones guiadas, ejercicios prácticos y material exclusivo.'
        : 'A complete program designed to help you reconnect with your essence, develop self-love and live authentically. Includes guided meditations, practical exercises and exclusive material.',
      status: 'available',
      image: imagen3,
      duration: language === 'es' ? '8 semanas' : '8 weeks',
      modules: language === 'es' ? '12 módulos' : '12 modules'
    },
    // Placeholders para cursos futuros
    {
      id: 2,
      title: language === 'es' ? 'Meditación Avanzada' : 'Advanced Meditation',
      description: language === 'es'
        ? 'Próximamente disponible'
        : 'Coming soon',
      status: 'coming-soon',
      image: null,
      duration: language === 'es' ? 'Próximamente' : 'Coming soon',
      modules: ''
    },
    {
      id: 3,
      title: language === 'es' ? 'Autocuidado y Bienestar' : 'Self-Care and Wellness',
      description: language === 'es'
        ? 'Próximamente disponible'
        : 'Coming soon',
      status: 'coming-soon',
      image: null,
      duration: language === 'es' ? 'Próximamente' : 'Coming soon',
      modules: ''
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-eter-support2 to-eter-support1 pt-24">
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h1 className="text-5xl md:text-6xl font-heading font-bold mb-6 gradient-text">
                {t('courses.title')}
              </h1>
              <p className="text-xl text-eter-textLight/80 max-w-2xl mx-auto">
                {t('courses.subtitle')}
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.map((course, index) => (
              <ScrollReveal key={course.id} delay={index * 0.1}>
                <motion.div
                  whileHover={{ scale: 1.02, y: -5 }}
                  className={`card-glow h-full flex flex-col ${
                    course.status === 'coming-soon' ? 'opacity-60' : ''
                  }`}
                >
                  {course.image && (
                    <div className="relative mb-4 rounded-lg overflow-hidden">
                      <img
                        src={course.image}
                        alt={course.title}
                        className="w-full h-48 object-cover"
                      />
                      <div className="absolute top-4 right-4">
                        {course.status === 'available' ? (
                          <span className="bg-eter-primary text-eter-textLight px-3 py-1 rounded-full text-xs font-semibold">
                            {t('courses.available')}
                          </span>
                        ) : (
                          <span className="bg-eter-textLight/30 text-eter-textLight px-3 py-1 rounded-full text-xs font-semibold">
                            {t('courses.comingSoon')}
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                  
                  {!course.image && (
                    <div className="relative mb-4 rounded-lg overflow-hidden bg-eter-support1/50 h-48 flex items-center justify-center">
                      <div className="absolute top-4 right-4">
                        {course.status === 'available' ? (
                          <span className="bg-eter-primary text-eter-textLight px-3 py-1 rounded-full text-xs font-semibold">
                            {t('courses.available')}
                          </span>
                        ) : (
                          <span className="bg-eter-textLight/30 text-eter-textLight px-3 py-1 rounded-full text-xs font-semibold">
                            {t('courses.comingSoon')}
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                  
                  <div className="flex-grow">
                    <h3 className="text-2xl font-heading font-semibold mb-3 text-eter-secondary">
                      {course.title}
                    </h3>
                    <p className="text-eter-textLight/80 mb-4 flex-grow">
                      {course.description}
                    </p>
                    {course.duration && (
                      <div className="flex items-center space-x-4 text-sm text-eter-textLight/70 mb-4">
                        <span>⏱️ {course.duration}</span>
                        {course.modules && <span>📚 {course.modules}</span>}
                      </div>
                    )}
                  </div>

                  {course.status === 'available' ? (
                    <a
                      href={config.contact.whatsapp_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-cta text-center block mt-4"
                    >
                      {t('courses.contact')}
                    </a>
                  ) : (
                    <button
                      disabled
                      className="btn-secondary text-center block mt-4 w-full opacity-50 cursor-not-allowed"
                    >
                      {t('courses.comingSoon')}
                    </button>
                  )}
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}


