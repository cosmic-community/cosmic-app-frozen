// CRITICAL: Content Model Type Definitions

export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  type: string;
  metadata: Record<string, any>;
  created_at: string;
  modified_at: string;
}

export interface CosmicImage {
  url: string;
  imgix_url: string;
}

// Select Dropdown Type Literal
export type SkillProficiency = 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';

export interface Skill extends CosmicObject {
  type: 'skills';
  metadata: {
    icon?: CosmicImage;
    proficiency: SkillProficiency; // Required in content model
  };
}

export interface Project extends CosmicObject {
  type: 'projects';
  metadata: {
    description: string; // Required
    image: CosmicImage; // Required
    tech_stack?: Skill[]; // Object relationship (optional)
    live_url?: string;
    repo_url?: string;
  };
}

export interface Experience extends CosmicObject {
  type: 'experience';
  metadata: {
    company: string; // Required
    role: string; // Required
    date_range: string; // Required
    responsibilities?: string; // Markdown
  };
}

export interface Testimonial extends CosmicObject {
  type: 'testimonials';
  metadata: {
    quote: string; // Required
    role: string; // Required
    photo?: CosmicImage;
  };
}

export interface Post extends CosmicObject {
  type: 'posts';
  metadata: {
    content: string; // Required
    cover_image: CosmicImage; // Required
  };
}