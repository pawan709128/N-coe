import { Card, CardContent } from './ui/card';
import { 
  Search, 
  Users, 
  Lightbulb, 
  Target, 
  Network, 
  Rocket, 
  GraduationCap, 
  Map 
} from 'lucide-react';

export function BridgingGap() {
  const initiatives = [
    {
      icon: Search,
      title: 'Research Incentivization and Productization',
      description: 'Transform academic research into market-ready products',
    },
    {
      icon: Users,
      title: 'Industry & Academia Connect',
      description: 'Bridge the gap between research institutions and industry needs',
    },
    {
      icon: Lightbulb,
      title: 'Co-creation of Security Concepts & Products',
      description: 'Collaborative development of innovative cybersecurity solutions',
    },
    {
      icon: Target,
      title: 'White Space Technology Identification',
      description: 'Identify and develop technologies in underserved market segments',
    },
    {
      icon: Network,
      title: 'Establishment of a Robust Academic Network',
      description: 'Create a comprehensive network of research institutions',
    },
    {
      icon: Rocket,
      title: 'Support for National R&D Initiatives',
      description: 'Contribute to national cybersecurity research and development goals',
    },
    {
      icon: GraduationCap,
      title: 'Skill Development & Capacity Building',
      description: 'Enhance cybersecurity skills across academic and industry professionals',
    },
    {
      icon: Map,
      title: 'Building Academic Roadmap for Cybersecurity and Critical Technologies',
      description: 'Strategic planning for future cybersecurity education and research',
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Bridging the Gap:{' '}
            <span className="text-gray-300">Turning Research Outcomes into Marketable Products</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-400 mx-auto rounded-full" />
          <p className="text-gray-300 mt-6 max-w-3xl mx-auto text-lg">
            Our comprehensive approach to transforming academic research into commercial success stories
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {initiatives.map((initiative, index) => {
            const Icon = initiative.icon;
            return (
              <Card 
                key={index} 
                className="bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/20 transition-all duration-300 group"
              >
                <CardContent className="p-6 h-full">
                  <div className="flex flex-col h-full">
                    <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-white/30 transition-colors">
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="font-semibold text-white mb-3 text-lg leading-tight">
                      {initiative.title}
                    </h3>
                    <p className="text-gray-300 leading-relaxed flex-1 text-sm">
                      {initiative.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <div className="inline-flex items-center justify-center p-6 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20">
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">8</div>
              <div className="text-gray-300 text-sm uppercase tracking-wide">Key Initiatives</div>
            </div>
            <div className="mx-8 w-px h-12 bg-white/20" />
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">100+</div>
              <div className="text-gray-300 text-sm uppercase tracking-wide">Research Projects</div>
            </div>
            <div className="mx-8 w-px h-12 bg-white/20" />
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">50+</div>
              <div className="text-gray-300 text-sm uppercase tracking-wide">Products Launched</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}