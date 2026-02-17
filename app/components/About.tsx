export default function About() {
  return (
    <main className="col-span-1 pt-12 pb-24 px-6 bg-gray-50">
      {/* SECTION HEADER */}
      <div className="flex justify-between items-baseline mb-6 border-b-2 border-black pb-2">
        <span className="font-mono text-xs font-bold uppercase">About</span>
        <span className="font-mono text-xs text-neutral-500 uppercase">[ Profile View ]</span>
      </div>

      {/* ABOUT CONTENT */}
      <div className="max-w-3xl space-y-8">
        <div>
          <h2 className="text-3xl font-extrabold uppercase mb-4">Who I Am</h2>
          <p className="font-serif text-lg leading-relaxed text-neutral-800">
            I&apos;m a full-stack engineer passionate about building scalable systems with editorial precision. 
            I treat code structure and UI hierarchy with equal rigor, creating experiences that are both 
            functional and beautiful.
          </p>
        </div>

        <div className="border-t border-black pt-8">
          <h3 className="text-xl font-bold uppercase mb-4">Philosophy</h3>
          <p className="font-serif text-base leading-relaxed text-neutral-700 mb-4">
            <span className="font-bold font-sans text-black">ABSTRACT.</span> Building software is 
            an art form. Every line of code, every design decision, and every interaction matters. 
            I believe in creating systems that are not just functional, but elegant and maintainable.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-black pt-8">
          <div>
            <h4 className="font-mono text-sm uppercase tracking-wide mb-3">Education</h4>
            <div className="space-y-2 font-serif text-sm text-neutral-700">
              <div>
                <div className="font-bold">Computer Science</div>
                <div className="text-neutral-500">University of Technology</div>
                <div className="text-neutral-400 text-xs">2018 - 2022</div>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-mono text-sm uppercase tracking-wide mb-3">Skills</h4>
            <div className="flex flex-wrap gap-2">
              {['TypeScript', 'React', 'Node.js', 'Python', 'PostgreSQL', 'Redis', 'AWS', 'Docker'].map((skill) => (
                <span
                  key={skill}
                  className="font-mono text-xs border border-neutral-200 px-2 py-1 uppercase text-neutral-600"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
