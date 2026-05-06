import { useTranslation } from 'react-i18next';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const toggleLanguage = () => {
    const newLang = i18n.language === 'en' ? 'ar' : 'en';
    i18n.changeLanguage(newLang);
    document.documentElement.dir = newLang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = newLang;
  };

  useEffect(() => {
    document.documentElement.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);

  const navLinks = [
    { name: t('nav.home'), path: '/' },
    { name: t('nav.programs'), path: '/programs' },
    { name: t('nav.bmi'), path: '/bmi' },
    { name: t('nav.blog'), path: '/blog' },
    { name: t('nav.testimonials'), path: '/testimonials' },
    { name: t('nav.about'), path: '/about' },
    { name: t('nav.contact'), path: '/contact' },
  ];

  return (
    <nav className="sticky top-0 z-40 w-full border-b border-border bg-white/50 backdrop-blur-md">
      <div className="container mx-auto px-12 h-20 flex items-center justify-between">
        <Link to="/" className="text-xl font-serif font-bold tracking-tight text-primary flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-serif text-xl shadow-sm">Y</div>
          <span className="hidden sm:inline">Youmna <span className="font-sans font-light text-[#8b7e66]">Nutrition</span></span>
        </Link>

        {/* Desktop Navbar */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-medium transition-all hover:text-primary ${
                location.pathname === link.path ? 'text-primary border-b-2 border-primary pb-0.5' : 'text-accent-foreground/80'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <Button 
            variant="outline" 
            size="sm" 
            onClick={toggleLanguage} 
            className="rounded-full border-secondary text-secondary hover:bg-secondary hover:text-white transition-colors gap-2"
          >
            <Globe className="h-4 w-4" />
            {i18n.language === 'en' ? 'العربية' : 'English'}
          </Button>
          <Link to="/booking">
            <Button size="sm" className="bg-primary hover:bg-primary/90 text-white shadow-md shadow-primary/10 rounded-xl">
              {t('nav.booking')}
            </Button>
          </Link>
        </div>

        {/* Mobile Navbar */}
        <div className="flex lg:hidden items-center gap-4">
          <Button variant="ghost" size="icon" onClick={toggleLanguage}>
            <Globe className="h-5 w-5" />
          </Button>
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side={i18n.language === 'ar' ? 'right' : 'left'} className="flex flex-col gap-6 pt-12">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`text-lg font-medium ${
                    location.pathname === link.path ? 'text-primary' : 'text-muted-foreground'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <Link to="/booking" onClick={() => setIsOpen(false)}>
                <Button className="w-full">{t('nav.booking')}</Button>
              </Link>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
