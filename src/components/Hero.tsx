import { ArrowRight } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="beranda" className="pt-16 bg-gradient-to-br from-amber-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <div className="inline-block px-4 py-2 bg-amber-100 text-amber-800 rounded-full">
              Profesional & Terpercaya
            </div>
            <h1 className="text-gray-900">
              Reparasi & Tempahan Furniture Kustom Berkualitas
            </h1>
            <p className="text-gray-600">
              UD.Mexico adalah spesialis reparasi dan pembuatan furniture rumah tangga custom. 
              Kami melayani pembuatan dan perbaikan Sofa, Kursi, SpringBed, dan berbagai furniture 
              lainnya sesuai keinginan Anda dengan kualitas terbaik.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => scrollToSection("produk")}
                className="bg-amber-600 text-white px-8 py-3 rounded-full hover:bg-amber-700 transition-colors flex items-center justify-center gap-2"
              >
                Lihat Produk
                <ArrowRight className="w-5 h-5" />
              </button>
              <button
                onClick={() => scrollToSection("cabang")}
                className="border-2 border-amber-600 text-amber-600 px-8 py-3 rounded-full hover:bg-amber-50 transition-colors"
              >
                Lokasi Cabang
              </button>
            </div>
            <div className="grid grid-cols-3 gap-6 pt-8">
              <div>
                <div className="inline-block px-4 py-2 bg-amber-100 text-amber-800 rounded-full">15+</div>
                <p className="text-gray-600">Tahun Pengalaman</p>
              </div>
              <div>
                <div className="inline-block px-4 py-2 bg-amber-100 text-amber-800 rounded-full">1000+</div>
                <p className="text-gray-600">Pelanggan Puas</p>
              </div>
              <div>
                <div className="inline-block px-4 py-2 bg-amber-100 text-amber-800 rounded-full">4</div>
                <p className="text-gray-600">Cabang</p>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1762803841091-c5327f7aed37?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmdXJuaXR1cmUlMjB3b3Jrc2hvcHxlbnwxfHx8fDE3NjQyMTc3MTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Workshop UD.Mexico"
                className="w-full h-[500px] object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center">
                  <span className="text-amber-600">✓</span>
                </div>
                <div>
                  <p className="text-gray-900">Garansi Kualitas</p>
                  <p className="text-gray-500">100% Terjamin</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
