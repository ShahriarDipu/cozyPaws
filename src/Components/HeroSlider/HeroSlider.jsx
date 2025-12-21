import { Link } from "react-router";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const slides = [
  {
    id: 1,
    title: "Keep Your Pets Warm This Winter",
    subtitle: "Professional winter care services for your furry friends",
    image:
      "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=1200&q=80",
    cta: "Explore Services",
  },
  {
    id: 2,
    title: "Cozy Grooming Sessions",
    subtitle: "Specialized winter grooming with moisturizing treatments",
    image:
      "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=1200&q=80",
    cta: "Book Now",
  },
  {
    id: 3,
    title: "Winter Wardrobe for Pets",
    subtitle: "Stylish and warm outfits for cold days",
    image:
      "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=1200&q=80",
    cta: "Shop Outfits",
  },
];

export default function HeroSlider() {
  return (
    <div className="relative h-[70vh] min-h-[500px]">
      <Swiper
        modules={[Autoplay, Navigation, Pagination]}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        loop
        navigation={{
          nextEl: ".hero-next",
          prevEl: ".hero-prev",
        }}
        pagination={{ clickable: true }}
        className="h-full"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div
              className="h-full bg-cover bg-center relative"
              style={{ backgroundImage: `url(${slide.image})` }}
            >
           
              <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 via-slate-900/50 to-transparent" />

   
              <div className="relative z-10 h-full flex items-center">
                <div className="max-w-7xl mx-auto px-4 w-full">
                  <div className="max-w-xl">
                    <div className="flex items-center gap-2 mb-4">
                      <Sparkles className="w-5 h-5 text-sky-400" />
                      <span className="text-sky-400 font-medium">
                        Winter Special
                      </span>
                    </div>
<h1 className="text-4xl md:text-6xl font-bold text-white mb-4 animate__animated animate__fadeInUp">
  {slide.title}
</h1>

                    <p className="text-xl text-slate-300 mb-8">
                      {slide.subtitle}
                    </p>

                    <Link to="/services">
                      <button className="btn bg-gradient-to-r from-sky-500 to-blue-600 text-white px-8 py-4 text-lg shadow-xl">
                        {slide.cta}
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>


      <button className="hero-prev absolute left-4 top-1/2 -translate-y-1/2 z-20 p-3 bg-white/20 rounded-full hover:bg-white/30">
        <ChevronLeft className="w-6 h-6 text-white" />
      </button>

      <button className="hero-next absolute right-4 top-1/2 -translate-y-1/2 z-20 p-3 bg-white/20 rounded-full hover:bg-white/30">
        <ChevronRight className="w-6 h-6 text-white" />
      </button>
    </div>
  );
}
