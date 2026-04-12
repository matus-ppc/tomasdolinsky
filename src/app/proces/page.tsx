"use client";

import { MessageSquareText, Compass, Shovel, Sprout } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Konzultácia",
    icon: MessageSquareText,
    description: "Všetko začína rozhovorom priamo u vás na pozemku. Vypočujem si vaše predstavy, zhodnotíme terénne možnosti, orientáciu svetových strán, typ pôdy a existujúcu zeleň. Zároveň s vami preberieme orientačný rozpočet a celkové požiadavky na náročnosť údržby, aby som pripravil riešenie na mieru.",
  },
  {
    number: "02",
    title: "Dizajn a štúdia",
    icon: Compass,
    description: "Na základe konzultácie vytvorím detailnú architektonickú štúdiu. Budete presne vedieť, ako rozložím jednotlivé zóny, vypracujem zoznam navrhovanej zelene s ohľadom na celoročnú estetiku a pripravím 3D vizualizáciu priestoru. Po schválení návrhu nasleduje presná cenová kalkulácia realizácie.",
  },
  {
    number: "03",
    title: "Realizácia na kľúč",
    icon: Shovel,
    description: "Samotný proces vzniku vašej oázy. Od terénnych a zemných prác, cez inštaláciu automatického závlahového systému, drobnú architektúru (chodníky, osvetlenie) až po starostlivú výsadbu vybraných druhov rastlín a pokládku zdravého zeleného trávnika od certifikovaného pestovateľa.",
  },
  {
    number: "04",
    title: "Dlhodobá údržba",
    icon: Sprout,
    description: "Odovzdaním záhrady moja práca nemusí končiť. Ponúkam balíky odbornej a pravidelnej údržby počas všetkých ročných období, aby vaša záhrada bola zdravá, kvety krásne a stromy vitálne. Užite si oddych bez starostí o kosenie a prerezávanie.",
  }
];

export default function ProcessPage() {
  return (
    <div className="pt-32 pb-24 min-h-screen bg-off-white">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        
        <div className="text-center mb-20">
          <h1 className="text-4xl md:text-5xl font-serif text-hunter font-bold mb-4">
            Naša cesta k vašej zálube
          </h1>
          <p className="text-hunter/80 max-w-xl mx-auto text-lg pt-2">
            Transparentný postup práce, vďaka ktorému viete presne, aký je ďalší krok ku krásnej záhrade.
          </p>
        </div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-sage/30 -translate-x-1/2 rounded-full z-0"></div>

          <div className="space-y-16 md:space-y-24 relative z-10">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isEven = index % 2 === 0;

              return (
                <div key={step.number} className={`flex flex-col md:flex-row items-center justify-between gap-8 md:gap-0 relative ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  
                  {/* Content Box */}
                  <div className={`w-full md:w-1/2 flex flex-col ${isEven ? 'md:items-end md:text-right md:pr-16 lg:pr-20' : 'md:items-start md:text-left md:pl-16 lg:pl-20'} bg-white md:bg-transparent p-6 rounded-2xl md:p-0 shadow-sm md:shadow-none border border-sage/10 md:border-none`}>
                    <p className="text-terracotta font-serif font-bold text-5xl mb-2 opacity-30">{step.number}</p>
                    <h2 className="text-2xl font-serif font-bold text-hunter mb-3">{step.title}</h2>
                    <p className="text-hunter/70 leading-relaxed max-w-sm">
                      {step.description}
                    </p>
                  </div>

                  {/* Center Dot with Icon */}
                  <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-16 h-16 rounded-full bg-off-white border-4 border-sage items-center justify-center shadow-lg">
                    <Icon className="w-8 h-8 text-hunter" />
                  </div>

                  {/* Visual Spacer for layout */}
                  <div className="hidden md:block md:w-1/2"></div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
