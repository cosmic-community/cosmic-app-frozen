import { Snowflake } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#082f49] border-t border-white/10 py-12 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
        <div className="absolute top-10 left-10 w-20 h-20 rounded-full bg-ice-300 blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-32 h-32 rounded-full bg-purple-500 blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-8 md:mb-0 text-center md:text-left">
            <h3 className="text-2xl font-bold text-white flex items-center justify-center md:justify-start gap-2">
              <Snowflake className="h-6 w-6 text-ice-300" />
              Arendelle Air
            </h3>
            <p className="mt-2 text-ice-200 max-w-xs">
              Cruising at 30,000 feet of code. Thanks for flying with us today.
            </p>
          </div>
          
          <div className="flex space-x-6">
            <a href="#" className="text-ice-300 hover:text-white transition-colors">GitHub</a>
            <a href="#" className="text-ice-300 hover:text-white transition-colors">LinkedIn</a>
            <a href="#" className="text-ice-300 hover:text-white transition-colors">Twitter</a>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-white/5 text-center text-ice-400 text-sm">
          <p>© {new Date().getFullYear()} Arendelle Air Portfolio. The cold never bothered my code anyway.</p>
        </div>
      </div>
    </footer>
  );
}