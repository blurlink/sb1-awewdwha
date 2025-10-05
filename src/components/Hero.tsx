import { useState, useEffect } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

interface HeroProps {
  onShopClick: () => void;
}

const slides = [
  {
    image: 'https://images.pexels.com/photos/51383/photo-camera-subject-photographer-51383.jpeg',
    title: 'Gear Up For Your',
    highlight: 'Next Shot',
    description: 'Premium photo and video equipment for creators who demand excellence.'
  },
  {
    image: 'https://images.pexels.com/photos/442587/pexels-photo-442587.jpeg',
    title: 'Elevate Your',
    highlight: 'Aerial Vision',
    description: 'Professional drones and cinema cameras for breathtaking cinematography.'
  },
  {
    image: 'https://images.pexels.com/photos/2169434/pexels-photo-2169434.jpeg',
    title: 'Light Up Your',
    highlight: 'Creative Vision',
    description: 'Studio-grade lighting equipment to bring your vision to life.'
  }
];

export default function Hero({ onShopClick }: HeroProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <div className="relative h-[600px] overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
        </div>
      ))}

      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition-all z-10"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition-all z-10"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center z-10">
        <div className="max-w-2xl">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            {slides[currentSlide].title}
            <span className="block text-blue-500">{slides[currentSlide].highlight}</span>
          </h1>
          <p className="text-xl text-gray-300 mb-8 leading-relaxed">
            {slides[currentSlide].description}
          </p>
          <div className="flex flex-wrap gap-4">
            <button
              onClick={onShopClick}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold flex items-center space-x-2 transition-all transform hover:scale-105"
            >
              <span>Shop Now</span>
              <ArrowRight className="w-5 h-5" />
            </button>
            <a
              href="mailto:flexlensmedia@gmail.com"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-black transition-all"
            >
              Contact Us
            </a>
          </div>

          <div className="mt-12 flex items-center space-x-8 text-sm">
            <div>
              <div className="text-3xl font-bold text-white">5000+</div>
              <div className="text-gray-400">Products</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white">50+</div>
              <div className="text-gray-400">Top Brands</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white">24/7</div>
              <div className="text-gray-400">Support</div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-2 z-10">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-2 h-2 rounded-full transition-all ${
              index === currentSlide ? 'bg-blue-500 w-8' : 'bg-white/50'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
