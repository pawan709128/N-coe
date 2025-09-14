import { useEffect, useState, useRef } from 'react';

interface CounterProps {
  end: number;
  duration?: number;
  suffix?: string;
}

function Counter({ end, duration = 2000, suffix = '' }: CounterProps) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let startTime: number;
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      
      setCount(Math.floor(progress * end));
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    
    requestAnimationFrame(animate);
  }, [isVisible, end, duration]);

  return (
    <div ref={ref} className="text-4xl md:text-5xl lg:text-6xl font-bold text-white">
      {count}{suffix}
    </div>
  );
}

export function ImpactNumbers() {
  const stats = [
    { number: 157, suffix: '', label: 'Startups Incubated & Accelerated' },
    { number: 28, suffix: '', label: 'Academic Partners' },
    { number: 140, suffix: '+', label: 'Patents filed by our startups' },
    { number: 55, suffix: 'k+', label: 'Our Reach' },
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-purple-900 via-violet-900 to-indigo-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            <span className="text-gray-300">National CoE</span> Impact
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-400 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center group">
              <div className="bg-white/5 backdrop-blur-sm rounded-3xl p-6 lg:p-8 hover:bg-white/10 transition-all duration-300 border border-white/10 hover:border-white/20 hover:scale-105">
                <Counter end={stat.number} suffix={stat.suffix} />
                <p className="text-gray-300 mt-3 font-medium text-sm lg:text-base leading-tight">
                  {stat.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}