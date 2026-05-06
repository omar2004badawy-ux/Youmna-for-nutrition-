import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { motion } from 'motion/react';
import { Info, Calculator } from 'lucide-react';

export default function BMICalculator() {
  const { t } = useTranslation();
  const [weight, setWeight] = useState<string>('');
  const [height, setHeight] = useState<string>('');
  const [result, setResult] = useState<number | null>(null);
  const [category, setCategory] = useState<string>('');

  const calculateBMI = () => {
    const w = parseFloat(weight);
    const h = parseFloat(height) / 100; // convert to meters
    if (w > 0 && h > 0) {
      const bmi = w / (h * h);
      setResult(parseFloat(bmi.toFixed(1)));
      
      if (bmi < 18.5) setCategory('Underweight');
      else if (bmi < 25) setCategory('Normal weight');
      else if (bmi < 30) setCategory('Overweight');
      else setCategory('Obese');
    }
  };

  return (
    <div className="py-24 container mx-auto px-4 max-w-4xl">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold mb-4">{t('bmi.title')}</h1>
        <p className="text-muted-foreground max-w-xl mx-auto">
          Understand your body composition with our simple scientific tool. BMI is a screening tool that can indicate whether a person is underweight, has a healthy weight, is overweight, or has obesity.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 items-start">
        <Card className="shadow-2xl border-border bg-white rounded-3xl overflow-hidden">
          <CardHeader className="bg-primary text-white p-8">
            <CardTitle className="flex items-center gap-2 text-2xl font-serif">
              <Calculator className="text-white/80" />
              Check Your Health
            </CardTitle>
            <CardDescription className="text-white/70 italic">Enter your stats to see your result instantly.</CardDescription>
          </CardHeader>
          <CardContent className="p-8 space-y-6">
            <div className="space-y-3">
              <Label htmlFor="weight" className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground">{t('bmi.weight')}</Label>
              <Input
                id="weight"
                type="number"
                placeholder="e.g. 70"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="bg-background border-none h-12 rounded-xl italic focus-visible:ring-primary"
              />
            </div>
            <div className="space-y-3">
              <Label htmlFor="height" className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground">{t('bmi.height')}</Label>
              <Input
                id="height"
                type="number"
                placeholder="e.g. 175"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                className="bg-background border-none h-12 rounded-xl italic focus-visible:ring-primary"
              />
            </div>
            <Button onClick={calculateBMI} className="w-full h-14 text-sm font-bold uppercase tracking-widest bg-secondary hover:bg-secondary/90 transition-all rounded-xl shadow-lg shadow-secondary/20">
              {t('bmi.calculate')} My Score
            </Button>

            {result !== null && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-8 p-8 bg-muted rounded-[32px] border border-accent text-center"
              >
                <div className="text-[10px] font-black uppercase tracking-[0.3em] text-secondary mb-2">Your BMI Score</div>
                <div className="text-6xl font-serif font-black text-foreground mb-3">{result}</div>
                <div className={`text-sm italic font-bold px-4 py-1.5 rounded-full inline-block ${
                  category === 'Normal weight' ? 'bg-primary/10 text-primary' : 'bg-secondary/10 text-secondary'
                }`}>
                  {category}
                </div>
              </motion.div>
            )}
          </CardContent>
        </Card>

        <div className="space-y-8 lg:pt-8">
          <div className="bg-white/50 backdrop-blur-sm border border-border p-10 rounded-[40px] shadow-sm space-y-6">
            <h3 className="text-2xl font-serif text-accent-foreground flex items-center gap-2">
              <Info className="text-secondary" size={24} />
              The Scale of Wellness
            </h3>
            <div className="space-y-1">
              {[
                { range: "Below 18.5", label: "Underweight", color: "text-[#d4a373]" },
                { range: "18.5 – 24.9", label: "Healthy Weight", color: "text-primary" },
                { range: "25.0 – 29.9", label: "Overweight", color: "text-[#d4a373]" },
                { range: "30.0 or Above", label: "Obesity", color: "text-rose-600" },
              ].map((item, i) => (
                <div key={i} className="flex justify-between items-center py-4 border-b border-border last:border-0">
                  <span className="text-sm font-medium italic text-muted-foreground">{item.range}</span>
                  <span className={`text-xs font-black uppercase tracking-widest ${item.color}`}>{item.label}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="p-8 border-2 border-dashed rounded-3xl border-slate-200">
            <h4 className="font-bold mb-2">Next Steps</h4>
            <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
              BMI results are just the beginning. Book a consultation with Youmna to discuss your full metabolic profile and create a healthy plan.
            </p>
            <Button variant="outline" className="w-full">Book Analysis</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
