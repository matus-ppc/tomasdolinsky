"use client";

import Image from "next/image";
import { ReactCompareSlider, ReactCompareSliderImage } from "react-compare-slider";
import { MapPin } from "lucide-react";

const portfolio = [
  { id: 1, title: "Moderná terasa s výsadbou", location: "Bratislava - Koliba", image: "/service_realization.png", height: "h-[400px]" },
  { id: 2, title: "Prírodné jazierko", location: "Záhorská Bystrica", image: "/service_detail.png", height: "h-[300px]" },
  { id: 3, title: "Dachgarten s výhľadom", location: "Bratislava - Staré Mesto", image: "/service_design.png", height: "h-[500px]" },
  { id: 4, title: "Minimalistická záhrada v svahu", location: "Devín", image: "/service_maintenance.png", height: "h-[350px]" },
  { id: 5, title: "Rodinná záhrada s bazénom", location: "Rovinka", image: "/service_zavlahy.png", height: "h-[450px]" },
  { id: 6, title: "Japonský zen kútik", location: "Stupava", image: "/service_realization.png", height: "h-[350px]" },
];

export default function RealizationsPage() {
  return (
    <div className="pt-32 pb-24 min-h-screen bg-off-white">
      
      {/* Before / After Section */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 mb-24">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-serif text-hunter font-bold mb-4">
            Transformácie, ktoré vyrážajú dych
          </h1>
          <p className="text-hunter/80 max-w-2xl mx-auto text-lg pt-2">
            Pozrite sa, ako dokážeme premeniť zanedbané priestory na dokonalú oázu pokoja.
          </p>
        </div>

        <div className="rounded-2xl overflow-hidden shadow-[0_20px_50px_rgb(0,0,0,0.1)] border-4 border-white max-w-5xl mx-auto">
          <ReactCompareSlider
            itemOne={<ReactCompareSliderImage src="/service_design.png" alt="Pred realizáciou" />}
            itemTwo={<ReactCompareSliderImage src="/service_realization.png" alt="Po realizácii" />}
            className="h-[400px] md:h-[600px] w-full"
          />
        </div>
      </section>

      {/* Masonry Layout Section */}
      <section className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="mb-12">
          <h2 className="text-3xl font-serif text-hunter font-bold mb-2">Vybrané realizácie</h2>
          <div className="w-16 h-1 bg-terracotta rounded-full"></div>
        </div>

        {/* CSS Masonry */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {portfolio.map((project) => (
            <div 
              key={project.id} 
              className={`relative w-full rounded-2xl overflow-hidden break-inside-avoid group shadow-sm bg-sage/20 ${project.height}`}
            >
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {/* Overlay with info */}
              <div className="absolute inset-0 bg-gradient-to-t from-hunter/90 via-hunter/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <h3 className="text-xl font-serif font-bold text-white mb-1">{project.title}</h3>
                <div className="flex items-center text-white/80 text-sm">
                  <MapPin className="w-4 h-4 mr-1" />
                  {project.location}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
