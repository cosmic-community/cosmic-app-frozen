import { 
  getSkills, 
  getProjects, 
  getExperience, 
  getTestimonials,
  getPosts 
} from '@/lib/cosmic';
import ReactMarkdown from 'react-markdown';
import SkillCard from '@/components/SkillCard';
import ProjectCard from '@/components/ProjectCard';
import Link from 'next/link';
import { ArrowRight, Quote, Briefcase, Calendar } from 'lucide-react';

// Force dynamic rendering to ensure fresh content
export const dynamic = 'force-dynamic';

export default async function Home() {
  const [skills, projects, experience, testimonials, posts] = await Promise.all([
    getSkills(),
    getProjects(),
    getExperience(),
    getTestimonials(),
    getPosts(),
  ]);

  // Find the featured interview post
  const interviewPost = posts.find(p => p.title.includes("Marlie")) || posts[0];

  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Animated Background Layers */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1483921020237-2ff51e8e4b22?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-30 mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0c4a6e]/80 via-[#0369a1]/70 to-[#0c4a6e] z-0"></div>
        
        <div className="relative z-10 max-w-4xl mx-auto text-center px-4">
          <div className="inline-block px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-ice-200 mb-6 animate-fade-in-up">
            ✈️ Welcome aboard Arendelle Air
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-ice-200 to-ice-400 mb-6 drop-shadow-[0_0_15px_rgba(14,165,233,0.5)]">
            Coding at 30,000 Feet
          </h1>
          <p className="text-xl md:text-2xl text-ice-100 max-w-2xl mx-auto mb-10 leading-relaxed shadow-black/50 drop-shadow-md">
            Fasten your seatbelts. We're embarking on a journey through code, creativity, and a touch of winter magic.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="#projects"
              className="px-8 py-4 bg-white text-[#0c4a6e] font-bold rounded-full hover:bg-ice-100 transition-all hover:scale-105 shadow-lg shadow-ice-500/20"
            >
              View Projects
            </Link>
            <Link 
              href="#interview"
              className="px-8 py-4 bg-transparent border-2 border-white/30 text-white font-bold rounded-full hover:bg-white/10 transition-all hover:border-white"
            >
              Read the Interview
            </Link>
          </div>
        </div>
      </section>

      {/* The Interview (About) Section */}
      {interviewPost && (
        <section id="interview" className="py-24 relative">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-ice-500/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
              
              <div className="relative z-10">
                <h2 className="text-3xl font-bold text-white mb-8 border-b border-white/10 pb-4">
                  {interviewPost.title}
                </h2>
                <div className="prose prose-invert prose-lg max-w-none text-ice-100">
                  <ReactMarkdown>{interviewPost.metadata.content}</ReactMarkdown>
                </div>
                <div className="mt-8 flex justify-end">
                  <Link href="/blog" className="text-ice-300 hover:text-white flex items-center gap-2 transition-colors">
                    Read more entries in the flight log <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Skills Section */}
      <section id="skills" className="py-24 bg-[#082f49]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Cargo Hold Inventory</h2>
            <p className="text-ice-200">The technical tools loaded for this mission.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((skill) => (
              <SkillCard key={skill.id} skill={skill} />
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Flight Path</h2>
            <p className="text-ice-200">Previous destinations and missions accomplished.</p>
          </div>

          <div className="space-y-12">
            {experience.map((job, index) => (
              <div key={job.id} className="relative pl-8 md:pl-0">
                {/* Timeline Line */}
                <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-white/20 transform -translate-x-1/2"></div>
                
                <div className={`md:flex items-center justify-between gap-12 ${index % 2 === 0 ? 'flex-row-reverse' : ''}`}>
                  {/* Date Badge */}
                  <div className="md:w-5/12 mb-4 md:mb-0 flex md:justify-center">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-ice-900/50 border border-ice-700/50 text-ice-200 text-sm">
                      <Calendar className="w-4 h-4" />
                      {job.metadata.date_range}
                    </div>
                  </div>
                  
                  {/* Center Dot */}
                  <div className="absolute left-0 md:left-1/2 w-4 h-4 rounded-full bg-ice-400 border-4 border-[#0c4a6e] transform -translate-x-[5px] md:-translate-x-1/2 mt-1.5 md:mt-0"></div>
                  
                  {/* Content Card */}
                  <div className="md:w-5/12">
                    <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-colors">
                      <h3 className="text-xl font-bold text-white mb-1">{job.metadata.role}</h3>
                      <div className="flex items-center gap-2 text-ice-300 mb-4 font-medium">
                        <Briefcase className="w-4 h-4" />
                        {job.metadata.company}
                      </div>
                      <div className="prose prose-invert prose-sm text-ice-200">
                        <ReactMarkdown>{job.metadata.responsibilities || ''}</ReactMarkdown>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 bg-[#075985]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Special Missions</h2>
            <p className="text-ice-200">Classified projects declassified for your viewing.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Passenger Reviews</h2>
            <p className="text-ice-200">What others say about flying with me.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((t) => (
              <div key={t.id} className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md border border-white/10 p-8 rounded-2xl relative">
                <Quote className="absolute top-6 right-6 w-8 h-8 text-ice-500/20" />
                <p className="text-ice-100 italic mb-6 leading-relaxed">"{t.metadata.quote}"</p>
                
                <div className="flex items-center gap-4">
                  {t.metadata.photo && (
                    <img 
                      src={`${t.metadata.photo.imgix_url}?w=100&h=100&fit=crop&auto=format`} 
                      alt={t.title}
                      className="w-12 h-12 rounded-full border-2 border-ice-400"
                    />
                  )}
                  <div>
                    <h4 className="font-bold text-white">{t.title}</h4>
                    <p className="text-sm text-ice-300">{t.metadata.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}