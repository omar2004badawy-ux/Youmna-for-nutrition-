import { useTranslation } from 'react-i18next';
import { MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';

export default function FloatingWhatsApp() {
  const { t, i18n } = useTranslation();
  const phoneNumber = "201000000000"; // Placeholder for Youmna's WhatsApp
  const message = t('whatsapp.message');
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:bg-[#20ba5a] transition-all transform hover:scale-110 flex items-center justify-center"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.1 }}
      title="Chat on WhatsApp"
      style={{ direction: 'ltr' }} // Always LTR for the FAB positioning logic if needed
    >
      <MessageCircle size={32} />
      <span className="sr-only">WhatsApp</span>
    </motion.a>
  );
}
