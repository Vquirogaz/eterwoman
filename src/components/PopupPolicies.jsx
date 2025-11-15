import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { getPolicyContent, markdownToHtml } from '../data/policies';

export default function PopupPolicies({ isOpen, onClose, policyType }) {
  const { language } = useLanguage();

  if (!isOpen || !policyType) return null;

  const content = getPolicyContent(policyType, language);
  const htmlContent = markdownToHtml(content);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        />

        {/* Modal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative bg-eter-support2 rounded-2xl shadow-glow-xl max-w-4xl w-full max-h-[90vh] overflow-hidden border border-eter-secondary/20"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-eter-secondary/20">
            <h3 className="text-2xl font-heading font-bold gradient-text">
              {policyType === 'privacy' && (language === 'es' ? 'Política de Privacidad' : 'Privacy Policy')}
              {policyType === 'terms' && (language === 'es' ? 'Términos y Condiciones' : 'Terms and Conditions')}
              {policyType === 'cookies' && (language === 'es' ? 'Política de Cookies' : 'Cookie Policy')}
            </h3>
            <button
              onClick={onClose}
              className="text-eter-textLight hover:text-eter-secondary transition-colors"
              aria-label="Cerrar"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Content */}
          <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
            <div
              className="prose prose-invert max-w-none text-eter-textLight/90 leading-relaxed"
              dangerouslySetInnerHTML={{ __html: htmlContent }}
            />
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

