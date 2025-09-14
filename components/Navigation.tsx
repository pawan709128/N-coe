import { useState } from 'react';
import { Button } from './ui/button';
import { Menu, X, ChevronDown } from 'lucide-react';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from './ui/navigation-menu';

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const navigationItems = [
    {
      title: 'About Us',
      items: [
        { title: 'Background', href: '/about-us' },
        { title: 'Vision/Mission', href: '/about-us#vision' },
        { title: 'Objectives', href: '/about-us#objectives' },
        { title: 'NCoE Team', href: '/about-us#team' },
        { title: 'Contact Us', href: '/contact-us' },
      ],
    },
    {
      title: 'Startups',
      items: [
        { title: 'Incubated Startups', href: '/incubated-startups' },
        { title: 'Apply for Incubation/Acceleration', href: '/incubation-acceleration' },
      ],
    },
    {
      title: 'Collaborators',
      items: [
        { title: 'Mentors', href: '/startup-mentors' },
        { title: 'Investment Opportunities', href: '/investment-opportunities' },
      ],
    },
    {
      title: 'Academia',
      items: [
        { title: 'Academic Collaboration', href: '/academic-collaboration' },
        { title: 'Connect With Us', href: '/connect-with-us' },
      ],
    },
    {
      title: 'Research',
      items: [
        { title: 'Cyber Security Research Network (CSRN)', href: '/csrn' },
        { title: 'Research Projects', href: '/research-projects' },
        { title: 'Apply for Research Collaboration', href: '/research-collaboration' },
      ],
    },
    {
      title: 'Events',
      href: '/events',
    },
    {
      title: 'Resources',
      items: [
        { title: 'Utilities', href: '/utilities' },
        { title: 'Reports', href: '/reports' },
        { title: 'Newsletters', href: '/newsletters' },
      ],
    },
  ];

  return (
    <nav className="fixed top-0 w-full bg-gradient-to-r from-purple-900/95 via-violet-900/95 to-indigo-900/95 backdrop-blur-md border-b border-white/10 z-50">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-18">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a href="/" className="flex items-center">
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-lg">N</span>
              </div>
              <div className="ml-3">
                <div className="text-lg font-semibold text-white">National CoE</div>
                <div className="text-xs text-gray-300">Centre of Excellence</div>
              </div>
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:block">
            <NavigationMenu>
              <NavigationMenuList className="flex space-x-1">
                {navigationItems.map((item) => (
                  <NavigationMenuItem key={item.title}>
                    {item.items ? (
                      <>
                        <NavigationMenuTrigger className="bg-transparent hover:bg-white/10 text-white border-0">
                          {item.title}
                        </NavigationMenuTrigger>
                        <NavigationMenuContent>
                          <div className="w-64 p-4 bg-white/95 backdrop-blur-md">
                            {item.items.map((subItem) => (
                              <NavigationMenuLink
                                key={subItem.title}
                                href={subItem.href}
                                className="block px-3 py-2 text-sm text-gray-700 hover:bg-purple-100 rounded-md"
                              >
                                {subItem.title}
                              </NavigationMenuLink>
                            ))}
                          </div>
                        </NavigationMenuContent>
                      </>
                    ) : (
                      <NavigationMenuLink
                        href={item.href}
                        className="px-3 py-2 text-sm font-medium text-white hover:text-cyan-300 hover:bg-white/10 rounded-md"
                      >
                        {item.title}
                      </NavigationMenuLink>
                    )}
                  </NavigationMenuItem>
                ))}
              </NavigationMenuList>
            </NavigationMenu>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(!isOpen)}
              className="text-white hover:bg-white/10"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-gradient-to-b from-purple-900 to-violet-900 border-t border-white/10">
              {navigationItems.map((item) => (
                <div key={item.title}>
                  {item.items ? (
                    <details className="group">
                      <summary className="flex items-center justify-between px-3 py-2 text-base font-medium text-white hover:text-cyan-300 hover:bg-white/10 rounded-md cursor-pointer">
                        {item.title}
                        <ChevronDown className="h-4 w-4 group-open:rotate-180 transition-transform" />
                      </summary>
                      <div className="pl-6 space-y-1">
                        {item.items.map((subItem) => (
                          <a
                            key={subItem.title}
                            href={subItem.href}
                            className="block px-3 py-2 text-sm text-gray-300 hover:text-white hover:bg-white/10 rounded-md"
                          >
                            {subItem.title}
                          </a>
                        ))}
                      </div>
                    </details>
                  ) : (
                    <a
                      href={item.href}
                      className="block px-3 py-2 text-base font-medium text-white hover:text-cyan-300 hover:bg-white/10 rounded-md"
                    >
                      {item.title}
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}