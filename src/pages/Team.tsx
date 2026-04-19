import { motion } from 'motion/react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Linkedin, Mail, Twitter } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export default function Team() {
  const students = [
    {
      name: "Ali Hassan",
      role: "Product Formulation",
      intro: "Specializing in the rheological properties of alternative flours and structural stability in functional baking under clinical supervision.",
      image: "https://picsum.photos/seed/researcher-male-1/400/400"
    },
    {
      name: "Sarah Ahmed",
      role: "Nutrition Profiling",
      intro: "Focusing on the glycemic index mapping and bioavailability of micronutrients in fortified bakery and confectionery systems.",
      image: "https://picsum.photos/seed/researcher-female-1/400/400"
    },
    {
      name: "Zainab Malik",
      role: "R&D Specialist",
      intro: "Expert in shelf-life extension and clean-label preservation techniques for active-ingredient cakes and functional snacks.",
      image: "https://picsum.photos/seed/researcher-female-2/400/400"
    }
  ];

  return (
    <div className="flex flex-col pb-32">
      {/* Header */}
      <section className="bg-brand-900 py-32 text-brand-50 relative overflow-hidden">
        <div className="container mx-auto px-4 text-center space-y-6 relative z-10">
          <Badge className="bg-brand-400 text-brand-900 border-none px-4 py-1.5 rounded-full font-bold uppercase tracking-widest text-[10px]">Academic Excellence</Badge>
          <h1 className="text-5xl md:text-7xl font-serif font-bold">The Innovators</h1>
          <p className="text-brand-200 text-xl max-w-2xl mx-auto font-medium">Meet the researchers bringing functional bakery to the modern world.</p>
        </div>
      </section>

      {/* HOD Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-16 items-center">
              <div className="md:col-span-5">
                <div className="aspect-[4/5] rounded-[3rem] overflow-hidden shadow-premium relative group">
                  <img src="https://picsum.photos/seed/senior-scientist-portrait/800/1000" className="h-full w-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-900/80 via-transparent to-transparent" />
                  <div className="absolute bottom-10 left-10">
                    <p className="text-white font-serif text-3xl font-bold">Dr. Robert Vance</p>
                    <p className="text-brand-300 font-bold uppercase tracking-widest text-xs mt-1">Head of Department</p>
                  </div>
                </div>
              </div>
              <div className="md:col-span-7 space-y-8">
                <div className="space-y-4">
                  <Badge variant="outline" className="border-brand-200 text-brand-500 rounded-full px-4 py-1 font-bold uppercase tracking-widest text-[10px]">Visionary Leadership</Badge>
                  <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-900">Academic Visionary</h2>
                </div>
                <div className="space-y-6 text-lg text-brand-600 leading-relaxed font-medium">
                  <p>
                    Under the expert supervision of Dr. Robert Vance, the department has established a specialized bakery and confectionery laboratory dedicated to nutrient-dense formulation. His vision bridges the gap between traditional food production and modern nutritional requirement benchmarks.
                  </p>
                  <p>
                    By integrating principles of Nutrition and Food Science, he ensures that every product developed in our lab meets the highest standards of safety, acceptability, and functional efficacy.
                  </p>
                </div>
                <div className="flex gap-4 pt-4">
                    <button className="h-12 w-12 rounded-xl bg-brand-50 flex items-center justify-center text-brand-900 hover:bg-brand-900 hover:text-white transition-all">
                        <Linkedin className="h-5 w-5" />
                    </button>
                    <button className="h-12 w-12 rounded-xl bg-brand-50 flex items-center justify-center text-brand-900 hover:bg-brand-900 hover:text-white transition-all">
                        <Mail className="h-5 w-5" />
                    </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Students Section */}
      <section className="py-24 bg-brand-50/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl font-serif font-bold text-brand-900">The Research Core</h2>
            <p className="text-brand-600 font-medium max-w-2xl mx-auto">Talented students leading the formulations, nutrition profiling, and R&D for the NutriBake initiative.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {students.map((student, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="border-brand-200 shadow-soft rounded-[2.5rem] overflow-hidden bg-white h-full hover:shadow-premium transition-all">
                  <div className="aspect-square overflow-hidden">
                    <img src={student.image} className="h-full w-full object-cover grayscale hover:grayscale-0 transition-all duration-500" />
                  </div>
                  <CardContent className="p-10 space-y-4">
                    <div className="space-y-1">
                      <h3 className="text-2xl font-serif font-bold text-brand-900">{student.name}</h3>
                      <p className="text-brand-500 font-bold uppercase tracking-widest text-[10px]">{student.role}</p>
                    </div>
                    <Separator className="bg-brand-100" />
                    <p className="text-brand-600 font-medium text-sm leading-relaxed">{student.intro}</p>
                    <div className="flex gap-3 pt-2">
                       <Linkedin className="h-4 w-4 text-brand-300 cursor-pointer hover:text-brand-900 transition-colors" />
                       <Mail className="h-4 w-4 text-brand-300 cursor-pointer hover:text-brand-900 transition-colors" />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
