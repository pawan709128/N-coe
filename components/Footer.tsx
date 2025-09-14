import { Button } from './ui/button';
import { Input } from './ui/input';
import { Facebook, Twitter, Linkedin, Instagram, Youtube, Mail, MapPin } from 'lucide-react';

export function Footer() {
  const quickLinks = [
    { title: 'About Us', href: '/about-us' },
    { title: 'Contact us', href: '/contact-us' },
    { title: 'Apply Now', href: '/incubation-acceleration' },
    { title: 'Sign Up', href: '/signup' },
  ];

  const utilities = [
    { title: 'CSRN', href: '/csrn' },
    { title: 'Reports', href: '/reports' },
    { title: 'Newsletters', href: '/newsletters' },
  ];

  const ecosystem = [
    { title: 'Startups', href: '/incubated-startups' },
    { title: 'Startup Mentors', href: '/startup-mentors' },
    { title: 'Academic Collaboration', href: '/academic-collaboration' },
    { title: 'Research Projects', href: '/research-projects' },
    { title: 'Events', href: '/events' },
  ];

  const socialLinks = [
    { icon: Facebook, href: 'https://www.facebook.com/nationalcoe/', label: 'Facebook' },
    { icon: Twitter, href: 'https://twitter.com/CoeNational', label: 'Twitter' },
    { icon: Linkedin, href: 'https://in.linkedin.com/company/nationalcoe', label: 'LinkedIn' },
    { icon: Instagram, href: 'https://www.instagram.com/nationalcoe', label: 'Instagram' },
    { icon: Youtube, href: 'https://www.youtube.com/channel/UC5gHjnG8oR3XRErO3SjSslg', label: 'YouTube' },
  ];

  return (
    <footer className="bg-gray-900 text-white relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="container mx-auto px-4 pt-16 pb-8 relative z-10">
        <div className="grid lg:grid-cols-4 gap-12">
          {/* Logo and Description */}
          <div className="lg:col-span-1">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg flex items-center justify-center mr-3">
                <span className="text-white font-bold text-lg">N</span>
              </div>
              <div>
                <div className="text-xl font-bold">National CoE</div>
                <div className="text-sm text-gray-400">Centre of Excellence</div>
              </div>
            </div>
            <p className="text-gray-400 leading-relaxed text-sm">
              Making India a hub for cybersecurity R&D and product entrepreneurship through 
              innovation, collaboration, and excellence.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h6 className="font-semibold text-lg mb-4">Quick Links</h6>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-gray-400 hover:text-white transition-colors text-sm">
                    {link.title}
                  </a>
                </li>
              ))}
            </ul>
            
            <h6 className="font-semibold text-lg mb-4 mt-8">Utilities</h6>
            <ul className="space-y-2">
              {utilities.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-gray-400 hover:text-white transition-colors text-sm">
                    {link.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Ecosystem */}
          <div>
            <h6 className="font-semibold text-lg mb-4">Our Ecosystem</h6>
            <ul className="space-y-2">
              {ecosystem.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-gray-400 hover:text-white transition-colors text-sm">
                    {link.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter and Social */}
          <div>
            <div className="bg-purple-800/30 backdrop-blur-sm rounded-2xl p-6 mb-6">
              <h6 className="font-semibold text-lg mb-4">Stay Updated</h6>
              <p className="text-gray-300 text-sm mb-4">
                Subscribe to our mailing list and stay updated with the latest in cybersecurity.
              </p>
              <div className="flex gap-2">
                <Input 
                  type="email" 
                  placeholder="Email address" 
                  className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 flex-1"
                />
                <Button className="bg-purple-700 hover:bg-purple-600">
                  <Mail className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div>
              <h6 className="font-semibold text-lg mb-4">Follow Us</h6>
              <div className="flex space-x-3">
                {socialLinks.map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-white/10 hover:bg-purple-600 rounded-lg flex items-center justify-center transition-colors group"
                    aria-label={label}
                  >
                    <Icon className="h-4 w-4 group-hover:scale-110 transition-transform" />
                  </a>
                ))}
              </div>
            </div>

            {/* Contact Info */}
            <div className="mt-6 space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="h-4 w-4 mt-1 text-purple-400 flex-shrink-0" />
                <div className="text-sm text-gray-400">
                  4th Floor, NASSCOM Campus,<br />
                  Plot No. 7-10, Sector 126,<br />
                  Noida, UP - 201303
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-purple-400" />
                <a href="mailto:ncoe@dsci.in" className="text-sm text-gray-400 hover:text-white transition-colors">
                  ncoe@dsci.in
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-sm text-gray-400 mb-4 md:mb-0">
              © Copyright 2025. NCoE - All Rights Reserved.{' '}
              <a href="/terms" className="hover:text-white transition-colors">Terms of Service</a> • {' '}
              <a href="/privacy" className="hover:text-white transition-colors">Privacy Policy</a> • {' '}
              <a href="/disclaimer" className="hover:text-white transition-colors">Disclaimer</a>
            </div>
            <div className="text-sm text-gray-400">
              Designed with ❤️ for India's Cybersecurity Ecosystem
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}