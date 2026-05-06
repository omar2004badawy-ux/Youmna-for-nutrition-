import { useTranslation } from 'react-i18next';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { MessageCircle, Mail, MapPin, Phone, Instagram, Facebook } from 'lucide-react';

export default function Contact() {
  const { t } = useTranslation();

  return (
    <div className="py-24 space-y-24">
      {/* Contact Info Header */}
      <section className="container mx-auto px-4 grid lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <div className="space-y-4">
            <h1 className="text-4xl md:text-6xl font-black leading-tight">Get in Touch</h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Have questions about our programs or want to book a corporate workshop? We're here to help.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-1 gap-6">
            {[
              { icon: Mail, label: "Email", val: "info@youmnanutrition.com" },
              { icon: Phone, label: "Phone", val: "+20 123 456 7890" },
              { icon: MapPin, label: "Location", val: "Maadi, Cairo, Egypt" }
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4 p-6 rounded-3xl bg-slate-50 border border-slate-100">
                <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center text-primary shrink-0">
                  <item.icon size={24} />
                </div>
                <div>
                  <div className="text-xs font-bold text-muted-foreground uppercase tracking-wider">{item.label}</div>
                  <div className="text-lg font-bold">{item.val}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex gap-4">
             <a href="#" className="flex items-center gap-2 px-6 py-3 rounded-full bg-slate-900 text-white hover:bg-slate-800 transition-colors">
               <Instagram size={20} />
               <span className="font-bold">Instagram</span>
             </a>
             <a href="#" className="flex items-center gap-2 px-6 py-3 rounded-full bg-[#1877F2] text-white hover:bg-[#166fe5] transition-colors">
               <Facebook size={20} />
               <span className="font-bold">Facebook</span>
             </a>
          </div>
        </div>

        <Card className="shadow-2xl border-none ring-1 ring-slate-100 rounded-3xl overflow-hidden">
          <CardContent className="p-8 space-y-8">
            <h3 className="text-2xl font-bold">Send us a message</h3>
            <div className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" placeholder="John Doe" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="john@example.com" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="subject">Subject</Label>
                <Input id="subject" placeholder="General Inquiry" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <textarea 
                  id="message" 
                  className="w-full min-h-[150px] rounded-2xl border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  placeholder="How can we help?"
                />
              </div>
              <Button className="w-full h-14 text-lg font-bold rounded-2xl shadow-lg shadow-primary/20">
                Send Message
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Map Section */}
      <section className="h-[400px] bg-slate-200 relative grayscale hover:grayscale-0 transition-all duration-500 overflow-hidden rounded-3xl mx-4 container">
         {/* Placeholder for map - in real app use Google Maps API */}
         <div className="absolute inset-0 flex items-center justify-center bg-slate-100">
            <div className="text-center space-y-4">
              <MapPin size={48} className="text-primary mx-auto animate-bounce" />
              <p className="font-bold text-xl text-slate-400">Interactive Map Preview</p>
            </div>
         </div>
      </section>
    </div>
  );
}
