import Link from 'next/link';
import { getPosts } from '@/lib/cosmic';
import ReactMarkdown from 'react-markdown';
import { Calendar } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <div className="min-h-screen py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Flight Log</h1>
          <p className="text-ice-200 text-xl">Updates from the cockpit and beyond.</p>
        </div>

        <div className="space-y-12">
          {posts.map((post) => (
            <article key={post.id} className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden hover:bg-white/10 transition-colors">
              <div className="md:flex">
                <div className="md:w-1/3 h-48 md:h-auto relative overflow-hidden">
                  <img 
                    src={`${post.metadata.cover_image.imgix_url}?w=600&h=400&fit=crop&auto=format`}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                </div>
                <div className="p-8 md:w-2/3 flex flex-col justify-center">
                  <h2 className="text-2xl font-bold text-white mb-3">
                    {post.title}
                  </h2>
                  <div className="prose prose-invert prose-sm text-ice-200 mb-6 line-clamp-3">
                    <ReactMarkdown>{post.metadata.content}</ReactMarkdown>
                  </div>
                  <div className="flex items-center justify-between mt-auto">
                     {/* Note: created_at format might need adjustment depending on API format, usually ISO string */}
                    <div className="flex items-center text-ice-400 text-sm">
                      <Calendar className="w-4 h-4 mr-2" />
                      {new Date(post.created_at).toLocaleDateString(undefined, {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
          
          {posts.length === 0 && (
            <div className="text-center text-ice-300 py-20">
              <p>No flight logs recorded yet.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}