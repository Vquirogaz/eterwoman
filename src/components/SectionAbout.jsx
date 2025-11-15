import ScrollReveal from './ScrollReveal';
import { useLanguage } from '../context/LanguageContext';
import imagen2 from '../assets/imagen2.jpg';

export default function SectionAbout() {
  const { t } = useLanguage();

  return (
    <section id="about" className="py-20 md:py-32 bg-gradient-to-b from-eter-support2 to-eter-support1">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <ScrollReveal>
            <div className="relative">
              <img
                src={imagen2}
                alt="Valen - Eterwoman"
                className="rounded-2xl shadow-glow-lg w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-eter-secondary/20 to-transparent rounded-2xl" />
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div>
              <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6 gradient-text">
                {t('about.title')}
              </h2>
              <p className="text-lg text-eter-textLight/90 leading-relaxed mb-6">
                {t('about.text')}
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center space-x-2 text-eter-primary">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>Transformación Personal</span>
                </div>
                <div className="flex items-center space-x-2 text-eter-secondary">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>Meditación Consciente</span>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}


