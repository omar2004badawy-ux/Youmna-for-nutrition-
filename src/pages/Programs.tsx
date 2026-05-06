import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Check, ArrowRight, Zap, Target, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Programs() {
  const { t } = useTranslation();

  const programs = [
    {
      title: "Transformation Sprint",
      subtitle: "3 Months Intensive",
      price: "1500 EGP",
      icon: Zap,
      features: [
        "Weekly 1-on-1 calls",
        "Personalized meal plans",
        "WhatsApp support",
        "Grocery shopping guides",
        "Progress tracking"
      ],
      popular: true
    },
    {
      title: "Lifestyle Reset",
      subtitle: "6 Months Sustainable",
      price: "2500 EGP",
      icon: Heart,
      features: [
        "Bi-weekly meetings",
        "Flexible dieting approach",
        "Mindset coaching",
        "Travel & social event guides",
        "Maintenance phase training"
      ],
      popular: false
    },
    {
      title: "Customized Strategy",
      subtitle: "Single Consultation",
      price: "500 EGP",
      icon: Target,
      features: [
        "In-depth 60 min session",
        "Metabolic assessment",
        "Sample day of eating",
        "Supplements overview",
        "Q&A session"
      ],
      popular: false
    }
  ];

  return (
    <div className="py-24 container mx-auto px-4 max-w-7xl">
      <div className="text-center max-w-3xl mx-auto mb-20">
        <Badge variant="outline" className="mb-4 border-secondary text-secondary font-bold uppercase tracking-widest px-4">Our Methodology</Badge>
        <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6 text-foreground tracking-tight">Choose Your Path to Health</h1>
        <p className="text-xl text-muted-foreground italic leading-relaxed">
          No two bodies are the same. Our programs are tailored to your metabolism, preferences, and Egyptian lifestyle.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {programs.map((program, i) => (
          <Card key={i} className={`relative flex flex-col h-full overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 bg-white ${program.popular ? 'border-primary ring-1 ring-primary/20 shadow-xl shadow-primary/5' : 'border-border shadow-sm'}`}>
            {program.popular && (
              <div className="absolute top-0 right-0">
                <div className="bg-primary text-white text-[10px] font-black uppercase tracking-[2px] px-10 py-1.5 rotate-45 translate-x-[35px] translate-y-[20px] shadow-md z-10">
                  Popular
                </div>
              </div>
            )}
            
            <CardHeader className="pt-12 px-8">
              <div className="w-16 h-16 bg-primary/5 rounded-[22px] flex items-center justify-center text-primary mb-8 border border-primary/10">
                <program.icon size={32} strokeWidth={1.5} />
              </div>
              <CardTitle className="text-2xl font-serif font-bold text-foreground">{program.title}</CardTitle>
              <CardDescription className="text-sm italic font-medium mt-1 text-muted-foreground">{program.subtitle}</CardDescription>
            </CardHeader>
            
            <CardContent className="flex-grow px-8 space-y-10">
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-serif font-black text-primary tracking-tighter">{program.price}</span>
              </div>
              
              <ul className="space-y-5">
                {program.features.map((feature, j) => (
                  <li key={j} className="flex items-start gap-4">
                    <div className="mt-1 bg-primary text-white rounded-full p-0.5 shadow-sm">
                      <Check size={12} strokeWidth={3} />
                    </div>
                    <span className="text-accent-foreground/80 text-sm font-medium leading-relaxed">{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            
            <CardFooter className="pb-12 px-8">
              <Link to="/booking" className="w-full">
                <Button 
                  variant={program.popular ? 'default' : 'outline'} 
                  className={`w-full h-14 text-sm font-bold uppercase tracking-widest rounded-xl transition-all shadow-md group ${
                    program.popular ? 'bg-primary hover:bg-primary/90 shadow-primary/20' : 'border-border hover:bg-muted text-accent-foreground'
                  }`}
                >
                  Book This Program
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
            </CardFooter>
          </Card>
        ))}
      </div>

      <div className="mt-20 bg-emerald-900 rounded-3xl p-12 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-800 rounded-full blur-3xl -z-0 translate-x-20 -translate-y-20 opacity-50" />
        <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <Badge variant="secondary" className="mb-4 bg-emerald-400/20 text-emerald-100 hover:bg-emerald-400/30 border-none px-3 py-1">Custom Corporate Plans</Badge>
            <h2 className="text-3xl font-bold mb-6">Looking for a Wellness Workshop for your team?</h2>
            <p className="text-emerald-100/80 mb-8 text-lg">
              We offer personalized corporate wellness programs for Egyptian startups and companies to boost employee energy and productivity.
            </p>
            <Button size="lg" className="bg-white text-emerald-900 hover:bg-emerald-50 rounded-full h-14 px-8">
              Inquire for Teams
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: "Group Sessions", val: "Monthly" },
              { label: "Energy Audits", val: "Individual" },
              { label: "Local Caterers", val: "Approved" },
              { label: "Daily Habits", val: "Mobile App" }
            ].map((stat, i) => (
              <div key={i} className="bg-white/10 backdrop-blur-sm border border-white/10 p-6 rounded-2xl">
                <div className="text-emerald-300 text-xs font-bold uppercase tracking-wider mb-1">{stat.label}</div>
                <div className="text-2xl font-bold">{stat.val}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
