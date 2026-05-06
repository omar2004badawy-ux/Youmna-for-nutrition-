import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, TrendingUp, Users, Apple } from 'lucide-react';
import { motion } from 'motion/react';

export default function Home() {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center pt-8 overflow-hidden bg-background">
        <div className="container mx-auto px-12 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-center gap-8"
          >
            <div className="space-y-4">
              <h2 className="text-sm uppercase tracking-[0.2em] text-secondary font-bold italic">Evolve Your Lifestyle</h2>
              <h1 className="text-6xl md:text-7xl font-serif leading-[1.1] text-foreground">
                Transforming Lives <br/>Through <span className="text-primary italic">Mindful Eating.</span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-lg italic">
                {t('hero.subtitle')} Specifically designed for the MENA lifestyle.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Link to="/booking">
                <button className="px-8 py-4 bg-primary text-white rounded-xl shadow-lg shadow-primary/20 font-semibold hover:translate-y-[-2px] transition-all">
                  {t('hero.cta')}
                </button>
              </Link>
              <Link to="/programs">
                <button className="px-8 py-4 bg-white border border-border text-accent-foreground rounded-xl font-semibold hover:bg-muted transition-all">
                  {t('nav.programs')}
                </button>
              </Link>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-6 border-t border-border pt-8">
              <div>
                <p className="text-2xl md:text-3xl font-serif text-primary">500+</p>
                <p className="text-[10px] uppercase tracking-wider text-[#8b7e66] font-bold">Transformations</p>
              </div>
              <div>
                <p className="text-2xl md:text-3xl font-serif text-primary">12k</p>
                <p className="text-[10px] uppercase tracking-wider text-[#8b7e66] font-bold">Consultations</p>
              </div>
              <div>
                <p className="text-2xl md:text-3xl font-serif text-primary">4.9/5</p>
                <p className="text-[10px] uppercase tracking-wider text-[#8b7e66] font-bold">Client Rating</p>
              </div>
            </div>
          </motion.div>

          {/* Hero Image / Secondary Section */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative flex flex-col gap-6"
          >
            <div className="bg-white p-8 rounded-3xl shadow-xl shadow-accent-foreground/5 border border-border relative z-10 hover:shadow-2xl transition-shadow">
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-serif text-2xl text-accent-foreground">{t('bmi.title')}</h3>
                <span className="text-[10px] bg-muted px-2 py-1 rounded text-[#8b7e66] font-bold uppercase">Quick Check</span>
              </div>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="flex-1">
                    <label className="text-[10px] text-[#8b7e66] font-bold uppercase block mb-1">{t('bmi.weight')}</label>
                    <div className="w-full bg-background border-none rounded-lg p-3 text-sm text-muted-foreground italic">e.g. 70kg</div>
                  </div>
                  <div className="flex-1">
                    <label className="text-[10px] text-[#8b7e66] font-bold uppercase block mb-1">{t('bmi.height')}</label>
                    <div className="w-full bg-background border-none rounded-lg p-3 text-sm text-muted-foreground italic">e.g. 175cm</div>
                  </div>
                </div>
                <Link to="/bmi">
                  <button className="w-full mt-2 py-4 bg-secondary text-white rounded-xl text-sm font-bold uppercase tracking-wider hover:bg-secondary/90 transition-colors shadow-md shadow-secondary/20">
                    Calculate My Health Score
                  </button>
                </Link>
              </div>
            </div>

            <div className="flex-1 min-h-[300px] bg-primary rounded-[32px] overflow-hidden relative group shadow-lg">
              <img 
                src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=2053&auto=format&fit=crop" 
                alt="Healthy Meal" 
                className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-700" 
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-8 text-white">
                <p className="text-xs uppercase tracking-widest opacity-80 mb-2">Featured Program</p>
                <h4 className="text-3xl font-serif">The MENA Wellness Prep</h4>
                <p className="text-sm opacity-90 mt-2 italic max-w-xs">3-month holistic plan designed for your unique metabolism.</p>
              </div>
              <div className="absolute top-6 right-6 bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full text-[10px] font-bold text-white border border-white/30 uppercase tracking-widest">
                New Launch
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Youmna Nutrition?</h2>
            <p className="text-muted-foreground">We focus on sustainable results through science-backed methods and emotional support.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Bilingual Coaching", desc: "Available in Arabic & English to ensure clear communication and cultural context.", icon: Globe },
              { title: "Egyptian Market Focus", desc: "Plans designed around local Egyptian food habits and accessible ingredients.", icon: CheckCircle2 },
              { title: "Smart BMI Tools", desc: "Scientific tools to track your body composition and progress accurately.", icon: TrendingUp }
            ].map((feature, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6">
                  <feature.icon size={24} />
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
