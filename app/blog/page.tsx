import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { FaArrowRight } from "react-icons/fa";

export const metadata: Metadata = {
  title: "Blog - SitoCSM",
  description: "Artículos y noticias sobre salud mental",
};

const blogPosts = [
  {
    id: 1,
    title: "6 Tips to Protect Your Mental Health When You're Sick",
    excerpt: "It's normal to feel anxiety, worry and grief any time you're diagnosed with a condition that's certainly true if you test positive for COVID-19, or are presumed to be positive...",
    date: "Jan 30, 2022",
    author: "Martin King",
    category: "Mental Health",
    image: "https://via.placeholder.com/400x250/0ea5e9/ffffff?text=Mental+Health",
  },
  {
    id: 2,
    title: "Unsure About Wearing a Face Mask? Here's How and Why",
    excerpt: "That means that you should still be following any shelter-in-place orders in your community. But when you're venturing out to the grocery store, pharmacy or hospital..",
    date: "Jan 30, 2022",
    author: "John Ezak",
    categories: ["Infectious", "Tips"],
    image: "https://via.placeholder.com/400x250/10b981/ffffff?text=Health+Tips",
  },
  {
    id: 3,
    title: "Tips for Eating Healthy When You're Working From Home",
    excerpt: "It's normal to feel anxiety, worry and grief any time you're diagnosed with a condition that's certainly true if you test positive for COVID-19, or are presumed to be positive...",
    date: "Jan 28, 2022",
    author: "Saul Wade",
    categories: ["Life Style", "Nutrition"],
    image: "https://via.placeholder.com/400x250/8b5cf6/ffffff?text=Nutrition",
  },
  {
    id: 4,
    title: "Why Coronavirus Cases Among Adults Is Bad News",
    excerpt: "A new surge of coronavirus cases has spread across the country and while there's still so much to learn about virus, how it's transmitted and its long-term effects",
    date: "Jan 30, 2022",
    author: "Mark Ezak",
    categories: ["Disease", "Flu"],
    image: "https://via.placeholder.com/400x250/f59e0b/ffffff?text=Disease",
  },
  {
    id: 5,
    title: "Why Do People Get Kidney Stones in the Summer?",
    excerpt: "Summer may have just officially started, but kidney stone season began a couple of weeks ago. Doctors see an increase in kidney stone cases when the weather warms up...",
    date: "Jan 30, 2022",
    author: "Martin King",
    categories: ["Mental Health", "Sales"],
    image: "https://via.placeholder.com/400x250/ef4444/ffffff?text=Summer+Health",
  },
  {
    id: 6,
    title: "Do Any Drugs Really Work to Treat Coronavirus?",
    excerpt: "While most people who get COVID-19 are able to recover at home, the rush is on to find a treatment that's safe and effective against life-threatening cases of the disease...",
    date: "Feb 07, 2022",
    author: "Marie Black",
    categories: ["Infectious", "Disease"],
    image: "https://via.placeholder.com/400x250/06b6d4/ffffff?text=Treatment",
  },
];

export default function BlogPage() {
  return (
    <main>
      {/* Page Title */}
      <section className="page-title page-title-layout5 bg-overlay relative h-[300px] flex items-center">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-primary-dark/80"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="row">
            <div className="col-12">
              <h1 className="pagetitle__heading text-4xl lg:text-5xl font-bold text-white text-center">
                BLOG INFORMATIVO
              </h1>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="blog-grid py-16 lg:py-20">
        <div className="container mx-auto px-4">
          <div className="row">
            {blogPosts.map((post) => (
              <div key={post.id} className="col-sm-12 col-md-6 col-lg-4 mb-8">
                <div className="post-item bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden">
                  <div className="post__img relative h-48">
                    <Link href={`/blog/${post.id}`}>
                      <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        className="object-cover"
                      />
                    </Link>
                  </div>
                  <div className="post__body p-6">
                    <div className="post__meta-cat mb-3">
                      {Array.isArray(post.categories) ? (
                        post.categories.map((cat, idx) => (
                          <a
                            key={idx}
                            href="#"
                            className="inline-block bg-primary/10 text-primary text-xs px-2 py-1 rounded mr-2 mb-2"
                          >
                            {cat}
                          </a>
                        ))
                      ) : (
                        <a
                          href="#"
                          className="inline-block bg-primary/10 text-primary text-xs px-2 py-1 rounded"
                        >
                          {post.category}
                        </a>
                      )}
                    </div>
                    <div className="post__meta flex items-center gap-4 text-sm text-gray-500 mb-3">
                      <span>{post.date}</span>
                      <a href="#" className="hover:text-primary">
                        {post.author}
                      </a>
                    </div>
                    <h4 className="post__title text-xl font-semibold text-gray-800 mb-3">
                      <Link href={`/blog/${post.id}`} className="hover:text-primary transition-colors">
                        {post.title}
                      </Link>
                    </h4>
                    <p className="post__desc text-gray-600 mb-4">{post.excerpt}</p>
                    <Link
                      href={`/blog/${post.id}`}
                      className="btn btn__secondary btn__link btn__rounded inline-flex items-center gap-2 text-primary hover:text-primary-dark font-semibold"
                    >
                      <span>Read More</span>
                      <FaArrowRight />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="row mt-12">
            <div className="col-12 text-center">
              <nav className="pagination-area">
                <ul className="pagination flex justify-center items-center gap-2 list-none">
                  <li>
                    <a className="current bg-primary text-white px-4 py-2 rounded" href="#">
                      1
                    </a>
                  </li>
                  <li>
                    <a className="text-gray-700 hover:text-primary px-4 py-2 rounded hover:bg-gray-100" href="#">
                      2
                    </a>
                  </li>
                  <li>
                    <a className="text-gray-700 hover:text-primary px-4 py-2 rounded hover:bg-gray-100" href="#">
                      <FaArrowRight />
                    </a>
                  </li>
                </ul>
              </nav>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
