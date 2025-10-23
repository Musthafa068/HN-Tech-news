HN Scout – Documentation

UI/UX Choices:

Clean and modern layout focused on readability.
Card-based design with rounded corners and subtle shadows.
Green gradient badges for quality scores, highlighting relevance.
Responsive on mobile, tablet, and desktop using Bootstrap.
Simple navigation with prominent pagination and titles.


Algorithm Choices:

Calculated using points, comments, and recency.
Formula: Quality Score = (points * 0.5) + (num_comments * 0.3) + (recency_factor * 0.2)
Points → community interest.
Comments → engagement level.
Recency → gives weight to newer posts.


Packages Used:

Next.js: Provides server-side rendering for fast loading and SEO benefits.
React-Bootstrap: Ready-to-use, responsive UI components with minimal CSS.
Fetch API / Axios: Simple and reliable way to fetch Hacker News posts.
Bootstrap: built-in responsiveness.
React Icons / Font Awesome: Lightweight icons to make the UI visually descriptive.


Beyond the basic requirements, I added:

Added Quality Score badges for each post.
Added gradient header bars on cards for a modern look.
Implemented error handling and loading states for smooth UX.
Improved pagination to prevent invalid navigation.
Polished responsive design across mobile, tablet, and desktop.


 AI Tools Used

I used ChatGPT (GPT-5) to:

Brainstorm UI design ideas and component structure.
Generate example formulas for calculating the quality score.
Debug small errors with React-Bootstrap imports and Next.js routing.
Improve wording and formatting in the documentation.










This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.






