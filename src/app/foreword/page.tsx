import { getCmsData } from '@/lib/cms';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Foreword - PT Sugih Energy Tbk',
  description: "President Director's foreword from Andhika Anindyaguna, PT Sugih Energy Tbk.",
};

// CMS content lives in the database — render at request time.
export const dynamic = 'force-dynamic';

export default async function ForewordPage() {
  const cms = await getCmsData();
  const page = cms.forewordPage;
  const initials = String(page.profileName || '')
    .split(' ')
    .filter(Boolean)
    .map((w: string) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <main className="bg-[#0B1117] min-h-screen text-white pt-28">

      <section className="pt-12 md:pt-16 pb-20 md:pb-32">
        <div className="max-w-[90%] xl:max-w-[88%] mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-8 md:gap-20 items-start">

            {/* Left – Profile & Label */}
            <div>
              <span className="text-primary font-bold text-xs md:text-sm tracking-widest uppercase mb-4 md:mb-6 block">{page.label}</span>

              <div className="relative rounded-3xl overflow-hidden bg-white/[0.03] border border-white/5 aspect-[3/4] max-w-xs md:max-w-sm w-full flex flex-col justify-end p-4 md:p-8">
                {page.profileImage ? (
                  <>
                    <img src={page.profileImage} alt={page.profileName} className="absolute inset-0 w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B1117] via-[#0B1117]/20 to-transparent" />
                  </>
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center opacity-10">
                    <svg viewBox="0 0 200 200" fill="white" className="w-48 h-48 md:w-64 md:h-64">
                      <circle cx="100" cy="70" r="40"/>
                      <ellipse cx="100" cy="170" rx="70" ry="50"/>
                    </svg>
                  </div>
                )}
                <div className="relative z-10">
                  <div className="w-8 md:w-12 h-0.5 bg-primary mb-2 md:mb-4" />
                  <p className="font-bold text-lg md:text-xl text-white">{page.profileName}</p>
                  <p className="text-gray-400 text-xs md:text-sm mt-1">{page.profileTitle}</p>
                </div>
              </div>

              <div className="mt-6 md:mt-8 flex flex-col gap-3 md:gap-4">
                {page.position && (
                  <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-3 md:p-5">
                    <span className="text-[10px] md:text-xs text-gray-500 uppercase tracking-widest block mb-1">Position</span>
                    <p className="text-white font-medium text-sm md:text-base">{page.position}</p>
                  </div>
                )}
                {page.company && (
                  <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-3 md:p-5">
                    <span className="text-[10px] md:text-xs text-gray-500 uppercase tracking-widest block mb-1">Company</span>
                    <p className="text-white font-medium text-sm md:text-base">{page.company}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Right – Letter */}
            <div className="pt-8 md:pt-16">
              <h1 className="text-2xl md:text-4xl lg:text-5xl xl:text-6xl font-black tracking-tighter mb-6 md:mb-10 leading-tight">
                {page.title1}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-[#FF9B44]">{page.title2}</span>
              </h1>

              <div className="space-y-4 md:space-y-6 text-base md:text-lg leading-relaxed">
                {String(page.text).split('\n\n').map((paragraph: string, i: number) => (
                  <p key={i} className={i === 0 ? 'text-gray-200 font-medium' : 'text-gray-400'}>
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="mt-8 md:mt-12 pt-6 md:pt-8 border-t border-white/10">
                <div className="flex items-center gap-3 md:gap-4">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center">
                    <span className="text-primary font-bold text-sm md:text-base">{initials}</span>
                  </div>
                  <div>
                    <p className="text-white font-bold text-sm md:text-base">{page.profileName}</p>
                    <p className="text-gray-400 text-xs md:text-sm">{page.profileTitle}</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-3 md:gap-4 mt-8 md:mt-12 flex-wrap">
                {page.button1 && (
                  <Link href={page.button1Link || '/about'} className="bg-primary hover:bg-primary-dark text-white px-6 md:px-8 py-3 md:py-4 rounded-full font-bold tracking-wider text-xs md:text-sm transition-all shadow-lg shadow-primary/25">
                    {page.button1}
                  </Link>
                )}
                {page.button2 && (
                  <Link href={page.button2Link || '/assets'} className="bg-white/10 hover:bg-white/20 border border-white/10 text-white px-6 md:px-8 py-3 md:py-4 rounded-full font-bold tracking-wider text-xs md:text-sm transition-all">
                    {page.button2}
                  </Link>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>

    </main>
  );
}
