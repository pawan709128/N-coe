import { Card, CardContent } from './ui/card';

export function AcademiaPartners() {
  const partners = [
    { name: 'IIT Delhi', logo: 'https://images.unsplash.com/photo-1562774053-701939374585?w=120&h=80&fit=crop' },
    { name: 'IIT Bombay', logo: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=120&h=80&fit=crop' },
    { name: 'IIT Kanpur', logo: 'https://images.unsplash.com/photo-1592280771190-3e2e4d571952?w=120&h=80&fit=crop' },
    { name: 'IIIT Delhi', logo: 'https://images.unsplash.com/photo-1580537659466-0a9bfa916a54?w=120&h=80&fit=crop' },
    { name: 'IIT Roorkee', logo: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=120&h=80&fit=crop' },
    { name: 'IIT Mumbai', logo: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=120&h=80&fit=crop' },
    { name: 'BITS Pilani', logo: 'https://images.unsplash.com/photo-1562774053-701939374585?w=120&h=80&fit=crop' },
    { name: 'MNIT Jaipur', logo: 'https://images.unsplash.com/photo-1592280771190-3e2e4d571952?w=120&h=80&fit=crop' },
    { name: 'NIT Warangal', logo: 'https://images.unsplash.com/photo-1580537659466-0a9bfa916a54?w=120&h=80&fit=crop' },
    { name: 'VJTI Mumbai', logo: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=120&h=80&fit=crop' },
    { name: 'COEP Pune', logo: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=120&h=80&fit=crop' },
    { name: 'UPES Dehradun', logo: 'https://images.unsplash.com/photo-1562774053-701939374585?w=120&h=80&fit=crop' },
    { name: 'Bennett University', logo: 'https://images.unsplash.com/photo-1592280771190-3e2e4d571952?w=120&h=80&fit=crop' },
    { name: 'Manipal Academy', logo: 'https://images.unsplash.com/photo-1580537659466-0a9bfa916a54?w=120&h=80&fit=crop' },
    { name: 'Chitkara University', logo: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=120&h=80&fit=crop' },
    { name: 'Chandigarh University', logo: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=120&h=80&fit=crop' },
    { name: 'Amity University', logo: 'https://images.unsplash.com/photo-1562774053-701939374585?w=120&h=80&fit=crop' },
    { name: 'ISI Kolkata', logo: 'https://images.unsplash.com/photo-1592280771190-3e2e4d571952?w=120&h=80&fit=crop' },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Academia <span className="text-gray-600">Partners</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-400 mx-auto rounded-full" />
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Collaborating with leading academic institutions to drive cybersecurity research and innovation
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {partners.map((partner, index) => (
            <div key={index} className="group">
              <Card className="bg-white hover:shadow-lg transition-all duration-300 border-0">
                <CardContent className="p-4">
                  <div className="aspect-[3/2] bg-gray-100 rounded-lg overflow-hidden mb-3">
                    <img
                      src={partner.logo}
                      alt={`${partner.name} logo`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <p className="text-sm text-center text-gray-700 font-medium">
                    {partner.name}
                  </p>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600 mb-6">
            Join our growing network of academic partners and contribute to India's cybersecurity ecosystem
          </p>
          <div className="inline-flex items-center justify-center p-4 bg-white rounded-lg border border-gray-200 shadow-sm">
            <span className="text-2xl font-bold text-purple-600 mr-2">28+</span>
            <span className="text-gray-700">Academic Partners Nationwide</span>
          </div>
        </div>
      </div>
    </section>
  );
}