import { getCmsData } from '@/lib/cms';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us - PT Sugih Energy Tbk',
  description: 'Learn about PT Sugih Energy Tbk — our history, philosophy, vision, and company structure.',
};

// CMS content lives in the database — render at request time.
export const dynamic = 'force-dynamic';

export default async function AboutPage() {
  const cms = await getCmsData();
  const page = cms.aboutPage;

  return (
    <main className="bg-[#0B1117] min-h-screen text-white pt-28">

      {/* Hero */}
      <section className="pt-16 pb-24">
        <div className="max-w-[90%] xl:max-w-[88%] mx-auto px-6">
          <span className="text-primary font-bold text-sm tracking-widest uppercase mb-4 block">{page.hero.label}</span>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-[0.95] mb-8 max-w-3xl">
            {page.hero.title1}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-[#FF9B44]">{page.hero.title2}</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl leading-relaxed">
            {page.hero.subtitle}
          </p>
        </div>
      </section>

      {/* Definition */}
      <section className="py-24 bg-white/[0.02] border-y border-white/5">
        <div className="max-w-[90%] xl:max-w-[88%] mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-block bg-primary/10 border border-primary/20 rounded-2xl px-8 py-6 mb-8">
                <p className="text-primary font-black text-2xl tracking-tight">{page.definition.word}</p>
                <p className="text-gray-300 text-xl italic mt-1">&ldquo;{page.definition.meaning}&rdquo;</p>
              </div>
              <p className="text-gray-400 text-lg leading-relaxed">
                {page.definition.description}
              </p>
            </div>
            <div className="flex flex-col gap-6">
              {page.stats.map((item: { id: string; label: string; value: string; description: string }) => (
                <div key={item.id} className="bg-white/[0.03] border border-white/5 rounded-2xl p-6 flex items-center gap-6">
                  <div className="min-w-[80px]">
                    <span className="text-gray-500 text-xs uppercase tracking-wider block mb-1">{item.label}</span>
                    <span className="text-primary font-black text-3xl">{item.value}</span>
                  </div>
                  <p className="text-gray-400">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* History */}
      <section className="py-24">
        <div className="max-w-[90%] xl:max-w-[88%] mx-auto px-6">
          <span className="text-primary font-bold text-sm tracking-widest uppercase mb-4 block">{page.history.label}</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-8 tracking-tight">{page.history.title}</h2>
          <div className="grid lg:grid-cols-2 gap-16 mb-16">
            <div className="space-y-6">
              {page.history.paragraphs.map((p: string, i: number) => (
                <p key={i} className="text-gray-400 leading-relaxed text-lg">{p}</p>
              ))}
            </div>
            <div>
              <div className="relative pl-6 border-l border-white/10">
                {page.history.milestones.map((m: { id: string; date: string; text: string }) => (
                  <div key={m.id} className="relative mb-8 last:mb-0">
                    <div className="absolute -left-[25px] top-1 w-3 h-3 rounded-full bg-primary border-2 border-[#0B1117]" />
                    <span className="text-primary text-xs font-bold uppercase tracking-wider block mb-1">{m.date}</span>
                    <p className="text-gray-300 leading-relaxed">{m.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-24 bg-white/[0.02] border-y border-white/5">
        <div className="max-w-[90%] xl:max-w-[88%] mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-primary font-bold text-sm tracking-widest uppercase mb-4 block">{page.philosophy.label}</span>
              <h2 className="text-4xl md:text-5xl font-bold mb-8 tracking-tight">{page.philosophy.title}</h2>
              <p className="text-gray-400 text-lg leading-relaxed">{page.philosophy.text}</p>
            </div>
            <div className="flex justify-center">
              <div className="w-64 h-64 rounded-full border-2 border-primary/30 flex items-center justify-center relative">
                <div className="w-48 h-48 rounded-full border border-primary/20 flex items-center justify-center">
                  <span className="text-[100px] font-black text-primary/60 leading-none">∞</span>
                </div>
                <div className="absolute top-4 left-1/2 -translate-x-1/2 text-xs text-gray-500 uppercase tracking-widest">Wealth</div>
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-xs text-gray-500 uppercase tracking-widest">Prosperity</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision */}
      <section id="vision" className="py-24">
        <div className="max-w-[90%] xl:max-w-[88%] mx-auto px-6">
          <span className="text-primary font-bold text-sm tracking-widest uppercase mb-4 block">{page.vision.label}</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-12 tracking-tight max-w-2xl">{page.vision.title}</h2>
          <div className="max-w-3xl bg-white/[0.03] border border-white/5 rounded-3xl p-10">
            <p className="text-gray-300 text-xl leading-relaxed whitespace-pre-line">{page.vision.text}</p>
          </div>
          <div className="flex gap-4 mt-12 flex-wrap">
            {page.vision.button && (
              <Link href={page.vision.buttonLink || '/assets'} className="bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-full font-bold tracking-wider text-sm transition-all shadow-lg shadow-primary/25">
                {page.vision.button}
              </Link>
            )}
            {page.vision.button2 && (
              <Link href={page.vision.button2Link || '/board'} className="bg-white/10 hover:bg-white/20 border border-white/10 text-white px-8 py-4 rounded-full font-bold tracking-wider text-sm transition-all">
                {page.vision.button2}
              </Link>
            )}
          </div>
        </div>
      </section>

    </main>
  );
}
