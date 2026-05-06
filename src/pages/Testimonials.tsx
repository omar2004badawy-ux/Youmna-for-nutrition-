import { useTranslation } from 'react-i18next';
import { Card, CardContent } from '@/components/ui/card';
import { Star, Quote } from 'lucide-react';
import { motion } from 'motion/react';

export default function Testimonials() {
  const { t } = useTranslation();

  const testimonials = [
    {
      name: "Ahmed S.",
      location: "Maadi",
      title: "Lost 22kg in 5 months",
      quote: "Youmna changed my entire outlook on food. I used to think dieting meant starving. Now I eat my favorite Egyptian dishes and still lose weight!",
      image: "https://i.pravatar.cc/150?u=ahmed"
    },
    {
      name: "Sarah M.",
      location: "Zamalek",
      title: "Fixed my PCOS symptoms",
      quote: "The personalized plan focused on my hormonal health. My energy levels are at an all-time high and my symptoms have significantly improved.",
      image: "https://i.pravatar.cc/150?u=sarah"
    },
    {
      name: "Layla K.",
      location: "New Cairo",
      title: "Sustainable habits",
      quote: "The best part is the mindset coaching. I haven't 'dieted' in a year, I just have a new lifestyle that I love.",
      image: "https://i.pravatar.cc/150?u=layla"
    },
    {
      name: "Omar T.",
      location: "Sheikh Zayed",
      title: "Muscle gain & fat loss",
      quote: "Professionalism at its best. The calculations were precise and the results followed exactly as planned.",
      image: "https://i.pravatar.cc/150?u=omar"
    },
    {
      name: "Mona F.",
      location: "Heliopolis",
      title: "Wedding prep success",
      quote: "I wanted to look my best for my big day. Youmna's 3-month sprint was exactly what I needed—healthy and effective.",
      image: "https://i.pravatar.cc/150?u=mona"
    }
  ];

  return (
    <div className="py-24 space-y-24">
      {/* Header */}
      <section className="container mx-auto px-4 text-center max-w-3xl">
        <h1 className="text-4xl md:text-6xl font-serif font-black mb-8 leading-tight tracking-tight text-foreground">Transformation Stories</h1>
        <p className="text-xl text-muted-foreground leading-relaxed italic">
          Real people, real results. We take pride in the sustainable changes our clients achieve through dedicated coaching.
        </p>
      </section>

      {/* Testimonials Grid */}
      <section className="container mx-auto px-4">
        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
          {testimonials.map((test, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="break-inside-avoid"
            >
              <Card className="bg-white border-slate-100 shadow-lg hover:shadow-xl transition-shadow overflow-hidden group">
                <CardContent className="p-8 space-y-6">
                  <div className="flex justify-between items-start">
                    <div className="flex text-amber-400">
                      {[1, 2, 3, 4, 5].map((s) => <Star key={s} size={16} fill="currentColor" />)}
                    </div>
                    <Quote className="text-primary/10 group-hover:text-primary/20 transition-colors" size={40} />
                  </div>
                  
                  <p className="text-lg font-medium text-slate-800 leading-relaxed italic">
                    "{test.quote}"
                  </p>
                  
                  <div className="flex items-center gap-4 pt-4 border-t border-slate-50">
                    <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-primary/20">
                      <img src={test.image} alt={test.name} referrerPolicy="no-referrer" />
                    </div>
                    <div>
                      <div className="font-bold text-slate-900">{test.name}</div>
                      <div className="text-xs text-muted-foreground">{test.location} • {test.title}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary py-24 text-white text-center">
        <div className="container mx-auto px-4 max-w-2xl">
          <h2 className="text-3xl font-bold mb-6">Ready to be our next success story?</h2>
          <p className="text-primary-foreground/80 mb-10 text-lg leading-relaxed">
            Your journey starts with a single decision. Let's make it a healthy one.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="h-14 px-8 text-lg font-bold">Start Your Journey</Button>
            <Button size="lg" variant="outline" className="h-14 px-8 text-lg font-bold border-white/20 hover:bg-white/10">View Programs</Button>
          </div>
        </div>
      </section>
    </div>
  );
}
