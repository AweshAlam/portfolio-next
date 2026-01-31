import Link from 'next/link';
import ThemeToggle from './ThemeToggle';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/70 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/70">
      <div className="max-w-6xl mx-auto px-8 h-16 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold text-blue-600">AA.</Link>
        <div className="flex gap-6 text-sm font-medium text-slate-600 dark:text-slate-300">
          <Link href="#projects" className="hover:text-blue-600 transition">Projects</Link>
          <Link href="#about" className="hover:text-blue-600 transition">About</Link>
          <Link href="#contact" className="hover:text-blue-600 transition text-blue-600 border border-blue-600 px-3 py-1 rounded-md hover:bg-blue-600 hover:text-white transition-all">Contact</Link>
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}