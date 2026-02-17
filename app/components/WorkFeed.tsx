interface BentoCardProps {
  title?: string;
  sub?: string;
  desc?: string;
  stack?: string[];
  span?: number;
  type?: 'project' | 'stat' | 'link';
  badgeLabel?: string;
  badgeTone?: 'orange' | 'teal' | 'yellow' | 'pink' | 'lime';
  imageSrc?: string;
}

const badgeToneClass: Record<NonNullable<BentoCardProps['badgeTone']>, string> = {
  orange: 'bg-orange-400',
  teal: 'bg-teal-300',
  yellow: 'bg-yellow-300',
  pink: 'bg-pink-400',
  lime: 'bg-lime-300',
};

const BentoCard = ({ title, sub, desc, stack, span = 1, type = 'project', badgeLabel, badgeTone = 'orange', imageSrc }: BentoCardProps) => {
  const spanClass = span === 2 ? 'md:col-span-2' : 'md:col-span-1';
  const imageSizeClass = span === 2 ? 'w-32 sm:w-40 h-24 sm:h-28 flex-shrink-0' : 'w-20 h-20 sm:w-24 sm:h-24 flex-shrink-0';
  
  return (
    <a href="#" className={`
      group relative ui-card ui-card-pad-lg ui-card-hover flex flex-col justify-between
      min-h-[240px] text-neutral-900 hover:z-10
      ${spanClass} ${type === 'link' ? 'items-center justify-center text-center bg-gray-50' : ''}
    `}>
      {type === 'project' && (
        <>
          <div className="flex justify-between items-start w-full gap-4">
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-3 mb-3">
                {badgeLabel && (
                  <div className={['ui-icon-tile', badgeToneClass[badgeTone]].join(' ')}>
                    <span className="font-bold text-[0.65rem]">{badgeLabel}</span>
                  </div>
                )}
                {sub && <div className="font-mono text-[0.75rem] uppercase tracking-wide text-neutral-500">{sub}</div>}
              </div>
              <span className="text-[1.4rem] font-bold leading-[1.1] block">{title}</span>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              <div className={`${imageSizeClass} border-2 border-neutral-200 bg-neutral-100 flex items-center justify-center overflow-hidden rounded-sm`}>
                {imageSrc ? (
                  <img src={imageSrc} alt="" className="w-full h-full object-cover" />
                ) : (
                  <span className="font-mono text-[0.6rem] uppercase text-neutral-400">Img</span>
                )}
              </div>
              <span className="font-serif italic text-lg">↗</span>
            </div>
          </div>
          
          <div>
            <div className="font-serif text-[0.95rem] mt-4 text-neutral-700 max-w-[90%]">
              {desc}
            </div>
            
            {stack && (
              <div className="flex gap-2 flex-wrap mt-6">
                {stack.map((tech) => (
                  <span key={tech} className="font-mono text-[0.7rem] border border-neutral-200 px-2 py-1 uppercase text-neutral-600">
                    {tech}
                  </span>
                ))}
              </div>
            )}
          </div>
        </>
      )}

      {type === 'stat' && (
        <>
          <span className="font-mono text-[0.75rem] uppercase tracking-wide text-neutral-500">System Health</span>
          <div className="text-[3rem] font-extrabold mt-auto">99.9%</div>
          <div className="font-serif text-sm">Uptime Avg.</div>
        </>
      )}

      {type === 'link' && (
        <>
           <span className="font-serif italic text-[3rem] mb-2">→</span>
           <div className="font-bold">View all on GitHub</div>
        </>
      )}
    </a>
  );
};

export default function WorkFeed() {
  const logs = [
    { title: 'The fallacy of premature optimization', date: 'DEC 12' },
    { title: 'Designing strict grid systems in CSS', date: 'NOV 08' },
    { title: 'Migrating from REST to gRPC', date: 'OCT 21' },
    { title: 'Why I stick to vanilla JavaScript', date: 'SEP 15' },
  ];

  return (
    <main className="col-span-1 pt-12 pb-24 px-6 bg-gray-50">
      
      {/* SECTION HEADER */}
      <div className="flex justify-between items-baseline mb-6 border-b-2 border-black pb-2">
        <span className="font-mono text-xs font-bold uppercase">01 / Selected Works</span>
          <span className="font-mono text-xs text-neutral-500 uppercase">[ System View ]</span>
      </div>

      {/* BENTO GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-24">
        <BentoCard 
          span={2} 
          title="Vanguard CMS" 
          sub="v2.0 / Enterprise" 
          desc="A headless content management system designed for high-throughput newsrooms. Optimized for sub-100ms API response times." 
          stack={['TypeScript', 'Node.js', 'PostgreSQL', 'Redis']} 
          badgeLabel="01"
          badgeTone="orange"
        />
        <BentoCard 
          title="Orbit" 
          desc="Real-time financial data visualization dashboard for algorithmic trading." 
          stack={['D3.js', 'React', 'Go']} 
          badgeLabel="02"
          badgeTone="teal"
        />
        <BentoCard 
          title="Mono UI" 
          desc="Open-source brutalist component library. Strict, accessible, no-frills." 
          stack={['Vue 3', 'Vite', 'NPM']} 
          badgeLabel="03"
          badgeTone="yellow"
        />
        <BentoCard type="stat" />
        <BentoCard type="link" />
      </div>

      {/* LOGS HEADER */}
      <div className="flex justify-between items-baseline mb-6 border-b-2 border-black pb-2">
        <span className="font-mono text-xs font-bold uppercase">02 / Engineering Logs</span>
        <span className="font-mono text-xs text-neutral-500 uppercase">[ List View ]</span>
      </div>

      {/* LOGS LIST */}
      <div className="flex flex-col">
        {logs.map((log, i) => (
          <a href="#" key={i} className="grid grid-cols-[1fr_auto] py-3 border-b border-neutral-200 text-[0.95rem] items-center hover:pl-2 hover:font-bold transition-all text-neutral-900">
            <span>{log.title}</span>
            <span className="font-mono text-xs text-neutral-500">{log.date}</span>
          </a>
        ))}
      </div>
    </main>
  );
}
