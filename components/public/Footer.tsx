import { Scissors } from 'lucide-react';

interface FooterProps {
  salonName: string;
  phone: string;
  address: string;
  instagram?: string;
  telegram?: string;
  facebook?: string;
}

export default function Footer({ salonName, phone, address, instagram, telegram, facebook }: FooterProps) {
  return (
    <footer className="bg-[#0a0908] border-t border-[#2d2926] py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-[#c9a84c] rounded-full flex items-center justify-center">
                <Scissors size={16} className="text-black" />
              </div>
              <span className="font-['Playfair_Display'] font-bold text-lg text-[#f5f0eb]">{salonName}</span>
            </div>
            <p className="text-sm text-[#555] leading-relaxed">
              Professional go&apos;zallik xizmatlari bilan siz uchun eng yaxshi natijani ta&apos;minlaymiz.
            </p>
          </div>

          <div>
            <h4 className="text-[#f5f0eb] font-medium mb-3 text-sm">Bog&apos;lanish</h4>
            <div className="space-y-1 text-sm text-[#555]">
              <p>{phone}</p>
              <p>{address}</p>
            </div>
          </div>

          {(instagram || telegram || facebook) && (
            <div>
              <h4 className="text-[#f5f0eb] font-medium mb-3 text-sm">Ijtimoiy tarmoqlar</h4>
              <div className="flex gap-2">
                {instagram && (
                  <a href={instagram} target="_blank" rel="noopener noreferrer"
                     className="w-9 h-9 rounded-lg border border-[#2d2926] flex items-center justify-center text-xs text-[#888680] hover:text-[#c9a84c] hover:border-[#c9a84c]/50 transition-colors">
                    IG
                  </a>
                )}
                {telegram && (
                  <a href={telegram} target="_blank" rel="noopener noreferrer"
                     className="w-9 h-9 rounded-lg border border-[#2d2926] flex items-center justify-center text-xs text-[#888680] hover:text-[#c9a84c] hover:border-[#c9a84c]/50 transition-colors">
                    TG
                  </a>
                )}
                {facebook && (
                  <a href={facebook} target="_blank" rel="noopener noreferrer"
                     className="w-9 h-9 rounded-lg border border-[#2d2926] flex items-center justify-center text-xs text-[#888680] hover:text-[#c9a84c] hover:border-[#c9a84c]/50 transition-colors">
                    FB
                  </a>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="border-t border-[#1a1918] pt-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-[#333]">© {new Date().getFullYear()} {salonName}. Barcha huquqlar himoyalangan.</p>
          <a href="/admin" className="text-xs text-[#222] hover:text-[#555] transition-colors">Admin panel</a>
        </div>
      </div>
    </footer>
  );
}
