import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar, Clock, ChevronRight, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';

export default function Blog() {
  const { t } = useTranslation();

  const posts = [
    {
      title: "5 Healthy Egyptian Breakfasts That Aren’t Just Foul",
      desc: "Revolutionize your morning routine with these familiar ingredients prepared in surprisingly healthy ways.",
      date: "May 12, 2026",
      readTime: "5 min read",
      category: "Recipes",
      image: "https://images.unsplash.com/photo-1541518763029-4386ec230ca7?q=80&w=2070&auto=format&fit=crop"
    },
    {
      title: "Understanding PCOS: A Metabolic Perspective",
      desc: "How your diet affects insulin sensitivity and hormonal balance, and why it matters for Cairo's women.",
      date: "May 8, 2026",
      readTime: "8 min read",
      category: "Health",
      image: "https://images.unsplash.com/photo-1505576399279-565b52d4ac71?q=80&w=1974&auto=format&fit=crop"
    },
    {
      title: "How to Stay Healthy During Ramadan",
      desc: "A comprehensive guide to managing your sugar levels and energy during the holy month.",
      date: "May 1, 2026",
      readTime: "10 min read",
      category: "Lifestyle",
      image: "https://images.unsplash.com/photo-1528660493888-ab6f4761e036?q=80&w=1974&auto=format&fit=crop"
    },
    {
      title: "The Truth About Intermittent Fasting",
      desc: "Is it a fad or a miracle? We dive into the science behind IF and who should avoid it.",
      date: "April 25, 2026",
      readTime: "6 min read",
      category: "Science",
      image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=2070&auto=format&fit=crop"
    }
  ];

  return (
    <div className="py-24 container mx-auto px-4 max-w-6xl">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
        <div className="space-y-4">
          <Badge className="bg-primary/10 text-primary border-none">HEALTH HUB</Badge>
          <h1 className="text-4xl md:text-6xl font-black">Nutrition Insights</h1>
          <p className="text-xl text-muted-foreground max-w-xl">
            Articles and guides designed to help you navigate healthy living in Egypt.
          </p>
        </div>
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
          <Input placeholder="Search articles..." className="pl-10 h-12 rounded-full" />
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-12">
        {posts.map((post, i) => (
          <Card key={i} className="group border-none shadow-none bg-transparent overflow-hidden">
            <div className="relative overflow-hidden rounded-3xl aspect-[16/9] mb-6">
              <img 
                src={post.image} 
                alt={post.title} 
                className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <Badge className="absolute top-4 left-4 bg-white/90 backdrop-blur-md text-slate-900 border-none shadow-lg">
                {post.category}
              </Badge>
            </div>
            
            <CardHeader className="p-0 space-y-4">
              <div className="flex items-center gap-4 text-xs font-semibold text-muted-foreground uppercase tracking-widest">
                <span className="flex items-center gap-1"><Calendar size={14} /> {post.date}</span>
                <span className="flex items-center gap-1"><Clock size={14} /> {post.readTime}</span>
              </div>
              <CardTitle className="text-2xl md:text-3xl font-bold group-hover:text-primary transition-colors cursor-pointer">
                {post.title}
              </CardTitle>
              <CardDescription className="text-lg leading-relaxed line-clamp-2">
                {post.desc}
              </CardDescription>
            </CardHeader>
            
            <div className="pt-6">
              <Button variant="ghost" className="p-0 font-bold hover:bg-transparent group/btn">
                Read Article
                <ChevronRight className="ml-1 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
              </Button>
            </div>
          </Card>
        ))}
      </div>

      <div className="mt-24 p-12 bg-slate-50 rounded-[40px] text-center space-y-8 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]">
        <h2 className="text-3xl font-bold">Never miss a health tip</h2>
        <p className="text-muted-foreground max-w-md mx-auto">
          Join 5,000+ others getting weekly nutrition science and recipes delivered to their inbox.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
          <Input placeholder="your@email.com" className="h-14 rounded-full px-6" />
          <Button size="lg" className="h-14 px-8 rounded-full shadow-lg shadow-primary/20">Subscribe</Button>
        </div>
      </div>
    </div>
  );
}
