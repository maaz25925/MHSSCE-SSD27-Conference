import { Calendar, MapPin, Download, ChevronDown } from 'lucide-react';
import heroBackground from './images/mhssce-bg.jpeg';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex items-center justify-center text-white overflow-hidden bg-cover bg-center"
      style={{ backgroundImage: `url(${heroBackground})` }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/80"></div>
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-white rounded-full blur-3xl"></div>
      </div>

      <div
        className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-28 lg:py-32 text-center"
        style={{ textShadow: '0 8px 30px rgba(0, 0, 0, 0.35)' }}
      >
        <div className="mb-6">
          <span className="inline-block px-3 sm:px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-xs sm:text-sm font-semibold mb-4 text-balance">
            International Conference 2027
          </span>
        </div>

        <h1 className="text-3xl sm:text-5xl md:text-7xl font-bold mb-4 sm:mb-6 leading-tight text-balance">
          AI SmartSSD 2027
        </h1>

        <p className="text-base sm:text-2xl md:text-3xl mb-4 font-light text-balance">
        2<sup>nd</sup> International Conference on Artificial Intelligence and Smart Systems for Sustainable Development 2027
        </p>

        <div className="mb-8">
          <p className="text-lg sm:text-xl font-medium">
            M.H. Saboo Siddik College of Engineering
          </p>
          <p className="text-base sm:text-lg opacity-90">
            Mumbai, India
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-12">
          <div className="flex items-center justify-center gap-2 bg-white/20 backdrop-blur-sm px-4 sm:px-6 py-3 rounded-lg max-w-full">
            <Calendar className="w-5 h-5" />
            <span className="font-semibold">2nd &amp; 3rd April 2027</span>
          </div>
          <div className="flex items-center justify-center gap-2 bg-white/20 backdrop-blur-sm px-4 sm:px-6 py-3 rounded-lg max-w-full">
            <MapPin className="w-5 h-5" />
            <span className="font-semibold">Mumbai, Maharashtra, India</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="w-full sm:w-auto px-8 py-4 bg-white text-green-600 rounded-lg font-semibold hover:bg-gray-100 transition-all transform sm:hover:scale-105 shadow-xl touch-manipulation">
            <a href="https://cmt3.research.microsoft.com/AISmartSSD2027" target='_blank'>
              Submit Paper
            </a>
          </button>
          <a
            href="#registration"
            className="w-full sm:w-auto px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg font-semibold hover:bg-white/10 transition-all transform sm:hover:scale-105 text-center touch-manipulation"
          >
            Register Now
          </a>
          <a
            href="/docs/AISmartSSD%202027%20Brochure.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-5 py-3 sm:px-8 sm:py-4 text-sm sm:text-base bg-white/10 backdrop-blur-sm border-2 border-white/50 text-white rounded-lg font-semibold hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 transition-all duration-200 sm:hover:scale-105 flex items-center justify-center gap-2 whitespace-nowrap"
          >
            <Download className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" aria-hidden="true" />
            <span>Brochure</span>
          </a>
        </div>

        <div className="mt-10 sm:mt-16 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-6 max-w-4xl mx-auto">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
            <div className="text-4xl font-bold mb-2">500+</div>
            <div className="text-sm opacity-90">Expected Participants</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
            <div className="text-4xl font-bold mb-2">30+</div>
            <div className="text-sm opacity-90">Committee Members</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
            <div className="text-4xl font-bold mb-2">30+</div>
            <div className="text-sm opacity-90">Technical Sessions</div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-12 h-12 border-2 border-white rounded-full flex items-center justify-center bg-white/10 backdrop-blur">
          <ChevronDown className="w-5 h-5 text-white" />
        </div>
      </div>
    </section>
  );
}
