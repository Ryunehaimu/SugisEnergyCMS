import { getCmsData } from '@/lib/cms';
import RichText from '@/components/RichText';
import Link from 'next/link';
import React from 'react';

export default async function Home() {
  const cms = await getCmsData();

  if (!cms) {
    return <div className="p-8 text-center text-white">Failed to load CMS data.</div>;
  }

  const iconMap: Record<string, React.ReactElement> = {
    building: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6"><path d="M3 21h18M9 3h6v18H9V3zM3 9h6v12H3V9zM15 9h6v12h-6V9z" strokeLinecap="round" strokeLinejoin="round"/></svg>
    ),
    lightning: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" strokeLinecap="round" strokeLinejoin="round"/></svg>
    ),
    chart: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6"><path d="M18 20V10M12 20V4M6 20v-6" strokeLinecap="round" strokeLinejoin="round"/></svg>
    ),
    triangle: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6"><path d="M12 2l10 18H2L12 2z" strokeLinecap="round" strokeLinejoin="round"/></svg>
    ),
  };

  return (
    <main className="min-h-screen bg-[#0B1117]">

      {/* ─── Hero ─── */}
      {cms.hero?.visible !== false && (
        <section className="relative min-h-0 md:min-h-screen flex items-center md:items-end pb-14 pt-28 md:pt-0 md:pb-32 justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            {/* Zoomed on mobile so the subject fills the portrait frame; subtle on desktop. */}
            <video autoPlay loop muted playsInline className="w-full h-full object-cover object-top md:object-center opacity-50 scale-[2.4] sm:scale-[1.7] md:scale-105 origin-top md:origin-center" src={cms.hero.video} />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B1117] via-[#0B1117]/40 to-transparent" />
          </div>
          <div className="relative z-10 max-w-[90%] xl:max-w-[88%] mx-auto px-5 md:px-6 w-full">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 border border-[#FF6B00]/40 bg-black/20 backdrop-blur-md px-3.5 py-1.5 md:px-4 md:py-2 rounded-full mb-5 md:mb-8">
                <div className="w-2 h-2 rounded-full bg-[#FF6B00]" />
                <span className="text-[#FF6B00] text-[10px] md:text-xs font-bold tracking-widest uppercase">SUGIH ENERGY</span>
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-8xl font-black mb-4 md:mb-6 tracking-tighter leading-[0.95] md:leading-[0.9]">
                <span className="block text-white">{cms.hero.title1}</span>
                <span className="block text-white">{cms.hero.title2}</span>
              </h1>
              <RichText html={cms.hero.subtitle} className="text-sm sm:text-base md:text-lg text-gray-300 mb-7 md:mb-10 max-w-xl leading-relaxed" />
              <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-4">
                {cms.hero.button1 && (
                  <Link href={cms.hero.button1Link || '/about'} className="bg-[#FF6B00] hover:bg-[#e66000] text-white px-7 py-3 rounded-full font-bold tracking-wider text-sm transition-all shadow-lg shadow-[#FF6B00]/25 text-center">
                    {cms.hero.button1}
                  </Link>
                )}
                {cms.hero.button2 && (
                  <Link href={cms.hero.button2Link || '/foreword'} className="bg-white/10 hover:bg-white/20 text-white backdrop-blur-md border border-white/10 px-7 py-3 rounded-full font-bold tracking-wider text-sm transition-all text-center">
                    {cms.hero.button2}
                  </Link>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ─── Mission Quote ─── */}
      {cms.mission?.visible !== false && cms.mission?.text && (
        <section className="py-32 bg-[#0B1117] text-white border-t border-white/5">
          <div className="max-w-[90%] xl:max-w-[88%] mx-auto px-6 text-center">
            <div className="inline-flex items-center gap-2 border border-[#FF6B00]/30 bg-[#FF6B00]/5 px-4 py-2 rounded-full mb-10">
              <span className="text-[#FF6B00] text-[10px] font-bold tracking-[0.2em] uppercase">OUR CORPORATE MISSION</span>
            </div>
            <RichText
              html={cms.mission.text}
              className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.2] mb-12 max-w-5xl mx-auto tracking-tight"
            />
            <div className="flex justify-center flex-wrap gap-4">
              {cms.mission.button1 && (
                <Link href={cms.mission.button1Link || '/about'} className="bg-[#FF6B00] hover:bg-[#e66000] text-white px-8 py-3.5 rounded-full font-bold tracking-wider text-xs transition-all">
                  {cms.mission.button1}
                </Link>
              )}
              {cms.mission.button2 && (
                <Link href={cms.mission.button2Link || '/foreword'} className="bg-transparent border border-white/20 hover:bg-white/10 text-white px-8 py-3.5 rounded-full font-bold tracking-wider text-xs transition-all">
                  {cms.mission.button2}
                </Link>
              )}
            </div>
          </div>
        </section>
      )}

      {/* ─── About ─── */}
      {cms.about?.visible !== false && (
        <section id="about" className="py-24 bg-[#FAF9F6] text-gray-900">
          <div className="max-w-[90%] xl:max-w-[88%] mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
              <div>
                <span className="text-[#FF6B00] font-bold text-[10px] tracking-widest uppercase mb-4 block">ABOUT US</span>
                <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
                  {cms.about.title1}<br />
                  {cms.about.title2}
                </h2>
                <RichText html={cms.about.description} className="text-gray-600 leading-relaxed mb-8" />
                {cms.about.button && (
                  <Link href={cms.about.buttonLink || '/about'} className="inline-flex items-center gap-2 bg-gray-900 hover:bg-gray-700 text-white px-6 py-3 rounded-md font-bold tracking-wider text-xs transition-all mb-12">
                    {cms.about.button}
                  </Link>
                )}

                <div className="grid grid-cols-2 gap-6">
                  {(cms.about.cards || []).map((card: any) => (
                    <div key={card.id} className="bg-white border border-gray-100 rounded-xl p-6 shadow-sm">
                      <div className="w-10 h-10 bg-[#FF6B00]/10 rounded-lg flex items-center justify-center mb-4 text-[#FF6B00]">
                        {iconMap[card.icon] ?? null}
                      </div>
                      <h4 className="font-bold text-sm mb-2 text-gray-900">{card.title}</h4>
                      <RichText html={card.description} className="text-gray-500 text-[11px] leading-relaxed" />
                    </div>
                  ))}
                </div>
              </div>

              {/* right: mock UI card */}
              <div className="flex items-center justify-center lg:justify-end">
                <div className="w-full max-w-lg bg-[#0B1117] rounded-3xl overflow-hidden shadow-2xl text-white relative">
                  <div className="absolute top-0 right-10 w-2 h-6 bg-[#FFD700]"></div>
                  <div className="p-6 md:p-10 pt-8 md:pt-12">
                    <div className="flex items-center justify-between mb-12 md:mb-16 text-[9px] md:text-[10px] font-bold tracking-widest text-gray-500">
                      <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#FFB800]"></div>
                        <span className="text-[8px] md:text-[10px]">SERIES: RIG-ID // SUMATRA</span>
                      </div>
                      <div className="border border-gray-600 px-2 py-1 rounded-sm text-[7px] md:text-[8px]">
                        ISO-14001 COMPLIANT
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-center gap-4 md:gap-6 mb-16 md:mb-24">
                      <div className="w-12 h-12 md:w-16 md:h-16 rounded-2xl bg-transparent border-2 border-[#FF6B00] flex items-center justify-center relative shrink-0">
                         <svg viewBox="0 0 24 24" fill="none" stroke="#FF6B00" strokeWidth="2" className="w-6 h-6 md:w-8 md:h-8"><path d="M12 2l10 18H2L12 2z" strokeLinecap="round" strokeLinejoin="round"/></svg>
                      </div>
                      <div>
                        <h3 className="text-2xl md:text-3xl font-bold tracking-tight mb-1">SUGIH ENERGY</h3>
                        <p className="text-gray-500 text-[7px] md:text-[9px] tracking-[0.2em] md:tracking-[0.25em]">EXPLORATION & PRODUCTION DIVISION</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2 md:gap-4 border-t border-white/10 pt-6 md:pt-8 pb-4">
                      <div>
                        <p className="text-gray-600 text-[6px] md:text-[7px] tracking-[0.15em] md:tracking-[0.2em] mb-1 md:mb-2 uppercase">Region</p>
                        <p className="font-bold text-[8px] md:text-[10px] uppercase">CENTRAL SUMATRA</p>
                      </div>
                      <div>
                        <p className="text-gray-600 text-[6px] md:text-[7px] tracking-[0.15em] md:tracking-[0.2em] mb-1 md:mb-2 uppercase">Sector</p>
                        <p className="font-bold text-[8px] md:text-[10px] uppercase">UPSTREAM E&P</p>
                      </div>
                      <div>
                        <p className="text-gray-600 text-[6px] md:text-[7px] tracking-[0.15em] md:tracking-[0.2em] mb-1 md:mb-2 uppercase">Equity Ticker</p>
                        <p className="font-bold text-[8px] md:text-[10px] uppercase text-[#FF6B00]">IDX : SUGI</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ─── Exploration ─── */}
      {cms.exploration?.visible !== false && (
        <section id="exploration" className="py-16 md:py-24 bg-white text-gray-900 border-t border-gray-100">
          <div className="max-w-[90%] xl:max-w-[88%] mx-auto px-4 md:px-6">
            <div className="grid lg:grid-cols-2 gap-8 md:gap-16 items-start">
              <div className="order-2 lg:order-1 relative rounded-3xl overflow-hidden shadow-2xl self-stretch min-h-[400px] md:min-h-[600px] bg-gray-100">
                <div className="absolute inset-0">
                  {cms.exploration.image ? (
                    <img src={cms.exploration.image} alt="Asset portfolio" className="absolute inset-0 w-full h-full object-cover object-center scale-105" />
                  ) : (
                   <div className="absolute inset-0 bg-gray-200 flex items-center justify-center">
                     <svg viewBox="0 0 400 300" className="w-full h-full opacity-10">
                       <rect width="400" height="300" fill="#e5e7eb"/>
                       <circle cx="200" cy="150" r="60" fill="#9ca3af"/>
                       <rect x="170" y="90" width="8" height="120" fill="#6b7280"/>
                       <rect x="160" y="86" width="28" height="8" fill="#6b7280"/>
                     </svg>
                   </div>
                  )}
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4 md:p-8 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
                  {cms.exploration.overlayBadge && (
                    <span className="bg-[#FF6B00] text-white text-[8px] md:text-[9px] font-bold tracking-widest px-2 md:px-3 py-1 md:py-1.5 rounded-sm inline-block mb-2 md:mb-4 uppercase">{cms.exploration.overlayBadge}</span>
                  )}
                  <h3 className="text-white font-bold text-lg md:text-2xl mb-1 md:mb-2 tracking-tight">{cms.exploration.overlayTitle || 'Sumatra Drilling Concessions'}</h3>
                  <RichText html={cms.exploration.overlayText || 'Continuous technical logging, reservoir mapping, and seismic evaluation across key target horizons.'} className="text-gray-200 text-xs md:text-sm max-w-sm leading-relaxed" />
                </div>
              </div>

              <div className="order-1 lg:order-2">
                <span className="text-[#FF6B00] font-bold text-[9px] md:text-[10px] tracking-widest uppercase mb-4 block">EXPLORATION & PRODUCTION</span>
                <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6 tracking-tight">
                  {cms.exploration.title}
                </h2>
                <RichText html={cms.exploration.description} className="text-gray-600 text-sm md:text-base leading-relaxed mb-6 md:mb-8" />
                {cms.exploration.button && (
                  <Link href={cms.exploration.buttonLink || '/assets'} className="inline-flex items-center gap-2 bg-[#FF6B00] hover:bg-[#e66000] text-white px-6 md:px-8 py-3 md:py-3.5 rounded-full font-bold tracking-wider text-xs transition-all mb-6 md:mb-10">
                    {cms.exploration.button}
                  </Link>
                )}

                <div className="space-y-4 md:space-y-6">
                  {(cms.exploration.blocks || []).map((block: any) => (
                    <div key={block.id} className="bg-white border border-gray-100 rounded-xl p-4 md:p-6 hover:shadow-lg transition-shadow hover:border-[#FF6B00]/30">
                      <div className="flex items-start gap-3 md:gap-5">
                        <span className="text-[#FF6B00] font-black text-2xl md:text-3xl shrink-0 leading-none">{block.number}</span>
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-col sm:flex-row justify-between items-start mb-2 md:mb-3 gap-2">
                            <h4 className="font-bold text-gray-900 text-base md:text-lg">{block.name}</h4>
                            <span className="bg-[#E8F5E9] text-[#2E7D32] text-[7px] md:text-[8px] font-bold tracking-widest px-2 md:px-2.5 py-1 rounded-sm uppercase whitespace-nowrap">{block.status}</span>
                          </div>
                          <RichText html={block.description} className="text-gray-500 text-xs md:text-[13px] leading-relaxed mb-3 md:mb-4" />
                          <div className="flex flex-wrap items-center gap-1 md:gap-2 text-[7px] md:text-[8px] font-bold text-gray-400 tracking-widest uppercase">
                            <span>{block.details?.split('|')[0]?.trim()}</span>
                            {block.details?.split('|').length > 1 && (
                              <>
                                <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                                <span>{block.details.split('|')[1].trim()}</span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ─── Strategy / Vision & History ─── */}
      {cms.strategy?.visible !== false && (
        <section id="strategy" className="py-16 md:py-24 bg-[#0B1117] text-white relative border-t border-white/5">
          <div className="max-w-[90%] xl:max-w-[88%] mx-auto px-4 md:px-6">
            <div className="grid lg:grid-cols-5 gap-8 md:gap-10 lg:gap-16">
              <div className="lg:col-span-2">
                <span className="text-[#FF6B00] font-bold text-[9px] md:text-[10px] tracking-widest uppercase mb-4 block">LONG-TERM STRATEGY</span>
                <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6 tracking-tight">{cms.strategy.title}</h2>
                <RichText html={cms.strategy.description} className="text-gray-400 text-sm md:text-base leading-relaxed mb-6 md:mb-8" />
                <ul className="space-y-3 md:space-y-4 mb-6 md:mb-10">
                  {(cms.strategy.list || []).map((item: string, i: number) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="w-4 h-4 md:w-5 md:h-5 rounded-full bg-[#FF6B00]/20 flex items-center justify-center shrink-0 mt-0.5">
                         <svg viewBox="0 0 24 24" fill="none" stroke="#FF6B00" strokeWidth="3" className="w-2.5 h-2.5 md:w-3 md:h-3"><path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                      </div>
                      <span className="text-gray-400 text-xs md:text-sm leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
                {cms.strategy.button && (
                  <Link href={cms.strategy.buttonLink || '/about'} className="inline-flex items-center gap-2 bg-[#FF6B00] hover:bg-[#e66000] text-white px-6 md:px-8 py-3 md:py-3.5 rounded-full font-bold tracking-wider text-xs transition-all">
                    {cms.strategy.button}
                  </Link>
                )}
              </div>

              <div className="lg:col-span-3 min-w-0">
                <div className="flex gap-4 md:gap-6 h-full overflow-x-auto pb-4 md:pb-6 snap-x snap-mandatory custom-scrollbar">
                  {(cms.strategy.milestones || []).map((m: any, i: number) => (
                    <div key={m.id} className="w-[85vw] sm:w-[calc(50%-12px)] md:w-[calc(50%-12px)] flex-none snap-start bg-[#111822] rounded-2xl p-4 md:p-8 flex flex-col justify-between border border-white/5 shadow-2xl h-full min-h-[250px] md:min-h-[300px]">
                      <div>
                        <p className="text-[#FF6B00] font-black text-3xl md:text-5xl mb-2 md:mb-4">{m.year}</p>
                        <RichText html={m.subtitle} className="text-gray-400 text-[9px] md:text-[10px] font-bold tracking-widest mb-2 md:mb-4 uppercase" />
                        <h4 className="text-white font-bold text-lg md:text-xl mb-2 md:mb-4 tracking-tight">{m.title}</h4>
                        <RichText html={m.description} className="text-gray-400 text-xs md:text-[13px] leading-relaxed mb-4 md:mb-8" />
                      </div>
                      <div className="text-gray-600 text-[8px] md:text-[9px] font-bold tracking-widest uppercase mt-auto">
                        MILESTONE 0{i + 1} // {m.subtitle}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ─── Board ─── */}
      {cms.board?.visible !== false && (
        <section id="board" className="py-16 md:py-24 bg-white text-gray-900 border-t border-gray-100">
          <div className="max-w-[90%] xl:max-w-[88%] mx-auto px-4 md:px-6">
            <div className="max-w-2xl mb-8 md:mb-16">
              <span className="text-[#FF6B00] font-bold text-[9px] md:text-[10px] tracking-widest uppercase mb-4 block">BOARD OF DIRECTORS & COMMISSIONERS</span>
              <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6 tracking-tight">{cms.board.title}</h2>
              <RichText html={cms.board.description} className="text-gray-600 text-sm md:text-base leading-relaxed" />
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {(cms.board.members || []).map((member: any) => (
                <div key={member.name} className="bg-[#F8F9FA] border border-gray-100 rounded-2xl p-4 md:p-5 shadow-sm hover:shadow-md transition-all group">
                  <div className="w-full aspect-square rounded-xl bg-[#E9ECEF] mb-4 md:mb-5 overflow-hidden">
                     {member.image && <img src={member.image} alt={member.name} className="w-full h-full object-cover" />}
                  </div>
                  <h4 className="font-bold text-gray-900 mb-1 text-sm md:text-[15px]">{member.name}</h4>
                  <p className="text-[#FF6B00] font-bold text-[9px] md:text-[10px] uppercase mb-2 md:mb-3 tracking-wider">{member.title}</p>
                  <RichText html={member.description} className="text-gray-500 text-[11px] md:text-[12px] leading-relaxed line-clamp-3" />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ─── Foreword ─── */}
      {cms.foreword?.visible !== false && (
        <section id="foreword" className="py-14 md:py-24 bg-[#FAF9F6] border-t border-gray-100 text-gray-900">
          <div className="max-w-[90%] xl:max-w-[88%] mx-auto px-5 md:px-6">
            <div className="bg-white rounded-[2rem] p-6 sm:p-8 lg:p-16 shadow-lg shadow-gray-200/50 border border-gray-100 flex flex-col lg:flex-row gap-8 md:gap-12 lg:gap-20">
              
              <div className="shrink-0 flex justify-center lg:justify-start">
                <div className="w-full max-w-[220px] sm:max-w-[280px] aspect-[4/5] rounded-2xl bg-[#111822] relative overflow-hidden flex items-end">
                   {cms.foreword.profileImage && (
                     <img src={cms.foreword.profileImage} alt={cms.foreword.profileName} className="absolute inset-0 w-full h-full object-cover opacity-80" />
                   )}
                   <div className="relative z-10 w-full bg-[#111822] p-5">
                      <p className="text-white font-bold text-sm mb-1">{cms.foreword.profileName}</p>
                      <p className="text-[#FF6B00] font-bold text-[9px] uppercase tracking-wider">{cms.foreword.profileTitle}</p>
                   </div>
                </div>
              </div>

              <div className="flex-1 flex flex-col justify-between py-4">
                <div>
                  <div className="text-[#FF6B00] mb-5 md:mb-8">
                     <svg width="40" height="30" viewBox="0 0 40 30" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                        <path d="M11.6667 30C5.22335 30 0 24.7766 0 18.3333C0 12.3937 4.43799 7.4912 10.1873 6.78659L11.6667 0L17.5 1.66667L15.3409 11.5178C16.7323 13.0645 17.5 15.1124 17.5 18.3333C17.5 24.7766 12.2766 30 5.83333 30H11.6667ZM34.1667 30C27.7234 30 22.5 24.7766 22.5 18.3333C22.5 12.3937 26.938 7.4912 32.6873 6.78659L34.1667 0L40 1.66667L37.8409 11.5178C39.2323 13.0645 40 15.1124 40 18.3333C40 24.7766 34.7766 30 28.3333 30H34.1667Z"/>
                     </svg>
                  </div>
                  <RichText html={cms.foreword.text} className="text-xl sm:text-2xl md:text-4xl font-bold mb-6 md:mb-8 tracking-tight max-w-2xl leading-snug md:leading-tight" />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between border-t border-gray-100 mt-8 pt-6 md:mt-12 md:pt-8 gap-5 md:gap-6">
                   <div>
                      <p className="text-[#FF6B00] text-[10px] font-bold tracking-widest uppercase mb-1.5">{cms.foreword.footerTitle}</p>
                      <p className="font-bold text-gray-900 text-sm">{cms.foreword.footerSubtitle}</p>
                   </div>
                   {cms.foreword.button && (
                     <Link href={cms.foreword.buttonLink || '/foreword'} className="inline-flex items-center justify-center gap-2 bg-[#FF6B00] hover:bg-[#e66000] text-white px-8 py-3.5 rounded-full font-bold tracking-wider text-xs transition-all shrink-0 w-full sm:w-auto">
                       {cms.foreword.button}
                     </Link>
                   )}
                </div>
              </div>
              
            </div>
          </div>
        </section>
      )}

    </main>
  );
}
