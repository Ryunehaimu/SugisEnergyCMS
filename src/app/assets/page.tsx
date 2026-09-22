import cmsData from '@/data/cms.json';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Assets - PT Sugih Energy Tbk',
  description: 'Explore our upstream oil & gas asset portfolio: Lemang Block, Kalyani Block, and Selat Panjang Block in Sumatra, Indonesia.',
};

const statusColor: Record<string, string> = {
  lemang: 'bg-green-500/10 text-green-400 border-green-500/20',
  kalyani: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  'selat-panjang': 'bg-amber-500/10 text-amber-400 border-amber-500/20',
};

export default function AssetsPage() {
  const cms = cmsData;

  return (
    <main className="bg-[#0B1117] min-h-screen text-white pt-28">

      {/* Hero */}
      <section className="pt-16 pb-24">
        <div className="max-w-[90%] xl:max-w-[88%] mx-auto px-6">
          <span className="text-primary font-bold text-sm tracking-widest uppercase mb-4 block">EXPLORATION & PRODUCTION</span>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-[0.95] mb-8 max-w-3xl">
            Sumatra's premier<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-[#FF9B44]">hydrocarbon</span><br />
            asset portfolio.
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl leading-relaxed">
            Three strategically located blocks across Sumatra's proven petroleum basins, with aggregate prospective resources of over 511 million barrels of oil and 467 Bcf of natural gas.
          </p>
        </div>
      </section>

      {/* Stats bar */}
      <section className="py-10 bg-white/[0.02] border-y border-white/5">
        <div className="max-w-[90%] xl:max-w-[88%] mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: '3', label: 'Active Blocks' },
              { value: '511M', label: 'Bbls Oil Resources*' },
              { value: '467', label: 'Bcf Gas Resources*' },
              { value: 'Sumatra', label: 'Operating Region' },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <p className="text-3xl md:text-4xl font-black text-primary mb-1">{s.value}</p>
                <p className="text-gray-500 text-sm">{s.label}</p>
              </div>
            ))}
          </div>
          <p className="text-gray-600 text-xs mt-6 text-center">* Gross recoverable prospective resources — DeGolyer & MacNaughton (Lemang block)</p>
        </div>
      </section>

      {/* Blocks detail */}
      {cms.exploration.blocks.map((block, idx) => (
        <section
          key={block.id}
          id={block.id}
          className={`py-24 ${idx % 2 === 0 ? '' : 'bg-white/[0.015]'} border-b border-white/5`}
        >
          <div className="max-w-[90%] xl:max-w-[88%] mx-auto px-6">
            <div className="grid lg:grid-cols-5 gap-16">
              {/* Left */}
              <div className="lg:col-span-2">
                <div className={`inline-flex items-center gap-2 border rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider mb-6 ${statusColor[block.id] ?? 'bg-white/5 text-gray-400 border-white/10'}`}>
                  <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
                  {block.id.replace('-', ' ').toUpperCase()}
                </div>
                <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-3">{block.name}</h2>
                <p className="text-primary font-medium mb-8">{block.location}</p>

                {/* Participation table */}
                <div className="bg-white/[0.03] border border-white/5 rounded-2xl p-6 mb-6">
                  <h5 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-4">PARTICIPATING INTEREST</h5>
                  <div className="space-y-3">
                    {block.participation.map((p) => (
                      <div key={p.name} className="flex justify-between items-center">
                        <span className="text-gray-300 text-sm">{p.name}</span>
                        <span className="text-primary font-bold">{p.percentage}</span>
                      </div>
                    ))}
                  </div>
                  {block.note && (
                    <p className="text-gray-600 text-xs mt-4 border-t border-white/5 pt-4">{block.note}</p>
                  )}
                </div>
              </div>

              {/* Right */}
              <div className="lg:col-span-3">
                <div className="prose prose-invert prose-lg max-w-none">
                  {block.description.split('\n\n').map((para, i) => (
                    <p key={i} className="text-gray-400 leading-relaxed mb-5 last:mb-0">
                      {para}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="py-24">
        <div className="max-w-[90%] xl:max-w-[88%] mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6">Interested in a partnership?</h2>
          <p className="text-gray-400 text-lg mb-10">Contact our investor relations team to discuss joint venture and partnership opportunities.</p>
          <Link href="/#contact" className="bg-primary hover:bg-primary-dark text-white px-10 py-4 rounded-full font-bold tracking-wider text-sm transition-all shadow-lg shadow-primary/25">
            GET IN TOUCH
          </Link>
        </div>
      </section>

    </main>
  );
}
