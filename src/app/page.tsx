import HomeClient from '../components/home/HomeClient';

export const metadata = {
  title: "Home",
  description: "Welcome to Creative Universe – your portal to original blogs, comics, movies, novels, and more.",
  openGraph: {
    title: "Creative Universe | Home",
    description: "Welcome to Creative Universe – your portal to original blogs, comics, movies, novels, and more.",
    url: "https://yourdomain.com/",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Creative Universe | Home",
    description: "Welcome to Creative Universe – your portal to original blogs, comics, movies, novels, and more.",
  },
};

export default function Home() {
  return <HomeClient />;
}
