interface ExperienceItem {
  title: string;
  company: string;
  period: string;
  description: string;
  technologies: string[];
}

export default function Experience() {
  const experiences: ExperienceItem[] = [
    {
      title: 'Senior Full-Stack Engineer',
      company: 'Tech Corp',
      period: '2022 - Present',
      description: 'Leading development of high-throughput CMS systems. Optimized API response times to sub-100ms for enterprise clients.',
      technologies: ['TypeScript', 'Node.js', 'PostgreSQL', 'Redis', 'AWS'],
    },
    {
      title: 'Full-Stack Developer',
      company: 'StartupXYZ',
      period: '2020 - 2022',
      description: 'Built real-time financial data visualization dashboards. Architected scalable backend systems handling millions of data points daily.',
      technologies: ['React', 'D3.js', 'Go', 'MongoDB', 'Kubernetes'],
    },
    {
      title: 'Frontend Engineer',
      company: 'Design Agency',
      period: '2018 - 2020',
      description: 'Developed component libraries and design systems. Created accessible, performant UIs for various client projects.',
      technologies: ['Vue.js', 'Sass', 'Webpack', 'Jest'],
    },
  ];

  return (
    <main className="col-span-1 pt-12 pb-24 px-6 bg-gray-50">
      {/* SECTION HEADER */}
      <div className="flex justify-between items-baseline mb-6 border-b-2 border-black pb-2">
        <span className="font-mono text-xs font-bold uppercase">Experience</span>
        <span className="font-mono text-xs text-neutral-500 uppercase">[ Timeline View ]</span>
      </div>

      {/* EXPERIENCE TIMELINE */}
      <div className="max-w-3xl space-y-12">
        {experiences.map((exp, index) => (
          <div key={index} className="border-l-2 border-black pl-6 relative">
            <div className="absolute -left-[5px] top-0 w-2 h-2 bg-black rounded-full"></div>
            
            <div className="mb-2">
              <h3 className="text-xl font-bold uppercase">{exp.title}</h3>
              <div className="flex items-center gap-4 mt-1">
                <span className="font-mono text-sm text-neutral-600">{exp.company}</span>
                <span className="font-mono text-xs text-neutral-400">{exp.period}</span>
              </div>
            </div>

            <p className="font-serif text-base leading-relaxed text-neutral-700 mb-4">
              {exp.description}
            </p>

            <div className="flex flex-wrap gap-2">
              {exp.technologies.map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-xs border border-neutral-200 px-2 py-1 uppercase text-neutral-600"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
