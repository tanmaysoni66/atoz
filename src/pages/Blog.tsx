import React from 'react';
import { motion } from 'motion/react';
import { BookOpen, Heart, TrendingUp, Calendar, User, ArrowRight } from 'lucide-react';
import SEO from '../components/SEO';

const blogPosts = [
  {
    category: "Educational",
    icon: BookOpen,
    color: "text-blue-500",
    bg: "bg-blue-500/5",
    posts: [
      { id: 1, title: "How to Start Mushroom Farming at Home", excerpt: "A beginner's guide to growing your first batch of mushrooms in small spaces.", date: "April 15, 2026" },
      { id: 2, title: "Top 5 Mistakes New Mushroom Farmers Make", excerpt: "Avoid these common pitfalls that often lead to crop failure in the first cycle.", date: "April 10, 2026" },
      { id: 3, title: "How to Prepare the Perfect Substrate", excerpt: "Master the art of pasteurization and moisture levels for high-yield harvests.", date: "April 02, 2026" }
    ]
  },
  {
    category: "Health & Wellness",
    icon: Heart,
    color: "text-red-500",
    bg: "bg-red-500/5",
    posts: [
      { id: 4, title: "The Brain-Boosting Secrets of Lion’s Mane", excerpt: "Scientific insights into how this mushroom improves focus and memory.", date: "March 28, 2026" },
      { id: 5, title: "Mushrooms vs Meat: The Ultimate Protein Showdown", excerpt: "Comprehensive comparison of nutritional density and environmental impact.", date: "March 20, 2026" },
      { id: 6, title: "Vitamin D Deficiency? Eat Button Mushrooms", excerpt: "How to maximize Vitamin D absorption from your daily mushroom intake.", date: "March 12, 2026" }
    ]
  },
  {
    category: "Business Trends",
    icon: TrendingUp,
    color: "text-green-500",
    bg: "bg-green-500/5",
    posts: [
      { id: 7, title: "Future of Mushroom Farming in India 2026", excerpt: "Analyzing the market shifts and the move towards medicinal mushrooms.", date: "March 05, 2026" },
      { id: 8, title: "Selling Harvest in Local Mandis: A Practical Guide", excerpt: "Tips for negotiation and bulk logistics for first-time mushroom sellers.", date: "Feb 28, 2026" },
      { id: 9, title: "Government Subsidies in MP: Step-by-Step Guide", excerpt: "How to navigate the MP state portal for horticulture grants.", date: "Feb 15, 2026" }
    ]
  }
];

const BlogPage = () => {
  return (
    <div className="min-h-screen pt-32 pb-20">
      <SEO 
        title="Mushroom Farming Blog | Educational & Health Insights" 
        description="Read the latest articles on mushroom cultivation, health benefits of medicinal fungi, and market trends in the Indian agri-business sector." 
      />

      <section className="section-padding text-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto"
        >
          <div className="badge mx-auto mb-6">Expert Insights</div>
          <h1 className="text-4xl md:text-7xl font-bold text-white mb-6 tracking-tight">
            The <span className="gradient-text">Fungi Feed</span>
          </h1>
          <p className="text-slate-400 text-lg leading-relaxed">
            Your daily dose of educational, financial, and wellness content from the world of mushrooms.
          </p>
        </motion.div>
      </section>

      <div className="max-w-7xl mx-auto px-4 space-y-24">
        {blogPosts.map((column, idx) => (
          <section key={idx}>
            <div className={`inline-flex items-center gap-3 mb-10 px-6 py-2 rounded-2xl ${column.bg} border border-white/5 ${column.color}`}>
              <column.icon size={18} />
              <h2 className="font-black uppercase tracking-widest text-sm">{column.category}</h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {column.posts.map((post, i) => (
                <motion.div 
                   key={i}
                   whileHover={{ y: -5 }}
                   className="glass p-8 rounded-[2.5rem] border border-white/5 flex flex-col h-full hover:bg-white/[0.03] transition-all"
                >
                  <div className="flex items-center gap-4 text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-6">
                    <span className="flex items-center gap-1"><Calendar size={12} /> {post.date}</span>
                    <span className="flex items-center gap-1"><User size={12} /> Expert Team</span>
                  </div>
                  <h3 className="text-white font-bold text-xl mb-4 leading-tight group-hover:text-primary-start transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed mb-10 flex-grow">
                    {post.excerpt}
                  </p>
                  <button className="text-primary-start font-bold text-xs uppercase tracking-widest flex items-center gap-2 mt-auto w-fit border-b border-primary-start/20 pb-1">
                    Read Article <ArrowRight size={14} />
                  </button>
                </motion.div>
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* Newsletter */}
      <section className="section-padding">
        <div className="max-w-4xl mx-auto glass p-12 rounded-[4rem] border border-white/10 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">Never Miss an Update</h2>
            <p className="text-slate-400 mb-8 max-w-lg mx-auto">Get the latest market price updates and farming SOPs delivered straight to your inbox.</p>
            <div className="flex flex-col md:flex-row gap-4 max-w-md mx-auto">
                <input type="email" placeholder="Enter your email" className="bg-white/5 border border-white/10 px-6 py-4 rounded-2xl text-white outline-none focus:border-primary-start transition-colors flex-grow" />
                <button className="gradient-bg px-8 py-4 rounded-2xl text-white font-bold whitespace-nowrap">Subscribe Now</button>
            </div>
        </div>
      </section>
    </div>
  );
};

export default BlogPage;
