import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Calendar as CalendarIcon, Clock, Video, MapPin, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

export default function Booking() {
  const { t } = useTranslation();

  return (
    <div className="py-24 container mx-auto px-4 max-w-6xl">
      <div className="grid lg:grid-cols-2 gap-16 items-start">
        <div className="space-y-8">
          <div className="space-y-4">
            <Badge className="bg-primary/10 text-primary border-none text-xs uppercase tracking-widest px-3 py-1">Booking</Badge>
            <h1 className="text-4xl md:text-6xl font-black leading-tight">Start Your Transformation Today</h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Book your initial consultation to discuss your goals and choose the program that fits your life.
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100 transition-hover hover:border-primary/20">
              <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center text-primary">
                <Video size={20} />
              </div>
              <div className="space-y-1">
                <h4 className="font-bold">Online Consultation</h4>
                <p className="text-sm text-muted-foreground">Available via Zoom or WhatsApp video call globally.</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100 transition-hover hover:border-primary/20">
              <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center text-primary">
                <MapPin size={20} />
              </div>
              <div className="space-y-1">
                <h4 className="font-bold">In-Clinic Visit</h4>
                <p className="text-sm text-muted-foreground">Visit our clinic in Maadi, Cairo for in-person analysis.</p>
              </div>
            </div>
          </div>

          <div className="p-8 border-2 border-primary/20 bg-primary/[0.02] rounded-3xl space-y-6">
            <h3 className="font-bold text-lg">What to expect:</h3>
            <ul className="space-y-3">
              {[
                "60 min deep-dive assessment",
                "Metabolic history review",
                "Initial body composition analysis",
                "Q&A about your specific concerns",
                "Personalized roadmap suggestion"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-sm font-medium">
                  <CheckCircle2 className="text-emerald-500" size={18} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Card className="shadow-2xl border-none ring-1 ring-slate-100 rounded-3xl overflow-hidden overflow-y-auto">
          <CardHeader className="bg-slate-900 text-white p-8 space-y-2">
            <CardTitle className="text-2xl font-bold">Schedule Your Session</CardTitle>
            <CardDescription className="text-slate-400">Fill in the details and we'll reach out to confirm.</CardDescription>
          </CardHeader>
          <CardContent className="p-8 space-y-8">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">First Name</Label>
                <Input id="firstName" placeholder="e.g. Aly" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Last Name</Label>
                <Input id="lastName" placeholder="e.g. Ibrahim" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="aly@example.com" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Phone (WhatsApp)</Label>
              <Input id="phone" type="tel" placeholder="+20 1..." />
            </div>

            <div className="space-y-4">
              <Label>Preferred Consultation Type</Label>
              <div className="grid grid-cols-2 gap-4">
                <button className="flex flex-col items-center gap-2 p-4 border rounded-2xl hover:border-primary hover:bg-primary/5 transition-all focus:outline-none focus:ring-2 focus:ring-primary group">
                  <Video size={24} className="group-hover:text-primary" />
                  <span className="text-sm font-bold">Online</span>
                </button>
                <button className="flex flex-col items-center gap-2 p-4 border rounded-2xl hover:border-primary hover:bg-primary/5 transition-all focus:outline-none focus:ring-2 focus:ring-primary group">
                  <MapPin size={24} className="group-hover:text-primary" />
                  <span className="text-sm font-bold">In-Clinic</span>
                </button>
              </div>
            </div>

            <Button className="w-full h-14 text-lg font-bold rounded-2xl shadow-lg shadow-primary/20">
              Request Appointment
            </Button>
            
            <p className="text-center text-xs text-muted-foreground">
              By clicking, you agree to our Terms of Service. We usually confirm bookings within 2-4 hours.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
