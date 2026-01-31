export default function Footer() {
  return (
    <footer className="py-10 border-t border-slate-200 dark:border-slate-800 text-center">
      <div className="flex justify-center gap-6 mb-4">
        <a href="https://github.com/yourusername" target="_blank" className="text-slate-500 hover:text-blue-600">GitHub</a>
        <a href="https://linkedin.com/in/yourusername" target="_blank" className="text-slate-500 hover:text-blue-600">LinkedIn</a>
        <a href="https://twitter.com/yourusername" target="_blank" className="text-slate-500 hover:text-blue-600">Twitter</a>
      </div>
      <p className="text-sm text-slate-500">
        © {new Date().getFullYear()} Your Name. Built with Next.js & Tailwind.
      </p>
    </footer>
  );
}