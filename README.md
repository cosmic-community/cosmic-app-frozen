# ❄️ Arendelle Air Portfolio

![Arendelle Air Portfolio](https://images.unsplash.com/photo-1478479405421-ce83c92fb3ba?w=1200&h=400&fit=crop&auto=format)

A "Frozen"-themed developer portfolio application built with Next.js 16 and Cosmic CMS. Step aboard the inaugural flight of Arendelle Air and explore projects, skills, and experience through a glassmorphism interface inspired by the prompt: "Disney Frozen-themed plane interview with Marlie."

## ✨ Features

*   **Glassmorphism UI**: Beautiful frosted glass cards and overlays mimicking ice.
*   **Themed Narrative**: A unique "plane interview" concept for the About section.
*   **Dynamic Portfolio**:
    *   **Projects**: Showcase work with connected tech stack skills.
    *   **Skills**: Visual proficiency meters with skill icons.
    *   **Experience**: A professional timeline of work history.
    *   **Testimonials**: Client reviews in a modern grid layout.
*   **Markdown Support**: Rich text rendering for blog posts and job descriptions.
*   **Responsive Design**: Fully optimized for all device sizes.
*   **Next.js 16 & React 19**: Leveraging the latest features including Server Components.

## Clone this Project

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6953e5176d538c4d2c713b4d&clone_repository=6953e6d36d538c4d2c713b74)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create a content model for a web developer portfolio with projects, skills, work experience, and testimonials. Disney Frozen-themed plane interview with Marlie"

### Code Generation Prompt

> "Based on the content model I created for "Create a content model for a web developer portfolio with projects, skills, work experience, and testimonials. Disney Frozen-themed plane interview with Marlie", now build a complete web application that showcases this content. Include a modern, responsive design with proper navigation, content display, and user-friendly interface."

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## 🛠 Technologies

*   **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
*   **CMS**: [Cosmic](https://www.cosmicjs.com/)
*   **Styling**: [Tailwind CSS](https://tailwindcss.com/)
*   **Icons**: [Lucide React](https://lucide.dev/)
*   **Content Rendering**: [React Markdown](https://github.com/remarkjs/react-markdown)
*   **Language**: [TypeScript](https://www.typescriptlang.org/)

## 🚀 Getting Started

### Prerequisites

*   Node.js 18+ or Bun
*   A Cosmic account and bucket

### Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/your-username/arendelle-air-portfolio.git
    cd arendelle-air-portfolio
    ```

2.  Install dependencies:
    ```bash
    bun install
    # or
    npm install
    ```

3.  Configure environment variables:
    Create a `.env.local` file in the root directory:
    ```env
    COSMIC_BUCKET_SLUG=your-bucket-slug
    COSMIC_READ_KEY=your-read-key
    ```

4.  Run the development server:
    ```bash
    bun dev
    # or
    npm run dev
    ```

5.  Open [http://localhost:3000](http://localhost:3000) to view the application.

## 🔮 Cosmic CMS Integration

This project uses the Cosmic SDK to fetch content. The data model includes:
*   **Projects**: Portfolios items with object relationships to Skills.
*   **Skills**: Technology proficiency with select-dropdown levels.
*   **Experience**: Work history.
*   **Testimonials**: Client reviews.
*   **Posts**: Blog entries (used for the Interview narrative).

Example data fetching in `lib/cosmic.ts`:

```typescript
export async function getProjects() {
  const { objects } = await cosmic.objects
    .find({ type: 'projects' })
    .props(['id', 'slug', 'title', 'metadata'])
    .depth(1); // Fetch linked skills
  return objects;
}
```

## ☁️ Deployment

### Vercel

The easiest way to deploy is using Vercel:

1.  Push your code to a Git repository.
2.  Import the project into Vercel.
3.  Add your `COSMIC_BUCKET_SLUG` and `COSMIC_READ_KEY` environment variables.
4.  Deploy!

### Netlify

1.  Connect your repository to Netlify.
2.  Set the build command to `npm run build`.
3.  Set the publish directory to `.next`.
4.  Add environment variables in Site Settings > Build & Deploy > Environment.
<!-- README_END -->