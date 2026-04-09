"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Compass, Shovel, Sprout, Droplets } from "lucide-react";
import clsx from "clsx";

const services = [
  {
    id: "navrh",
    title: "Návrh záhrad",
    icon: Compass,
    summary: "Architektonický koncept, ktorý spája estetiku a funkcionalitu.",
    description: "Každý projekt začína detailnou analýzou pozemku a dôkladným rozhovorom s vami. Zistím vaše potreby, obľúbené farby, preferenciu rastlín a spôsob, akým chcete záhradu využívať. Následne vytvorím komplexnú štúdiu, ktorá zahŕňa osadzovací plán, 3D vizualizácie a detailný výber materiálov. Mojím cieľom je, aby každý kút vašej záhrady mal svoj zmysel a prispieval k celkovej harmónii.",
    images: [
      "/service_design.png",
      "/service_realization.png",
      "/service_detail.png",
      "/service_maintenance.png"
    ]
  },
  {
    id: "realizacia",
    title: "Realizácia na kľúč",
    icon: Shovel,
    summary: "Pretavíme návrh na skutočnosť s dôrazom na detaily a kvalitu.",
    description: "Som perfekcionista. Pri samotnej realizácii dohliadam na každučký detail, od precíznej úpravy terénu, cez odbornú výsadbu rastlín, pokládku trávnikov, až po budovanie menších architektonických prvkov ako sú chodníky či oporné múriky. Spolupracujem len s overenými dodávateľmi rastlín a materiálov, aby som garantoval, že vaša záhrada bude prosperovať dlhé roky a odrážať prémiovú kvalitu.",
    images: [
      "/service_realization.png",
      "/service_design.png",
      "/service_zavlahy.png",
      "/service_detail.png"
    ]
  },
  {
    id: "udrzba",
    title: "Pravidelná údržba",
    icon: Sprout,
    summary: "Odborná starostlivosť pre zachovanie dokonalej krásy vašej záhrady.",
    description: "Záhrada je živý organizmus, ktorý potrebuje pravidelnú a odbornú starostlivosť. Ponúkam komplexné programy údržby prispôsobené ročným obdobiam a špecifickým potrebám vašich rastlín. Moje služby zahŕňajú jarný a jesenný rez drevín, vertikutáciu a hnojenie trávnika, ochranu rastlín proti škodcom, pletie záhonov či zazimovanie chúlostivých druhov. Užite si krásnu záhradu bez námahy.",
    images: [
      "/service_maintenance.png",
      "/service_detail.png",
      "/service_realization.png",
      "/service_zavlahy.png"
    ]
  },
  {
    id: "zavlahy",
    title: "Závlahové systémy",
    icon: Droplets,
    summary: "Inteligentné riešenia pre efektívne zalievanie a šetrenie vody.",
    description: "Správny závlahový systém je kľúčom k sviežej a zelenej záhrade, a to najmä počas suchých letných mesiacov. Navrhujem a inštalujem moderné, automatizované závlahové systémy, ktoré dodávajú presne toľko vody, koľko rastliny potrebujú. Moje inteligentné riešenia, vybavené senzormi dažďa a vlhkosti, nielenže zabezpečujú ideálne podmienky pre rast, ale navyše šetria vodu a predchádzajú premáčaniu pôdy.",
    images: [
      "/service_zavlahy.png",
      "/service_maintenance.png",
      "/service_detail.png",
      "/service_realization.png"
    ]
  }
];

export default function ServicesPage() {
  const [expandedId, setExpandedId] = useState<string | null>("navrh");

  return (
    <div className="pt-32 pb-24 min-h-screen bg-off-white">
      <div className="max-w-5xl mx-auto px-6 md:px-12">
        
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-serif text-hunter font-bold mb-4">
            Moje Služby
          </h1>
          <p className="text-hunter/80 max-w-2xl mx-auto text-lg pt-2">
            Zameriavam sa na to, aby som vám priniesol kompletné riešenia pre vašu exteriérovú oázu, od prvých myšlienok až po dokonalý rast.
          </p>
        </div>

        <div className="space-y-6">
          {services.map((service) => {
            const isExpanded = expandedId === service.id;
            const Icon = service.icon;

            return (
              <div 
                key={service.id} 
                className={clsx(
                  "border border-sage/30 rounded-2xl overflow-hidden transition-all duration-300",
                  isExpanded ? "bg-white shadow-[0_8px_30px_rgb(0,0,0,0.06)]" : "bg-white/50 hover:bg-white"
                )}
              >
                {/* Header (Trigger) */}
                <button
                  onClick={() => setExpandedId(isExpanded ? null : service.id)}
                  className="w-full text-left px-6 py-6 md:px-8 md:py-8 flex items-center justify-between focus:outline-none"
                >
                  <div className="flex items-center gap-6">
                    <div className={clsx(
                      "p-4 rounded-xl transition-colors",
                      isExpanded ? "bg-terracotta/10 text-terracotta" : "bg-sage/10 text-hunter"
                    )}>
                      <Icon className="w-8 h-8" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-serif font-bold text-hunter mb-1">{service.title}</h2>
                      <p className="text-hunter/70">{service.summary}</p>
                    </div>
                  </div>
                  <div className={clsx(
                    "w-10 h-10 rounded-full flex items-center justify-center transition-transform duration-300",
                    isExpanded ? "rotate-180 bg-hunter text-off-white" : "bg-sage/20 text-hunter"
                  )}>
                    <ChevronDown className="w-5 h-5" />
                  </div>
                </button>

                {/* Content (Expanded) */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-8 md:px-8 md:pb-10 pt-2 border-t border-sage/20">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
                          <div>
                            <h3 className="text-xl font-serif font-bold text-hunter mb-4">O službe</h3>
                            <p className="text-hunter/80 leading-relaxed">
                              {service.description}
                            </p>
                          </div>
                          <div>
                            <h3 className="text-xl font-serif font-bold text-hunter mb-4">Ukážky z praxe</h3>
                            <div className="grid grid-cols-2 gap-3">
                              {service.images.map((img, idx) => (
                                <div key={idx} className="relative h-32 md:h-40 rounded-lg overflow-hidden group">
                                  <Image
                                    src={img}
                                    alt={`${service.title} - Ukážka ${idx + 1}`}
                                    fill
                                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                                  />
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
