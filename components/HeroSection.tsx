import { Button } from './ui/button';
import { ExternalLink, Facebook, Twitter, Linkedin, Instagram, Youtube } from 'lucide-react';
import exampleImage from 'figma:asset/f9d2403937e404189af13e548ce9aae078364797.png';

export function HeroSection() {
  const socialLinks = [
    { icon: Instagram, href: 'https://www.instagram.com/nationalcoe', label: 'Instagram' },
    { icon: Facebook, href: 'https://www.facebook.com/nationalcoe/', label: 'Facebook' },
    { icon: Twitter, href: 'https://twitter.com/CoeNational', label: 'Twitter' },
    { icon: Linkedin, href: 'https://in.linkedin.com/company/nationalcoe', label: 'LinkedIn' },
    { icon: Youtube, href: 'https://www.youtube.com/channel/UC5gHjnG8oR3XRErO3SjSslg', label: 'YouTube' },
  ];

  return (
    <section className="relative min-h-screen flex items-center bg-gradient-to-br from-purple-900 via-violet-900 to-indigo-900 overflow-hidden pt-16">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={exampleImage}
          alt="Cybersecurity technology background"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/90 via-violet-900/90 to-indigo-900/90" />
      </div>

      {/* Floating geometric shapes */}
      <div className="absolute top-20 right-20 w-40 h-40">
        <div className="w-full h-full bg-gradient-to-br from-cyan-400/30 to-blue-500/30 rounded-full blur-2xl animate-pulse" />
      </div>
      <div className="absolute bottom-32 left-16 w-24 h-24">
        <div className="w-full h-full bg-gradient-to-br from-purple-400/40 to-pink-500/40 rounded-full blur-xl animate-pulse delay-1000" />
      </div>
      <div className="absolute top-1/2 right-1/3 w-16 h-16">
        <div className="w-full h-full bg-gradient-to-br from-cyan-300/50 to-blue-400/50 rounded-full blur-lg animate-pulse delay-500" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center min-h-[80vh]">
          {/* Content */}
          <div className="lg:col-span-8 space-y-8">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-white leading-tight">
                Making India a Hub for{' '}
                <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                  Cyber Security R&D
                </span>{' '}
                and Product{' '}
                <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
                  Entrepreneurship
                </span>
              </h1>
              
              <p className="text-xl text-gray-200 leading-relaxed max-w-3xl opacity-90">
                Equipped with state-of-the-art infrastructure and driven by robust industry-academia collaboration, 
                National CoE offers a symbiotic ecosystem dedicated to fostering cybersecurity technology development in India.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-6">
              <Button size="lg" className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white px-8 py-4 text-lg border-0 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
                Know More
                <ExternalLink className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="border-2 border-white/80 text-white hover:bg-white hover:text-purple-900 px-8 py-4 text-lg rounded-xl transition-all duration-300">
                Apply for Incubation
              </Button>
            </div>
          </div>

          {/* Social Links */}
          <div className="lg:col-span-4 flex lg:justify-end">
            <div className="flex flex-row lg:flex-col gap-4">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-14 h-14 bg-gradient-to-br from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 rounded-full flex items-center justify-center text-white transition-all duration-300 transform hover:scale-110 shadow-lg hover:shadow-xl"
                  aria-label={label}
                >
                  <Icon className="h-6 w-6" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
        <div className="w-6 h-10 border-2 border-white/60 rounded-full flex justify-center backdrop-blur-sm">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  );
}