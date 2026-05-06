import { useTranslation } from 'react-i18next';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Award, GraduationCap, Heart, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

export default function About() {
  const { t } = useTranslation();

  return (
    <div className="py-24 space-y-24">
      {/* Intro Section */}
      <section className="container mx-auto px-4 grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
           initial={{ opacity: 0, x: -30 }} 
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           className="space-y-6"
        >
          <Badge className="bg-primary/10 text-primary hover:bg-primary/20 border-none px-4 py-1 uppercase tracking-widest font-bold text-[10px]">MEET YOUR COACH</Badge>
          <h1 className="text-4xl md:text-6xl font-serif font-black text-foreground leading-tight">
            I'm Youmna, and I'm here to help you revolutionize your health.
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            With over 8 years of experience in clinical nutrition and lifestyle coaching, I've helped thousands of individuals in Egypt and the Middle East regain their confidence and energy.
          </p>
          <div className="space-y-4 pt-4">
            {[
              "Clinical Nutritionist (MSc)",
              "Certified Behavioral Coach",
              "Expert in Hormonal Health",
              "Passionate about Middle Eastern cuisine"
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 font-medium">
                <CheckCircle2 className="text-primary" size={20} />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }} 
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative px-6"
        >
          <div className="absolute inset-0 bg-primary/10 rounded-3xl -rotate-3 scale-105 -z-10" />
          <div className="rounded-3xl overflow-hidden aspect-[3/4] shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1976&auto=format&fit=crop" 
              alt="Youmna" 
              className="object-cover w-full h-full"
              referrerPolicy="no-referrer"
            />
          </div>
        </motion.div>
      </section>

      {/* Philosophy Section */}
      <section className="bg-slate-900 py-24 text-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                title: "Science First",
                desc: "No fads, no magic pills. Every plan is based on clinical data and metabolic science.",
                icon: GraduationCap
              },
              {
                title: "Lifestyle Balance",
                desc: "We don't believe in restriction. We believe in finding a way to enjoy Egyptian food while reaching your goals.",
                icon: Heart
              },
              {
                title: "Empathetic Support",
                desc: "Weight loss is emotional. I provide the mental support needed to stay consistent.",
                icon: Award
              }
            ].map((item, i) => (
              <div key={i} className="space-y-6">
                <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center text-primary">
                  <item.icon size={32} />
                </div>
                <h3 className="text-2xl font-bold">{item.title}</h3>
                <p className="text-slate-400 text-lg leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Qualifications List */}
      <section className="container mx-auto px-4 max-w-4xl">
        <h2 className="text-3xl font-bold mb-12 text-center">Professional Background</h2>
        <div className="space-y-8">
          {[
            { year: "2020 - Present", title: "Founder, Youmna Nutrition", desc: "Leading a team of coaches to provide holistic health services." },
            { year: "2016 - 2020", title: "Senior Nutritionist, Cairo Medical Center", desc: "Specializing in diabetic care and weight management." },
            { year: "2015", title: "MSc in Clinical Nutrition", desc: "Cairo University - Excellence with Honors." }
          ].map((exp, i) => (
            <div key={i} className="flex flex-col md:flex-row gap-6 md:gap-12 pb-8 border-b border-slate-100 last:border-0">
              <div className="text-primary font-bold whitespace-nowrap">{exp.year}</div>
              <div className="space-y-2">
                <h4 className="text-xl font-bold">{exp.title}</h4>
                <p className="text-muted-foreground">{exp.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
