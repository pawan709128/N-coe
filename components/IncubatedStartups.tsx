import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { ExternalLink, MapPin, Tag } from 'lucide-react';

export function IncubatedStartups() {
  const startups = [
    {
      name: 'Zindagi Technologies Private Limited',
      solution: 'We help enterprises and government agencies build secure, scalable digital infrastructure by addressing cybersecurity, automation, and compliance needs—using open-source technologies, AI, and cloud-native platforms tailored to critical environments.',
      state: 'Delhi, India',
      category: 'Cyber Awareness & Training',
      logo: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100&h=100&fit=crop&crop=center',
    },
    {
      name: 'SecureNet Solutions',
      solution: 'Advanced network security platform providing real-time threat detection and automated response capabilities for enterprise environments.',
      state: 'Bangalore, India',
      category: 'Network Security',
      logo: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=100&h=100&fit=crop&crop=center',
    },
    {
      name: 'CyberGuard AI',
      solution: 'AI-powered cybersecurity platform that uses machine learning to predict and prevent cyber attacks before they occur.',
      state: 'Hyderabad, India',
      category: 'AI Security',
      logo: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=100&h=100&fit=crop&crop=center',
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Incubated <span className="text-gray-600">Startups</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-400 mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {startups.map((startup, index) => (
            <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-0 bg-gray-50 h-full">
              <CardContent className="p-0 h-full flex flex-col">
                {/* Logo section with slanted background */}
                <div className="relative h-32 bg-gradient-to-br from-purple-100 to-cyan-100 overflow-hidden">
                  <div className="absolute inset-0 bg-white transform -skew-y-3 origin-top-left shadow-lg" />
                  <div className="relative z-10 flex items-center justify-center h-full p-4">
                    <div className="w-20 h-20 bg-white rounded-xl shadow-md overflow-hidden">
                      <img 
                        src={startup.logo} 
                        alt={`${startup.name} logo`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <div className="space-y-4 flex-1">
                    <div>
                      <h4 className="font-semibold text-purple-800 text-sm mb-1">Name</h4>
                      <h3 className="font-bold text-purple-900 text-lg leading-tight">
                        {startup.name}
                      </h3>
                    </div>

                    <div>
                      <h4 className="font-semibold text-purple-800 text-sm mb-2">Solution</h4>
                      <p className="text-gray-700 text-sm leading-relaxed line-clamp-4">
                        {startup.solution}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-semibold text-purple-800 text-sm mb-1">State</h4>
                        <div className="flex items-center text-purple-900 text-sm">
                          <MapPin className="h-3 w-3 mr-1" />
                          {startup.state}
                        </div>
                      </div>

                      <div>
                        <h4 className="font-semibold text-purple-800 text-sm mb-1">Category</h4>
                        <div className="flex items-center text-purple-900 text-sm">
                          <Tag className="h-3 w-3 mr-1" />
                          {startup.category}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-gray-200">
                    <Button 
                      variant="ghost" 
                      className="text-purple-800 hover:text-purple-900 hover:bg-purple-50 p-0 h-auto font-medium"
                    >
                      View Details
                      <ExternalLink className="ml-2 h-3 w-3" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <div className="inline-flex items-center justify-center p-4 bg-purple-50 rounded-lg border border-purple-200">
            <Button 
              variant="ghost" 
              className="text-purple-800 hover:text-purple-900 hover:bg-purple-100 font-medium"
            >
              View All Incubated Startups
              <ExternalLink className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}