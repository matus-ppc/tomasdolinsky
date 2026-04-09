import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Compass, Sprout, Shovel } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative w-full h-screen flex items-center justify-center">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1598902108854-10e335adac99?q=80&w=2000&auto=format&fit=crop"
            alt="Nádherná záhrada"
            fill
            className="object-cover"
            priority
          />
          {/* Overlay for readability */}
          <div className="absolute inset-0 bg-hunter/40 mix-blend-multiply"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto mt-16">
          <h1 className="text-5xl md:text-7xl font-serif text-off-white font-bold leading-tight drop-shadow-lg mb-6">
            Záhrada, v ktorej nájdete pokoj.
          </h1>
          <p className="text-lg md:text-xl text-off-white/90 font-sans mb-10 max-w-2xl mx-auto drop-shadow-md">
            Návrh, realizácia a údržba prémiových záhrad na kľúč. Vytvorím pre vás priestor, kde sa snúbi elegancia s prírodou.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/realizacie"
              className="px-8 py-4 bg-terracotta text-off-white rounded-full font-medium text-lg hover:bg-[#c08f61] transition-colors shadow-lg"
            >
              Pozrieť realizácie
            </Link>
            <Link
              href="/kontakt"
              className="px-8 py-4 bg-off-white/10 backdrop-blur-md border border-off-white/30 text-off-white rounded-full font-medium text-lg hover:bg-off-white hover:text-hunter transition-colors shadow-lg"
            >
              Nezáväzná konzultácia
            </Link>
          </div>
        </div>
      </section>

      {/* Services Preview Section */}
      <section className="py-24 bg-sage/10 relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif text-hunter font-bold mb-4">Moje Služby</h2>
            <p className="text-hunter/80 max-w-xl mx-auto text-lg pt-2">
              Poskytújem komplexné služby od prvotného konceptu až po dlhodobú starostlivosť o vašu zeleň.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Card 1 */}
            <div className="bg-off-white rounded-2xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300 transform hover:-translate-y-1 group">
              <div className="relative h-64 w-full">
                <Image
                  src="/service_design.png"
                  alt="Návrh záhrad"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-8">
                <Compass className="w-8 h-8 text-terracotta mb-4" />
                <h3 className="text-2xl font-serif font-bold text-hunter mb-3">Návrh</h3>
                <p className="text-hunter/70 mb-6 line-clamp-3">
                  Pretavím vaše sny a potreby do architektonického konceptu, ktorý plne rešpektuje daný priestor a okolitú prírodu.
                </p>
                <Link href="/sluzby" className="inline-flex items-center text-terracotta font-medium hover:text-[#c08f61] transition-colors">
                  Viac informácií <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-off-white rounded-2xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300 transform hover:-translate-y-1 group">
              <div className="relative h-64 w-full">
                <Image
                  src="/service_realization.png"
                  alt="Realizácia záhrad"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-8">
                <Shovel className="w-8 h-8 text-terracotta mb-4" />
                <h3 className="text-2xl font-serif font-bold text-hunter mb-3">Realizácia</h3>
                <p className="text-hunter/70 mb-6 line-clamp-3">
                  Precízne prevedenie návrhu do skutočnosti použitím prémiových materiálov a kvalitných rastlín od overených dodávateľov.
                </p>
                <Link href="/sluzby" className="inline-flex items-center text-terracotta font-medium hover:text-[#c08f61] transition-colors">
                  Viac informácií <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-off-white rounded-2xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300 transform hover:-translate-y-1 group">
              <div className="relative h-64 w-full">
                <Image
                  src="/service_maintenance.png"
                  alt="Údržba záhrad"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-8">
                <Sprout className="w-8 h-8 text-terracotta mb-4" />
                <h3 className="text-2xl font-serif font-bold text-hunter mb-3">Údržba</h3>
                <p className="text-hunter/70 mb-6 line-clamp-3">
                  Pravidelná odborná starostlivosť pre zachovanie dokonalej krásy a zdravého rastu vašej záhrady počas celého roka.
                </p>
                <Link href="/sluzby" className="inline-flex items-center text-terracotta font-medium hover:text-[#c08f61] transition-colors">
                  Viac informácií <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </div>
            </div>

          </div>

        </div>
      </section>
      
    </div>
  );
}
