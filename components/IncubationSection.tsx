import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { ExternalLink, Play } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function IncubationSection() {
  return (
    <section className="py-20 bg-gradient-to-b from-gray-900 via-purple-900 to-violet-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            Incubate / Accelerate{' '}
            <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              your startup with National CoE
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-400 mx-auto rounded-full" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image Section */}
          <div className="relative">
            <div className="aspect-[4/3] relative overflow-hidden rounded-3xl bg-gradient-to-br from-purple-800 to-blue-900">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1732284081090-8880f1e1905b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdGFydHVwJTIwaW5ub3ZhdGlvbiUyMHdvcmtzcGFjZXxlbnwxfHx8fDE3NTc2NDc0MDh8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Startup innovation workspace"
                className="w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-purple-900/80 via-transparent to-transparent" />
              
              {/* Video Play Button */}
              <div className="absolute bottom-6 left-6">
                <Button 
                  variant="secondary" 
                  className="bg-white/95 hover:bg-white text-purple-900 rounded-full px-6 py-3 font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <Play className="mr-2 h-4 w-4" />
                  Watch Facility Video
                </Button>
              </div>
            </div>

            {/* Decorative elements */}
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-gradient-to-br from-cyan-400/40 to-purple-400/40 rounded-3xl blur-2xl animate-pulse" />
            <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-gradient-to-br from-purple-400/40 to-pink-400/40 rounded-2xl blur-xl animate-pulse delay-1000" />
          </div>

          {/* Content Section */}
          <div className="space-y-8">
            <div className="space-y-6">
              <p className="text-lg text-gray-200 leading-relaxed">
                Equipped with state-of-the-art infrastructure and driven by a robust industry-academia 
                collaboration, National CoE offers a symbiotic ecosystem dedicated to fostering 
                cybersecurity technology development in India.
              </p>
              
              <p className="text-lg text-gray-200 leading-relaxed">
                NCoE's meticulously designed incubation/acceleration program is focused on translating 
                viable cybersecurity concepts into tangible, market-ready solutions. Designed to expedite 
                a startup's journey up the global business ladder, the program ensures scalability and 
                global competitiveness.
              </p>
              
              <p className="text-lg text-gray-200 leading-relaxed">
                Embrace the opportunity to showcase your innovation and accelerate your startup journey 
                with National CoE.
              </p>
            </div>

            <div className="pt-4">
              <Button size="lg" className="bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white px-10 py-4 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border-0">
                Apply Now
                <ExternalLink className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}