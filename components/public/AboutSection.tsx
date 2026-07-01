import { CheckCircle2, Clock, MapPin, Phone } from 'lucide-react';

interface AboutProps {
  text: string;
  phone: string;
  address: string;
  workingHours: string;
  instagram?: string;
  telegram?: string;
  facebook?: string;
}

export default function AboutSection({ text, phone, address, workingHours, instagram, telegram, facebook }: AboutProps) {
  const features = [
    'Professional mutaxassislar',
    'Premium sifatli mahsulotlar',
    'Qulay joylashuv',
    'Hamyonbop narxlar',
    'Individual yondashuv',
    'Zamonaviy uskunalar',
  ];

  return (
    <section id="about" className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-[#c9a84c] text-sm font-medium tracking-widest uppercase">Biz haqimizda</span>
            <h2 className="font-['Playfair_Display'] text-4xl font-bold text-[#f5f0eb] mt-2 mb-6">
              Nima uchun biz?
            </h2>
            <p className="text-[#888680] leading-relaxed mb-8 text-base">{text}</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {features.map(f => (
                <div key={f} className="flex items-center gap-2 text-sm text-[#f5f0eb]">
                  <CheckCircle2 size={16} className="text-[#c9a84c] shrink-0" />
                  {f}
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div className="glass rounded-2xl p-6 border border-[#2d2926]">
              <h3 className="font-semibold text-[#f5f0eb] mb-4 font-['Playfair_Display'] text-xl">
                Bog&apos;lanish
              </h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-8 h-8 bg-[#c9a84c]/10 rounded-lg flex items-center justify-center shrink-0">
                    <Phone size={14} className="text-[#c9a84c]" />
                  </div>
                  <span className="text-[#f5f0eb]">{phone}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-8 h-8 bg-[#c9a84c]/10 rounded-lg flex items-center justify-center shrink-0">
                    <MapPin size={14} className="text-[#c9a84c]" />
                  </div>
                  <span className="text-[#888680]">{address}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-8 h-8 bg-[#c9a84c]/10 rounded-lg flex items-center justify-center shrink-0">
                    <Clock size={14} className="text-[#c9a84c]" />
                  </div>
                  <span className="text-[#888680]">{workingHours}</span>
                </div>
              </div>

              {(instagram || telegram || facebook) && (
                <div className="mt-4 pt-4 border-t border-[#2d2926] flex gap-3">
                  {instagram && (
                    <a href={instagram} target="_blank" rel="noopener noreferrer"
                       className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-medium rounded-lg hover:opacity-80 transition-opacity">
                      Instagram
                    </a>
                  )}
                  {telegram && (
                    <a href={telegram} target="_blank" rel="noopener noreferrer"
                       className="px-4 py-2 bg-[#0088cc] text-white text-xs font-medium rounded-lg hover:opacity-80 transition-opacity">
                      Telegram
                    </a>
                  )}
                  {facebook && (
                    <a href={facebook} target="_blank" rel="noopener noreferrer"
                       className="px-4 py-2 bg-[#1877f2] text-white text-xs font-medium rounded-lg hover:opacity-80 transition-opacity">
                      Facebook
                    </a>
                  )}
                </div>
              )}
            </div>

            <div className="grid grid-cols-3 gap-4">
              {[['500+', 'Mijozlar'], ['5+', 'Yil tajriba'], ['20+', 'Xizmat turi']].map(([num, label]) => (
                <div key={label} className="glass rounded-xl p-4 text-center border border-[#2d2926]">
                  <div className="text-2xl font-bold text-[#c9a84c] font-['Playfair_Display']">{num}</div>
                  <div className="text-xs text-[#888680] mt-1">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
