export function MarqueeSection() {
  return (
    <section className="py-8 bg-gray-100 border-y border-gray-200 overflow-hidden">
      <div className="relative">
        <div className="flex animate-marquee whitespace-nowrap">
          <div className="flex items-center mx-8">
            <span className="text-lg text-gray-700">
              Are you a startup, enterprise, or researcher? Reach out to us through our Contact Us page to explore collaboration opportunities.
            </span>
            <span className="text-4xl text-purple-600 ml-8">★</span>
          </div>
          <div className="flex items-center mx-8">
            <span className="text-lg text-gray-700">
              Join India's premier cybersecurity innovation ecosystem and accelerate your journey to success.
            </span>
            <span className="text-4xl text-purple-600 ml-8">★</span>
          </div>
          <div className="flex items-center mx-8">
            <span className="text-lg text-gray-700">
              Connect with 35+ mentors, 28 academic partners, and 157 incubated startups in our network.
            </span>
            <span className="text-4xl text-purple-600 ml-8">★</span>
          </div>
        </div>
      </div>
    </section>
  );
}