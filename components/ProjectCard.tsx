import Link from 'next/link';
import { Project, Skill } from '@/types';
import { ExternalLink, Github } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

export default function ProjectCard({ project }: { project: Project }) {
  const { title, metadata } = project;
  const { description, image, tech_stack, live_url, repo_url } = metadata;

  // Safe checks for arrays
  const skills = tech_stack || [];

  return (
    <article className="flex flex-col h-full bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden hover:border-ice-400/50 transition-all duration-300 group">
      <div className="relative h-48 w-full overflow-hidden">
        {image && (
          <img 
            src={`${image.imgix_url}?w=800&h=400&fit=crop&auto=format,compress`} 
            alt={title}
            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0c4a6e] to-transparent opacity-60"></div>
      </div>
      
      <div className="flex flex-col flex-grow p-6">
        <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-ice-300 transition-colors">{title}</h3>
        
        <div className="prose prose-invert prose-sm line-clamp-3 mb-6 flex-grow text-ice-100">
          <ReactMarkdown>{description}</ReactMarkdown>
        </div>

        {skills.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {skills.map((skill: Skill) => (
              <span 
                key={skill.id}
                className="px-3 py-1 text-xs font-medium rounded-full bg-ice-900/50 text-ice-200 border border-ice-700/50"
              >
                {skill.title}
              </span>
            ))}
          </div>
        )}

        <div className="flex gap-4 pt-4 border-t border-white/10">
          {live_url && (
            <a 
              href={live_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm font-medium text-white hover:text-ice-300 transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              Live Demo
            </a>
          )}
          {repo_url && (
            <a 
              href={repo_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm font-medium text-white hover:text-ice-300 transition-colors"
            >
              <Github className="w-4 h-4" />
              Source Code
            </a>
          )}
        </div>
      </div>
    </article>
  );
}