'use client';

import Link from 'next/link';

export default function Footer({ cms }: { cms: any }) {
  if (!cms) return null;
  return (
      <footer id="contact" className="bg-[#0B1117] pt-24 pb-8 border-t border-white/5 text-gray-400 text-sm relative overflow-hidden">
        <div className="max-w-[90%] xl:max-w-[88%] mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 mb-24">
            <div>
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-full bg-[#FF6B00]/10 flex items-center justify-center border border-[#FF6B00]/30">
                  <div className="w-7 h-7 rounded-full bg-[#FF6B00] flex items-center justify-center">
                    <span className="text-white font-bold text-xs">S</span>
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-xl tracking-tight text-white mb-0.5">PT SUGIH ENERGY TBK</h4>
                  <p className="text-gray-500 text-xs">Indonesia Stock Exchange: SUGI</p>
                </div>
              </div>
              <p className="max-w-md leading-relaxed mb-10 text-gray-400 text-[14px]">
                {cms.footer.description}
              </p>
              
              <div className="grid sm:grid-cols-2 gap-8 mb-12">
                <div>
                  <h5 className="text-white font-bold mb-3 uppercase tracking-wider text-[11px]">HEAD OFFICE</h5>
                  <div className="whitespace-pre-line leading-relaxed text-gray-400 text-[13px]">
                    {cms.footer.headOffice}
                  </div>
                </div>
                <div>
                  <h5 className="text-white font-bold mb-3 uppercase tracking-wider text-[11px]">CONTACT & RELATIONS</h5>
                  <div className="whitespace-pre-line leading-relaxed text-gray-400 text-[13px]">
                    {cms.footer.contact}
                  </div>
                </div>
              </div>

              <div className="flex gap-6 text-[11px] font-bold uppercase tracking-wider text-gray-500">
                <Link href="/about" className="hover:text-white transition-colors">ABOUT US</Link>
                <Link href="/assets" className="hover:text-white transition-colors">ASSETS</Link>
                <Link href="/about#vision" className="hover:text-white transition-colors">VISION</Link>
                <Link href="/board" className="hover:text-white transition-colors">GOVERNANCE</Link>
                <Link href="/foreword" className="hover:text-white transition-colors">FOREWORD</Link>
              </div>
            </div>
            
            <div className="bg-white/[0.02] p-8 md:p-10 rounded-2xl border border-white/5 backdrop-blur-sm">
              <h5 className="text-white font-bold mb-2 text-xl tracking-tight">Institutional Investor Inquiries</h5>
              <p className="mb-8 leading-relaxed text-gray-400 text-[13px]">Submit your inquiry directly to our corporate communications and investor relations desk.</p>
              
              <form className="space-y-5">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-2">FULL NAME</label>
                  <input type="text" placeholder="e.g. Ir. Budi Santoso" className="w-full bg-[#121212] border border-white/5 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-[#FF6B00]/50 transition-colors text-sm" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-2">EMAIL ADDRESS</label>
                  <input type="email" placeholder="budi.santoso@organization.com" className="w-full bg-[#121212] border border-white/5 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-[#FF6B00]/50 transition-colors text-sm" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-2">NATURE OF INQUIRY</label>
                  <textarea placeholder="Specify your request regarding Sumatra assets, financial reports, or governance..." rows={3} className="w-full bg-[#121212] border border-white/5 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-[#FF6B00]/50 transition-colors resize-none text-sm"></textarea>
                </div>
                <button type="button" className="w-full bg-[#FF6B00] hover:bg-[#FF6B00]/90 text-white font-bold text-sm tracking-wider uppercase py-3 rounded-lg transition-colors mt-2 shadow-lg shadow-[#FF6B00]/20">
                  SEND MESSAGE
                </button>
              </form>
            </div>
          </div>
        </div>
          
        {/* Giant background text */}
        <div className="w-full overflow-hidden border-t border-white/5 pt-8 pb-8 relative z-0 mt-8">
          <div className="animate-marquee opacity-[0.04] pointer-events-none">
            <span className="text-[15vw] font-black leading-none text-white whitespace-nowrap tracking-tighter mx-8">
              SUGIH ENERGY
            </span>
            <span className="text-[15vw] font-black leading-none text-white whitespace-nowrap tracking-tighter mx-8">
              SUGIH ENERGY
            </span>
          </div>
        </div>

        <div className="max-w-[90%] xl:max-w-[88%] mx-auto px-6 relative z-10">
          <div className="relative py-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-[12px] text-gray-500">
              {cms.footer.copyright}
            </div>
            <div className="flex gap-6 text-[12px] text-gray-500">
              <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
              <Link href="#" className="hover:text-white transition-colors">Terms of Disclosure</Link>
              <Link href="#" className="hover:text-white transition-colors">IDX Disclosures</Link>
            </div>
          </div>
        </div>
      </footer>
  );
}
