import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import config from '../config.json';
import ParticleBackground from './ParticleBackground';
import imagen1 from '../assets/imagen1.jpg';

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-eter-support2 via-eter-support1/30 to-eter-support2">
      <ParticleBackground />
      
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center md:text-left flex flex-col justify-center"
          >
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-heading font-bold mb-6"
            >
              {t('hero.title')}{' '}
              <span className="gradient-text text-shadow-glow">
                {t('hero.titleHighlight')}
              </span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-lg sm:text-xl text-eter-textLight/90 mb-8 max-w-xl"
            >
              {t('hero.description')}
            </motion.p>

            <Link to="/cursos">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-block btn-cta"
              >
                {t('hero.cta')} →
              </motion.div>
            </Link>
          </motion.div>

          {/* Image/Video Placeholder */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-glow-xl">
              <img
                src={imagen1}
                alt="Eterwoman"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-eter-support2/50 to-transparent" />
            </div>
            
            {/* Video placeholder - ready for future video */}
            <div className="hidden">
              <video
                loop
                muted
                autoPlay
                playsInline
                className="w-full h-auto rounded-2xl shadow-glow-xl"
                poster={imagen1}
              >
                <source src="/assets/hero-video.mp4" type="video/mp4" />
              </video>
            </div>

            {/* Sparkle decorations */}
            <motion.div
              animate={{
                y: [0, -20, 0],
                opacity: [0.3, 1, 0.3],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute -top-4 -right-4 w-4 h-4 bg-eter-accent rounded-full blur-sm sparkle"
            />
            <motion.div
              animate={{
                y: [0, -15, 0],
                opacity: [0.3, 1, 0.3],
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1
              }}
              className="absolute -bottom-4 -left-4 w-3 h-3 bg-eter-secondary rounded-full blur-sm sparkle"
            />
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
              className="w-6 h-10 border-2 border-eter-secondary/50 rounded-full flex justify-center"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1 h-3 bg-eter-secondary rounded-full mt-2"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}


