interface BlogPost {
  title: string;
  date: string;
  excerpt: string;
  category: string;
  readTime: string;
}

export default function Blogs() {
  const blogs: BlogPost[] = [
    {
      title: 'The Fallacy of Premature Optimization',
      date: 'DEC 12, 2024',
      excerpt: 'Exploring when optimization actually matters and when it becomes a distraction from building useful features.',
      category: 'Engineering',
      readTime: '5 min read',
    },
    {
      title: 'Designing Strict Grid Systems in CSS',
      date: 'NOV 08, 2024',
      excerpt: 'A deep dive into creating robust, maintainable grid layouts that work across all screen sizes.',
      category: 'Design',
      readTime: '8 min read',
    },
    {
      title: 'Migrating from REST to gRPC',
      date: 'OCT 21, 2024',
      excerpt: 'Lessons learned from transitioning a large-scale API from REST to gRPC, including performance gains and challenges.',
      category: 'Backend',
      readTime: '12 min read',
    },
    {
      title: 'Why I Stick to Vanilla JavaScript',
      date: 'SEP 15, 2024',
      excerpt: 'The case for understanding fundamentals before reaching for frameworks, and when vanilla JS is the right choice.',
      category: 'Frontend',
      readTime: '6 min read',
    },
  ];

  return (
    <main className="col-span-1 pt-12 pb-24 px-6 bg-gray-50">
      {/* SECTION HEADER */}
      <div className="flex justify-between items-baseline mb-6 border-b-2 border-black pb-2">
        <span className="font-mono text-xs font-bold uppercase">Blogs</span>
        <span className="font-mono text-xs text-neutral-500 uppercase">[ Article View ]</span>
      </div>

      {/* BLOG POSTS */}
      <div className="max-w-3xl space-y-8">
        {blogs.map((blog, index) => (
          <article
            key={index}
            className="ui-card ui-card-pad-lg ui-card-hover cursor-pointer group"
          >
            <div className="flex justify-between items-start mb-3">
              <span className="font-mono text-xs uppercase tracking-wide text-neutral-500">
                {blog.category}
              </span>
              <span className="font-mono text-xs text-neutral-400">
                {blog.readTime}
              </span>
            </div>

            <h2 className="text-2xl font-bold uppercase mb-3 leading-tight">
              {blog.title}
            </h2>

            <p className="font-serif text-base leading-relaxed text-neutral-700 mb-4">
              {blog.excerpt}
            </p>

            <div className="flex justify-between items-center pt-4 border-t border-neutral-200">
              <span className="font-mono text-xs text-neutral-500">
                {blog.date}
              </span>
              <span className="font-serif italic text-lg">→</span>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
