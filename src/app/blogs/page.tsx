import BlogsClient from '../../components/blogs/BlogsClient';

export const metadata = {
  title: "Blogs",
  description: "Read original blogs, insights, and stories from our creative team.",
  openGraph: {
    title: "Creative Universe | Blogs",
    description: "Read original blogs, insights, and stories from our creative team.",
    url: "https://yourdomain.com/blogs",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Creative Universe | Blogs",
    description: "Read original blogs, insights, and stories from our creative team.",
  },
};

export default function Blogs() {
  return <BlogsClient />;
} 