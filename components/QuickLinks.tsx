import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { ExternalLink, Users, Shield, Mail } from 'lucide-react';

export function QuickLinks() {
  const quickLinks = [
    {
      title: 'Apply for Incubation / Acceleration',
      icon: ExternalLink,
      href: '/incubation-acceleration',
      description: 'Start your cybersecurity startup journey',
    },
    {
      title: 'Join NCoE Community',
      icon: Users,
      href: '/community',
      description: 'Connect with like-minded professionals',
    },
    {
      title: 'Cyber Security Research Network (CSRN)',
      icon: Shield,
      href: '/csrn',
      description: 'Access cutting-edge research network',
    },
    {
      title: 'Contact NCoE Team',
      icon: Mail,
      href: '/contact-us',
      description: 'Get in touch with our experts',
    },
  ];

  return (
    <section className="relative -mt-16 z-20 mb-20">
      <div className="container mx-auto px-4">
        <div className="bg-gradient-to-r from-cyan-500/90 to-purple-600/90 backdrop-blur-sm rounded-2xl p-6 shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickLinks.map((link, index) => {
              const Icon = link.icon;
              return (
                <Card key={index} className="bg-purple-800 border-purple-700 hover:bg-purple-700 transition-colors group cursor-pointer">
                  <CardContent className="p-4">
                    <a href={link.href} className="block">
                      <div className="flex items-center space-x-3 mb-2">
                        <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center group-hover:bg-white/30 transition-colors">
                          <Icon className="h-6 w-6 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-white text-sm leading-tight line-clamp-2">
                            {link.title}
                          </h3>
                        </div>
                      </div>
                      <p className="text-gray-300 text-xs leading-tight">
                        {link.description}
                      </p>
                    </a>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}