import { createBucketClient } from '@cosmicjs/sdk';
import { Post, Project, Skill, Experience, Testimonial } from '@/types';

// Initialize Cosmic Client
export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG || 'disney-frozen-themed-plane-interview-with-marlie-production',
  readKey: process.env.COSMIC_READ_KEY || 'gknkEP8qZ7dCc4IgNYouB0EXnnTIbkcdT1GljSuyXTCVNVycDM',
  writeKey: process.env.COSMIC_WRITE_KEY || '',
});

// Helper for handling potentially empty responses (404s)
async function fetchObjects<T>(type: string, props: string[], depth: number = 0): Promise<T[]> {
  try {
    const response = await cosmic.objects
      .find({ type })
      .props(props)
      .depth(depth);
    return response.objects as T[];
  } catch (error: any) {
    if (error.status === 404) {
      return [];
    }
    console.error(`Error fetching ${type}:`, error);
    return [];
  }
}

// Data Fetching Functions
export async function getSkills(): Promise<Skill[]> {
  return fetchObjects<Skill>('skills', ['id', 'slug', 'title', 'metadata']);
}

export async function getProjects(): Promise<Project[]> {
  // Depth 1 to fetch related tech stack skills
  return fetchObjects<Project>('projects', ['id', 'slug', 'title', 'metadata'], 1);
}

export async function getExperience(): Promise<Experience[]> {
  return fetchObjects<Experience>('experience', ['id', 'slug', 'title', 'metadata']);
}

export async function getTestimonials(): Promise<Testimonial[]> {
  return fetchObjects<Testimonial>('testimonials', ['id', 'slug', 'title', 'metadata']);
}

export async function getPosts(): Promise<Post[]> {
  return fetchObjects<Post>('posts', ['id', 'slug', 'title', 'metadata']);
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'posts', slug })
      .props(['id', 'slug', 'title', 'metadata'])
      .depth(1);
    return response.object as Post;
  } catch (error: any) {
    if (error.status === 404) return null;
    throw error;
  }
}