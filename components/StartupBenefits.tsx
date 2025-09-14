import { useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { ChevronLeft, ChevronRight, Rocket, Users, Building, Eye, DollarSign, Lightbulb, GraduationCap, Handshake } from 'lucide-react';

export function StartupBenefits() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const benefits = [
    {
      icon: Rocket,
      title: 'Incubation & Acceleration Support',
      description: 'Comprehensive support to transform your idea into a successful venture',
    },
    {
      icon: Building,
      title: 'Assistance in Product Development and Market Adoption',
      description: 'Expert guidance in developing market-ready cybersecurity solutions',
    },
    {
      icon: Users,
      title: 'State-of-the-Art Physical Infrastructure & Testing Facilities',
      description: 'Access to cutting-edge labs and testing environments',
    },
    {
      icon: Eye,
      title: 'National & International Visibility',
      description: 'Platform to showcase your innovation on global stage',
    },
    {
      icon: DollarSign,
      title: 'Funding / Investment Connect',
      description: 'Direct access to investors and funding opportunities',
    },
    {
      icon: Lightbulb,
      title: 'Mentoring by Industry Experts',
      description: 'One-on-one guidance from cybersecurity industry veterans',
    },
    {
      icon: GraduationCap,
      title: 'Capacity Building through CTFs, Acceleration Programs, Masterclasses',
      description: 'Continuous learning and skill development opportunities',
    },
    {
      icon: Handshake,
      title: 'Enhanced Collaboration across Industry, Academia, and Government stakeholders',
      description: 'Network with key players in the cybersecurity ecosystem',
    },
  ];

  const itemsPerView = 3;
  const maxIndex = Math.max(0, benefits.length - itemsPerView);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const visibleBenefits = benefits.slice(currentIndex, currentIndex + itemsPerView);

  return (
    <section className="py-20 bg-gradient-to-b from-purple-900 via-violet-900 to-indigo-900">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center justify-between mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
              <span className="text-gray-300">Startup</span> Benefits{' '}
              <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">Pack</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-400 rounded-full" />
          </div>
          
          <div className="flex space-x-2 mt-6 lg:mt-0">
            <Button
              variant="outline"
              size="sm"
              onClick={prevSlide}
              className="rounded-full w-12 h-12 p-0 border-white/30 text-white hover:bg-white/10"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={nextSlide}
              className="rounded-full w-12 h-12 p-0 border-white/30 text-white hover:bg-white/10"
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleBenefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <Card key={currentIndex + index} className="group hover:shadow-2xl transition-all duration-300 border-0 bg-white/5 backdrop-blur-sm hover:bg-white/10 border border-white/10">
                <CardContent className="p-6 h-full">
                  <div className="flex flex-col h-full">
                    <div className="w-16 h-16 bg-gradient-to-br from-cyan-400/20 to-purple-400/20 rounded-2xl flex items-center justify-center mb-4 group-hover:from-cyan-400/30 group-hover:to-purple-400/30 transition-colors backdrop-blur-sm">
                      <Icon className="h-8 w-8 text-cyan-400" />
                    </div>
                    <h3 className="font-semibold text-white mb-3 text-lg leading-tight">
                      {benefit.title}
                    </h3>
                    <p className="text-gray-300 leading-relaxed flex-1">
                      {benefit.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Mobile view - show all benefits stacked */}
        <div className="lg:hidden mt-12">
          <div className="grid gap-6">
            {benefits.slice(itemsPerView).map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <Card key={`mobile-${index}`} className="group hover:shadow-lg transition-all duration-300 border-0 bg-white/5 backdrop-blur-sm border border-white/10">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-cyan-400/20 to-purple-400/20 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:from-cyan-400/30 group-hover:to-purple-400/30 transition-colors">
                        <Icon className="h-6 w-6 text-cyan-400" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-white mb-2 leading-tight">
                          {benefit.title}
                        </h3>
                        <p className="text-gray-300 text-sm leading-relaxed">
                          {benefit.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Pagination dots */}
        <div className="flex justify-center mt-8 space-x-2">
          {Array.from({ length: maxIndex + 1 }, (_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`w-3 h-3 rounded-full transition-colors ${
                i === currentIndex ? 'bg-cyan-400' : 'bg-white/30'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}