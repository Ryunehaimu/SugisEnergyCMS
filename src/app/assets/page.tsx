import { getCmsData } from '@/lib/cms';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Assets - PT Sugih Energy Tbk',
  description: 'Explore our upstream oil & gas asset portfolio: Lemang Block, Kalyani Block, and Selat Panjang Block in Sumatra, Indonesia.',
};

// CMS content lives in the database — render at request time.
export const dynamic = 'force-dynamic';

// Badge color classes by color name (CMS-selectable) or legacy block id.
const BADGE_COLORS: Record<string, string> = {
  green: 'bg-green-500/10 text-green-400 border-green-500/20',
  blue: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  amber: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  red: 'bg-red-500/10 text-red-400 border-red-500/20',
  purple: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
  cyan: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
  gray: 'bg-white/5 text-gray-400 border-white/10',
};

const statusColor: Record<string, string> = {
  lemang: BADGE_COLORS.green,
  kalyani: BADGE_COLORS.blue,
  'selat-panjang': BADGE_COLORS.amber,
};

interface AssetBlock {
  id: string;
  name: string;
  location: string;
  color?: string;
  description: string;
  highlights: string[];
  participation: { name: string; percentage: string }[];
  note?: string;
}

export default async function AssetsPage() {
  const cms = await getCmsData();
  const page = cms.assetsPage;

  return (
    <main className="bg-[#0B1117] min-h-screen text-white pt-28">

      {/* Hero */}
      <section className="pt-12 md:pt-16 pb-16 md:pb-24">
        <div className="max-w-[90%] xl:max-w-[88%] mx-auto px-4 md:px-6">
          <span className="text-primary font-bold text-xs md:text-sm tracking-widest uppercase mb-4 block">{page.hero.label}</span>
          <h1 className="text-3xl md:text-5xl lg:text-7xl font-black tracking-tighter leading-[0.95] mb-6 md:mb-8 max-w-3xl">
            {page.hero.title1}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-[#FF9B44]">{page.hero.title2}</span>
          </h1>
          <p className="text-base md:text-xl text-gray-400 max-w-2xl leading-relaxed">
            {page.hero.subtitle}
          </p>
        </div>
      </section>

      {/* Stats bar */}
      <section className="py-8 md:py-10 bg-white/[0.02] border-y border-white/5">
        <div className="max-w-[90%] xl:max-w-[88%] mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {page.stats.map((s: { id: string; value: string; label: string }) => (
              <div key={s.id} className="text-center">
                <p className="text-2xl md:text-3xl lg:text-4xl font-black text-primary mb-1">{s.value}</p>
                <p className="text-gray-500 text-xs md:text-sm">{s.label}</p>
              </div>
            ))}
          </div>
          {page.statsNote && <p className="text-gray-600 text-[10px] md:text-xs mt-4 md:mt-6 text-center">{page.statsNote}</p>}
        </div>
      </section>

      {/* Blocks detail */}
      {page.blocks.map((block: AssetBlock, idx: number) => (
        <section
          key={block.id}
          id={block.id}
          className={`py-16 md:py-24 ${idx % 2 === 0 ? '' : 'bg-white/[0.015]'} border-b border-white/5`}
        >
          <div className="max-w-[90%] xl:max-w-[88%] mx-auto px-4 md:px-6">
            <div className="grid lg:grid-cols-5 gap-8 md:gap-16">
              {/* Left */}
              <div className="lg:col-span-2">
                <div className={`inline-flex items-center gap-2 border rounded-full px-3 md:px-4 py-1 md:py-1.5 text-[10px] md:text-xs font-bold uppercase tracking-wider mb-4 md:mb-6 ${BADGE_COLORS[block.color ?? ''] ?? statusColor[block.id] ?? BADGE_COLORS.gray}`}>
                  <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
                  {block.name.toUpperCase()}
                </div>
                <h2 className="text-2xl md:text-4xl lg:text-5xl font-black tracking-tight mb-2 md:mb-3">{block.name}</h2>
                <p className="text-primary font-medium mb-4 md:mb-8 text-sm md:text-base">{block.location}</p>

                {/* Participation table */}
                {block.participation.length > 0 && (
                  <div className="bg-white/[0.03] border border-white/5 rounded-2xl p-4 md:p-6 mb-4 md:mb-6">
                    <h5 className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-gray-500 mb-3 md:mb-4">PARTICIPATING INTEREST</h5>
                    <div className="space-y-2 md:space-y-3">
                      {block.participation.map((p: { name: string; percentage: string }, i: number) => (
                        <div key={i} className="flex justify-between items-center">
                          <span className="text-gray-300 text-xs md:text-sm">{p.name}</span>
                          <span className="text-primary font-bold text-xs md:text-sm">{p.percentage}</span>
                        </div>
                      ))}
                    </div>
                    {block.note && (
                      <p className="text-gray-600 text-[10px] md:text-xs mt-3 md:mt-4 border-t border-white/5 pt-3 md:pt-4">{block.note}</p>
                    )}
                  </div>
                )}
              </div>

              {/* Right */}
              <div className="lg:col-span-3">
                <div className="space-y-4 md:space-y-5">
                  {block.description.split('\n\n').map((para: string, i: number) => (
                    <p key={i} className="text-gray-400 leading-relaxed text-sm md:text-base">
                      {para}
                    </p>
                  ))}
                </div>

                {block.highlights.length > 0 && (
                  <div className="mt-6 md:mt-10 bg-white/[0.03] border border-white/5 rounded-2xl p-4 md:p-6">
                    <h5 className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-gray-500 mb-3 md:mb-4">OPERATIONAL HIGHLIGHTS</h5>
                    <ul className="space-y-3 md:space-y-4">
                      {block.highlights.map((h: string, i: number) => (
                        <li key={i} className="flex gap-2 md:gap-3">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0 mt-2 md:mt-2.5" />
                          <p className="text-gray-400 leading-relaxed text-xs md:text-[15px]">{h}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="py-16 md:py-24">
        <div className="max-w-[90%] xl:max-w-[88%] mx-auto px-4 md:px-6 text-center">
          <h2 className="text-2xl md:text-4xl font-bold mb-4 md:mb-6">{page.cta.title}</h2>
          <p className="text-gray-400 text-sm md:text-lg mb-6 md:mb-10">{page.cta.description}</p>
          <Link href={page.cta.buttonLink || '/#contact'} className="bg-primary hover:bg-primary-dark text-white px-8 md:px-10 py-3 md:py-4 rounded-full font-bold tracking-wider text-xs md:text-sm transition-all shadow-lg shadow-primary/25">
            {page.cta.button}
          </Link>
        </div>
      </section>

    </main>
  );
}
