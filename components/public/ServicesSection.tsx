'use client';
import { Clock, DollarSign, Sparkles } from 'lucide-react';

interface Service {
  id: number;
  name: string;
  description: string;
  price: string;
  duration: string;
  image_url: string;
}

interface ServicesSectionProps {
  services: Service[];
}

const icons = [Sparkles, Clock, DollarSign];

export default function ServicesSection({ services }: ServicesSectionProps) {
  return (
    <section id="services" className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-[#c9a84c] text-sm font-medium tracking-widest uppercase">Xizmatlar</span>
          <h2 className="font-['Playfair_Display'] text-4xl font-bold text-[#f5f0eb] mt-2 mb-4">
            Bizning Xizmatlarimiz
          </h2>
          <p className="text-[#888680] max-w-xl mx-auto">
            Har bir mijozimiz uchun eng yaxshi natijani ta&apos;minlaymiz
          </p>
          <div className="w-16 h-px bg-gradient-to-r from-transparent via-[#c9a84c] to-transparent mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <div
              key={service.id}
              className="group glass rounded-2xl p-6 card-hover border border-[#2d2926] hover:border-[#c9a84c]/30"
            >
              {service.image_url ? (
                <div className="w-full h-40 rounded-xl overflow-hidden mb-4">
                  <img
                    src={service.image_url}
                    alt={service.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              ) : (
                <div className="w-12 h-12 rounded-xl bg-[#c9a84c]/10 border border-[#c9a84c]/20 flex items-center justify-center mb-4 group-hover:bg-[#c9a84c]/20 transition-colors">
                  <Sparkles size={22} className="text-[#c9a84c]" />
                </div>
              )}

              <h3 className="font-semibold text-[#f5f0eb] text-lg mb-2 group-hover:text-[#c9a84c] transition-colors">
                {service.name}
              </h3>
              {service.description && (
                <p className="text-sm text-[#888680] mb-4 leading-relaxed">{service.description}</p>
              )}

              <div className="flex items-center justify-between pt-4 border-t border-[#2d2926]">
                {service.price && (
                  <span className="text-[#c9a84c] font-semibold text-sm">{service.price}</span>
                )}
                {service.duration && (
                  <span className="text-xs text-[#555] flex items-center gap-1">
                    <Clock size={12} />
                    {service.duration}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
