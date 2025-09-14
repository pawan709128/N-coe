import { useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { ChevronLeft, ChevronRight, Calendar, Download } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function WhatsNew() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const reports = [
    {
      title: 'Email Security Guide for the AI Era',
      date: 'Dec 04, 2024',
      description: 'Explore how AI is reshaping the email security landscape, bringing new challenges and opportunities for organizations. This guide offers actionable insights for CISOs to strengthen email defenses in the face of evolving threats.',
      image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&h=400&fit=crop',
      badge: 'Latest Report',
    },
    {
      title: 'Indian Digital Forensic Market Report (2025)',
      date: 'Jun 05, 2025',
      description: 'The report offers a comprehensive overview of India\'s digital forensics landscape, spotlighting emerging technologies, sectoral trends, and the growing need for public-private collaboration.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
      badge: 'New Report',
    },
    {
      title: 'Quantum Cryptography & Communication: An Overview',
      date: 'Jun 24, 2024',
      description: 'This report outlines key advances in quantum-secure technologies, covering cryptography, QKD, secret sharing, and networks—highlighting core concepts, implementations, and future research directions.',
      image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=600&h=400&fit=crop',
      badge: 'Research Report',
    },
  ];

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % reports.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + reports.length) % reports.length);
  };

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background with skewed purple section */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-white" />
        <div className="absolute inset-0 bg-gradient-to-br from-purple-800 to-purple-900 transform -skew-y-3 origin-top-left h-96 top-20" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              <span className="text-gray-600">What's</span> New
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-400 rounded-full" />
          </div>
          
          <div className="flex space-x-2 mt-6 lg:mt-0">
            <Button
              variant="outline"
              size="sm"
              onClick={prevSlide}
              className="rounded-full w-10 h-10 p-0 bg-white"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={nextSlide}
              className="rounded-full w-10 h-10 p-0 bg-white"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reports.map((report, index) => {
            const isActive = index === currentIndex;
            return (
              <Card 
                key={index} 
                className={`group transition-all duration-500 border-0 overflow-hidden ${
                  isActive ? 'lg:scale-105 shadow-2xl' : 'hover:shadow-lg'
                }`}
              >
                <CardContent className="p-0">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <ImageWithFallback
                      src={report.image}
                      alt={report.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    
                    {/* Badge */}
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-white/90 text-purple-800 text-xs font-semibold rounded-full">
                        {report.badge}
                      </span>
                    </div>

                    {/* Date */}
                    <div className="absolute bottom-4 left-4 flex items-center text-white">
                      <Calendar className="h-4 w-4 mr-2" />
                      <span className="text-sm font-medium">{report.date}</span>
                    </div>
                  </div>

                  <div className="p-6 bg-white">
                    <h3 className="font-bold text-gray-900 text-lg mb-3 leading-tight">
                      {report.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed mb-4">
                      {report.description}
                    </p>
                    <Button 
                      variant="ghost" 
                      className="text-purple-600 hover:text-purple-700 hover:bg-purple-50 p-0 h-auto font-medium"
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Download Report
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Pagination dots */}
        <div className="flex justify-center mt-8 space-x-2">
          {reports.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-2 h-2 rounded-full transition-colors ${
                index === currentIndex ? 'bg-purple-600' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}