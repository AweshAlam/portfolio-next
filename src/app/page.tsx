import Navbar from '@/app/components/Navbar';
import ProjectCard from '@/app/components/ProjectCard';
import Contact from '@/app/components/Contact'; // Import your new Contact component
import { projects } from '@/app/content/projects';

const skills = ["TypeScript", "Next.js", "Node.js", "Java", "MongoDB", "Tailwind CSS", "Git"];

export default function Home() {
  return (
    <div className="bg-white dark:bg-slate-900 min-h-screen font-sans transition-colors duration-300">
      <Navbar />

      <main className="max-w-6xl mx-auto px-8">
        {/* --- Hero Section --- */}
        <section className="flex flex-col items-center justify-center py-28 text-center animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 dark:text-white mb-6 tracking-tight">
            Hi, I'm <span className="text-blue-600">Awesh Alam</span>
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
            I'm a Full Stack Developer specializing in building high-performance
            web applications with <span className="text-slate-900 dark:text-white font-medium">Next.js, TypeScript, and Node.js.</span>
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a href="#projects" className="bg-blue-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-700 hover:scale-105 transition-all shadow-lg shadow-blue-200 dark:shadow-none">
              View My Work
            </a>
            <a href="/resume.pdf" className="border border-slate-300 dark:border-slate-700 px-8 py-3 rounded-full font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-all dark:text-white">
              Resume
            </a>
          </div>
        </section>

        {/* --- Projects Section --- */}
        <section id="projects" className="py-20 scroll-mt-20">
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-3xl font-bold dark:text-white whitespace-nowrap">Featured Projects</h2>
            <div className="h-[1px] w-full bg-slate-200 dark:bg-slate-800"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <ProjectCard key={project.title} {...project} />
            ))}
          </div>
        </section>

        {/* --- About Section --- */}
        <section id="about" className="py-20 border-t border-slate-100 dark:border-slate-800 scroll-mt-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold dark:text-white">About Me</h2>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                I’m a software developer focused on building scalable, user-centric applications. 
                With a strong foundation in <span className="text-blue-600 font-medium">Java and DSA</span>, 
                I enjoy solving complex architectural problems and staying up-to-date with 
                the latest web technologies.
              </p>
              <div>
                <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-4">Technical Stack</h3>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <span key={skill} className="px-4 py-2 bg-slate-50 dark:bg-slate-800/50 rounded-lg text-sm font-medium dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-blue-500 transition-colors">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="relative group max-w-sm mx-auto md:max-w-none">
               <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
               <div className="relative bg-white dark:bg-slate-800 aspect-square rounded-2xl flex flex-col items-center justify-center border border-slate-200 dark:border-slate-700 overflow-hidden">
                 <div className="text-slate-400 text-center p-8">
                   <p className="text-4xl mb-2">👨‍💻</p>
                   <p className="italic text-sm">Awesh Alam</p>
                 </div>
               </div>
            </div>
          </div>
        </section>

        {/* --- Contact Section (Updated to use your MongoDB Component) --- */}
        <section id="contact" className="py-20 border-t border-slate-100 dark:border-slate-800">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4 dark:text-white">Let's Connect</h2>
            <p className="text-slate-600 dark:text-slate-400 mb-10">
              I'm currently looking for new opportunities. Send a message directly to my database!
            </p>
            
            {/* THIS IS YOUR MONGODB FORM COMPONENT */}
            <Contact /> 
            
          </div>
        </section>
      </main>

      {/* --- Footer --- */}
      <footer className="py-12 border-t border-slate-100 dark:border-slate-800 mt-20">
        <div className="max-w-6xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-left">
            <p className="text-slate-900 dark:text-white font-bold">Awesh Alam</p>
            <p className="text-slate-500 text-sm italic">Full Stack Developer</p>
          </div>
          
          <div className="flex gap-8 text-sm font-medium text-slate-500">
            <a href="https://github.com/AweshAlam" className="hover:text-blue-600 transition">GitHub</a>
            <a href="#" className="hover:text-blue-600 transition">LinkedIn</a>
          </div>

          <p className="text-slate-400 text-xs uppercase tracking-widest">
            © {new Date().getFullYear()} All Rights Reserved
          </p>
        </div>
      </footer>
    </div>
  );
}