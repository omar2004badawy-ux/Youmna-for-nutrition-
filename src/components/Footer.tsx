import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Mail, Phone, MapPin } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-accent-foreground text-background pt-16 pb-8 border-t border-primary/20">
      <div className="container mx-auto px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Section */}
          <div className="space-y-4">
            <Link to="/" className="text-2xl font-serif font-bold text-background flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white text-lg font-serif">Y</div>
              <span>Youmna Nutrition</span>
            </Link>
            <p className="text-background/70 leading-relaxed font-light italic">
              Holistic Wellness for the Egyptian Soul. Transforming lives through mindful eating and sustainable lifestyle changes.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2.5 bg-white/5 rounded-full border border-white/10 hover:border-primary transition-colors text-white/50 hover:text-primary">
                <Instagram size={20} />
              </a>
              <a href="#" className="p-2.5 bg-white/5 rounded-full border border-white/10 hover:border-primary transition-colors text-white/50 hover:text-primary">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="font-serif font-bold text-lg text-secondary">Expertise</h4>
            <ul className="space-y-3">
              <li><Link to="/programs" className="text-white/60 hover:text-secondary transition-colors text-sm uppercase tracking-widest">{t('nav.programs')}</Link></li>
              <li><Link to="/testimonials" className="text-white/60 hover:text-secondary transition-colors text-sm uppercase tracking-widest">{t('nav.testimonials')}</Link></li>
              <li><Link to="/blog" className="text-white/60 hover:text-secondary transition-colors text-sm uppercase tracking-widest">{t('nav.blog')}</Link></li>
              <li><Link to="/about" className="text-white/60 hover:text-secondary transition-colors text-sm uppercase tracking-widest">{t('nav.about')}</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div className="space-y-6">
            <h4 className="font-serif font-bold text-lg text-secondary">Tools</h4>
            <ul className="space-y-3">
              <li><Link to="/bmi" className="text-white/60 hover:text-secondary transition-colors text-sm uppercase tracking-widest">{t('nav.bmi')}</Link></li>
              <li><a href="#" className="text-white/60 hover:text-secondary transition-colors text-sm uppercase tracking-widest">Privacy Policy</a></li>
              <li><a href="#" className="text-white/60 hover:text-secondary transition-colors text-sm uppercase tracking-widest">Terms of Service</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-6">
            <h4 className="font-serif font-bold text-lg text-secondary">{t('nav.contact')}</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-white/60">
                <MapPin className="shrink-0 text-secondary" size={20} />
                <span className="text-sm">Maadi, Cairo, Egypt</span>
              </li>
              <li className="flex items-center gap-3 text-white/60">
                <Phone className="shrink-0 text-secondary" size={20} />
                <span dir="ltr" className="text-sm tracking-widest">+20 123 456 7890</span>
              </li>
              <li className="flex items-center gap-3 text-white/60">
                <Mail className="shrink-0 text-secondary" size={20} />
                <span className="text-sm">info@youmnanutrition.com</span>
              </li>
            </ul>
          </div>
        </div>
        
        <Separator className="bg-white/10" />
        
        <div className="mt-8 flex flex-col md:flex-row justify-between gap-4 text-[10px] uppercase tracking-[0.2em] font-bold text-white/40">
          <p>© {new Date().getFullYear()} Youmna for Nutrition. All rights reserved.</p>
          <div className="flex items-center gap-3">
             <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse"></div>
             <span>Payment: PayTabs • Paymob • Stripe</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
