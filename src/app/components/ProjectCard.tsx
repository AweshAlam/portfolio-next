interface ProjectProps {
  title: string;
  description: string;
  tags: string[];
  link: string;
}

export default function ProjectCard({ title, description, tags, link }: ProjectProps) {
  return (
    <div className="group border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden hover:shadow-lg transition-all bg-white dark:bg-slate-900 p-6">
      <h3 className="text-xl font-bold mb-2 dark:text-white">{title}</h3>
      <p className="text-slate-600 dark:text-slate-400 mb-4 text-sm leading-relaxed">{description}</p>
      <div className="flex flex-wrap gap-2 mb-6">
        {tags.map((tag) => (
          <span key={tag} className="text-[10px] uppercase tracking-wider bg-blue-100 text-blue-600 px-2 py-1 rounded dark:bg-blue-900/30 dark:text-blue-400 font-bold">
            {tag}
          </span>
        ))}
      </div>
      <a href={link} target="_blank" className="text-blue-600 text-sm font-semibold hover:underline">
        View Code &rarr;
      </a>
    </div>
  );
}