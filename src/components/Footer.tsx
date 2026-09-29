'use client';

import Link from 'next/link';

export default function Footer({ cms }: { cms: any }) {
  const footer = cms?.footer;
  if (!footer || footer.visible === false) return null;

  const companyName = footer.companyName || 'PT SUGIH ENERGY TBK';
  const ticker = footer.ticker || 'Indonesia Stock Exchange: SUGI';
  const links: { id?: string; label: string; href: string }[] = footer.links || [];
  const form = footer.form || {};

  return (
    <footer id="contact" className="bg-[#0B1117] pt-16 md:pt-24 pb-8 border-t border-white/5 text-gray-400 text-sm relative overflow-hidden">
      <div className="max-w-[90%] xl:max-w-[88%] mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-16 mb-16 md:mb-24">
          <div>
            <div className="flex items-center gap-3 md:gap-4 mb-6 md:mb-8">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-[#FF6B00]/10 flex items-center justify-center border border-[#FF6B00]/30">
                <div className="w-6 h-6 md:w-7 md:h-7 rounded-full bg-[#FF6B00] flex items-center justify-center">
                  <span className="text-white font-bold text-[10px] md:text-xs">S</span>
                </div>
              </div>
              <div>
                <h4 className="font-bold text-lg md:text-xl tracking-tight text-white mb-0.5">{companyName}</h4>
                <p className="text-gray-500 text-[10px] md:text-xs">{ticker}</p>
              </div>
            </div>
            <p className="max-w-md leading-relaxed mb-6 md:mb-10 text-gray-400 text-[12px] md:text-[14px]">
              {footer.description}
            </p>

            <div className="grid sm:grid-cols-2 gap-6 md:gap-8 mb-8 md:mb-12">
              <div>
                <h5 className="text-white font-bold mb-2 md:mb-3 uppercase tracking-wider text-[10px] md:text-[11px]">HEAD OFFICE</h5>
                <div className="whitespace-pre-line leading-relaxed text-gray-400 text-[11px] md:text-[13px]">
                  {footer.headOffice}
                </div>
              </div>
              <div>
                <h5 className="text-white font-bold mb-2 md:mb-3 uppercase tracking-wider text-[10px] md:text-[11px]">CONTACT & RELATIONS</h5>
                <div className="whitespace-pre-line leading-relaxed text-gray-400 text-[11px] md:text-[13px]">
                  {footer.contact}
                </div>
              </div>
            </div>

            {links.length > 0 && (
              <div className="flex flex-wrap gap-3 md:gap-6 text-[10px] md:text-[11px] font-bold uppercase tracking-wider text-gray-500">
                {links.map((link: { id?: string; label: string; href: string }, i: number) => (
                  <Link key={link.id || i} href={link.href} className="hover:text-white transition-colors">{link.label}</Link>
                ))}
              </div>
            )}
          </div>

          <div className="bg-white/[0.02] p-5 md:p-8 lg:p-10 rounded-2xl border border-white/5 backdrop-blur-sm">
            <h5 className="text-white font-bold mb-2 text-lg md:text-xl tracking-tight">{form.title || 'Institutional Investor Inquiries'}</h5>
            <p className="mb-5 md:mb-8 leading-relaxed text-gray-400 text-[11px] md:text-[13px]">{form.description}</p>

            <form className="space-y-4 md:space-y-5">
              <div>
                <label className="block text-[9px] md:text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-2">FULL NAME</label>
                <input type="text" placeholder={form.namePlaceholder || 'e.g. Ir. Budi Santoso'} className="w-full bg-[#121212] border border-white/5 rounded-lg px-3 md:px-4 py-2 md:py-3 text-white placeholder-gray-600 focus:outline-none focus:border-[#FF6B00]/50 transition-colors text-xs md:text-sm" />
              </div>
              <div>
                <label className="block text-[9px] md:text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-2">EMAIL ADDRESS</label>
                <input type="email" placeholder={form.emailPlaceholder || 'budi.santoso@organization.com'} className="w-full bg-[#121212] border border-white/5 rounded-lg px-3 md:px-4 py-2 md:py-3 text-white placeholder-gray-600 focus:outline-none focus:border-[#FF6B00]/50 transition-colors text-xs md:text-sm" />
              </div>
              <div>
                <label className="block text-[9px] md:text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-2">NATURE OF INQUIRY</label>
                <textarea placeholder={form.messagePlaceholder || 'Specify your request regarding Sumatra assets, financial reports, or governance...'} rows={3} className="w-full bg-[#121212] border border-white/5 rounded-lg px-3 md:px-4 py-2 md:py-3 text-white placeholder-gray-600 focus:outline-none focus:border-[#FF6B00]/50 transition-colors resize-none text-xs md:text-sm"></textarea>
              </div>
              <button type="button" className="w-full bg-[#FF6B00] hover:bg-[#FF6B00]/90 text-white font-bold text-xs md:text-sm tracking-wider uppercase py-2 md:py-3 rounded-lg transition-colors mt-2 shadow-lg shadow-[#FF6B00]/20">
                {form.button || 'SEND MESSAGE'}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Giant background text */}
      <div className="w-full overflow-hidden border-t border-white/5 pt-6 md:pt-8 pb-6 md:pb-8 relative z-0 mt-6 md:mt-8">
        <div className="animate-marquee opacity-[0.04] pointer-events-none">
          <span className="text-[12vw] md:text-[15vw] font-black leading-none text-white whitespace-nowrap tracking-tighter mx-4 md:mx-8">
            SUGIH ENERGY
          </span>
          <span className="text-[12vw] md:text-[15vw] font-black leading-none text-white whitespace-nowrap tracking-tighter mx-4 md:mx-8">
            SUGIH ENERGY
          </span>
        </div>
      </div>

      <div className="max-w-[90%] xl:max-w-[88%] mx-auto px-4 md:px-6 relative z-10">
        <div className="relative py-6 md:py-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-3 md:gap-4">
          <div className="text-[10px] md:text-[12px] text-gray-500 text-center md:text-left">
            {footer.copyright}
          </div>
          <div className="flex gap-3 md:gap-6 text-[10px] md:text-[12px] text-gray-500 flex-wrap justify-center">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Disclosure</Link>
            <Link href="#" className="hover:text-white transition-colors">IDX Disclosures</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
