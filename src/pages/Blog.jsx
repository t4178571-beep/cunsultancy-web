import { Calendar, User } from 'lucide-react';
import { Link } from 'react-router-dom';

const Blog = () => {
  const posts = [
    { title: 'The Future of AI in Enterprise Operations', date: 'Oct 15, 2023', author: 'Michael Chen', category: 'Technology' },
    { title: 'Navigating Global Supply Chain Disruptions', date: 'Sep 28, 2023', author: 'Elena Rodriguez', category: 'Operations' },
    { title: 'M&A Strategies for the Current Economic Climate', date: 'Sep 10, 2023', author: 'Sarah Jenkins', category: 'Strategy' },
    { title: 'Building a Resilient Corporate Culture', date: 'Aug 22, 2023', author: 'David Kim', category: 'Leadership' }
  ];

  return (
    <div className="min-h-screen bg-white py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h1 className="text-5xl font-extrabold text-primary mb-4">Insights & Resources</h1>
            <p className="text-xl text-gray-600">Expert perspectives on the trends shaping your industry.</p>
          </div>
          <div className="flex gap-2">
            {['All', 'Strategy', 'Operations', 'Technology'].map(cat => (
              <button key={cat} className="px-4 py-2 rounded-full border border-gray-200 text-sm font-semibold hover:border-primary hover:bg-primary hover:text-white transition-colors">
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-10">
          {posts.map((post, i) => (
            <article key={i} className="group cursor-pointer">
              <div className="h-64 bg-gray-100 rounded-3xl mb-6 overflow-hidden relative">
                <div className="absolute inset-0 bg-primary/5 group-hover:bg-transparent transition-colors duration-500"></div>
                <div className="absolute top-4 left-4 bg-white px-3 py-1 rounded-full text-xs font-bold text-primary shadow-sm">{post.category}</div>
              </div>
              <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                <span className="flex items-center gap-1"><Calendar size={14} /> {post.date}</span>
                <span className="flex items-center gap-1"><User size={14} /> {post.author}</span>
              </div>
              <h2 className="text-2xl font-bold text-primary group-hover:text-accent transition-colors leading-tight mb-4">
                {post.title}
              </h2>
              <p className="text-gray-600 mb-4 line-clamp-2">
                Discover key strategies and actionable insights to navigate the evolving landscape of modern business operations and stay ahead of the competition.
              </p>
              <Link to="#" className="text-primary font-semibold hover:text-accent transition-colors">Read Article &rarr;</Link>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;
