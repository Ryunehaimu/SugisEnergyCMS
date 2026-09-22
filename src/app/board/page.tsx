import cmsData from '@/data/cms.json';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Board of Directors & Commissioners - PT Sugih Energy Tbk',
  description: 'Meet the leadership team of PT Sugih Energy Tbk — Board of Directors and Board of Commissioners.',
};

export default function BoardPage() {
  const cms = cmsData;

  return (
    <main className="bg-[#0B1117] min-h-screen text-white pt-28">

      {/* Hero */}
      <section className="pt-16 pb-24">
        <div className="max-w-[90%] xl:max-w-[88%] mx-auto px-6">
          <span className="text-primary font-bold text-sm tracking-widest uppercase mb-4 block">BOARD & GOVERNANCE</span>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-[0.95] mb-8 max-w-3xl">
            The people driving<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-[#FF9B44]">Indonesia's</span><br />
            energy future.
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl leading-relaxed">
            Led by seasoned energy veterans, corporate leaders, and independent commissioners committed to world-class stewardship and operational excellence.
          </p>
        </div>
      </section>

      {/* Board of Directors */}
      <section className="py-24 border-t border-white/5">
        <div className="max-w-[90%] xl:max-w-[88%] mx-auto px-6">
          <span className="text-primary font-bold text-sm tracking-widest uppercase mb-4 block">BOARD OF DIRECTORS</span>
          <h2 className="text-4xl font-bold mb-16 tracking-tight">Directors</h2>

          <div className="space-y-16">
            {cms.board.directors.map((person, idx) => (
              <div key={person.name} className={`grid lg:grid-cols-5 gap-12 items-start ${idx !== cms.board.directors.length - 1 ? 'pb-16 border-b border-white/5' : ''}`}>
                <div className="lg:col-span-1">
                  <div className="w-28 h-28 rounded-2xl bg-white/[0.03] border border-white/5 flex items-center justify-center">
                    <svg viewBox="0 0 100 100" fill="none" className="w-16 h-16 opacity-20">
                      <circle cx="50" cy="35" r="22" fill="white"/>
                      <ellipse cx="50" cy="90" rx="38" ry="28" fill="white"/>
                    </svg>
                  </div>
                </div>
                <div className="lg:col-span-4">
                  <div className="flex flex-wrap items-start gap-4 mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-white">{person.name}</h3>
                      <p className="text-primary font-medium mt-1">{person.title}</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    {person.description.split('\n\n').map((para, i) => (
                      <p key={i} className="text-gray-400 leading-relaxed">
                        {para}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Board of Commissioners */}
      <section className="py-24 bg-white/[0.015] border-t border-white/5">
        <div className="max-w-[90%] xl:max-w-[88%] mx-auto px-6">
          <span className="text-primary font-bold text-sm tracking-widest uppercase mb-4 block">BOARD OF COMMISSIONERS</span>
          <h2 className="text-4xl font-bold mb-16 tracking-tight">Commissioners</h2>

          <div className="space-y-16">
            {cms.board.commissioners.map((person, idx) => (
              <div key={person.name} className={`grid lg:grid-cols-5 gap-12 items-start ${idx !== cms.board.commissioners.length - 1 ? 'pb-16 border-b border-white/5' : ''}`}>
                <div className="lg:col-span-1">
                  <div className="w-28 h-28 rounded-2xl bg-white/[0.03] border border-white/5 flex items-center justify-center">
                    <svg viewBox="0 0 100 100" fill="none" className="w-16 h-16 opacity-20">
                      <circle cx="50" cy="35" r="22" fill="white"/>
                      <ellipse cx="50" cy="90" rx="38" ry="28" fill="white"/>
                    </svg>
                  </div>
                </div>
                <div className="lg:col-span-4">
                  <div className="flex flex-wrap items-start gap-4 mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-white">{person.name}</h3>
                      <p className="text-primary font-medium mt-1">{person.title}</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    {person.description.split('\n\n').map((para, i) => (
                      <p key={i} className="text-gray-400 leading-relaxed">
                        {para}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 border-t border-white/5">
        <div className="max-w-[90%] xl:max-w-[88%] mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6">Work with world-class leadership.</h2>
          <p className="text-gray-400 text-lg mb-10">Connect with us to explore partnership and investment opportunities.</p>
          <div className="flex justify-center gap-4 flex-wrap">
            <Link href="/#contact" className="bg-primary hover:bg-primary-dark text-white px-10 py-4 rounded-full font-bold tracking-wider text-sm transition-all shadow-lg shadow-primary/25">
              CONTACT US
            </Link>
            <Link href="/foreword" className="bg-white/10 hover:bg-white/20 border border-white/10 text-white px-10 py-4 rounded-full font-bold tracking-wider text-sm transition-all">
              READ FOREWORD
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
