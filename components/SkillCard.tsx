import { Skill } from '@/types';
import { clsx } from 'clsx';

export default function SkillCard({ skill }: { skill: Skill }) {
  const { title, metadata } = skill;
  const { icon, proficiency } = metadata;

  const proficiencyLevel = {
    'Beginner': 25,
    'Intermediate': 50,
    'Advanced': 75,
    'Expert': 100
  };
  
  const percentage = proficiencyLevel[proficiency] || 50;

  return (
    <div className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(56,189,248,0.3)]">
      <div className="flex items-center gap-4 mb-4">
        {icon && (
          <div className="w-12 h-12 rounded-full bg-white/10 p-2 flex items-center justify-center border border-white/20 group-hover:border-ice-300 transition-colors">
            <img 
              src={`${icon.imgix_url}?w=64&h=64&fit=crop&auto=format`} 
              alt={title} 
              className="w-full h-full object-contain"
            />
          </div>
        )}
        <h3 className="text-xl font-semibold text-white">{title}</h3>
      </div>
      
      <div className="space-y-2">
        <div className="flex justify-between text-sm text-ice-200">
          <span>Proficiency</span>
          <span className="text-ice-300 font-medium">{proficiency}</span>
        </div>
        <div className="h-2 w-full bg-[#082f49] rounded-full overflow-hidden border border-white/5">
          <div 
            className="h-full bg-gradient-to-r from-ice-600 to-ice-300 transition-all duration-1000 ease-out group-hover:shadow-[0_0_10px_rgba(125,211,252,0.8)]"
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>
    </div>
  );
}