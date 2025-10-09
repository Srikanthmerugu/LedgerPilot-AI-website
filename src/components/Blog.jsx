import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { BLOGS_PUBLISHED_API, API_BASE_URL } from "../config/config";
import { FiCalendar, FiUser, FiArrowRight, FiClock } from "react-icons/fi";

const BlogList = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await fetch(BLOGS_PUBLISHED_API, {
          method: "GET",
          headers: { "Accept": "application/json" },
        });
        if (!response.ok) throw new Error(`Error: ${response.status}`);
        const data = await response.json();
        const latestBlogs = data
          .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
          .slice(0, 3);
        setBlogs(latestBlogs);
      } catch (err) {
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  const calculateReadTime = (content) => {
    if (!content) return 1;
    const text = content.replace(/<[^>]*>/g, '');
    const words = text.split(/\s+/).length;
    return Math.ceil(words / 200);
  };

  const truncateContent = (html, maxLength = 150) => {
    const text = html.replace(/<[^>]*>/g, '');
    return text.length > maxLength ? text.substr(0, maxLength) + '...' : text;
  };

  if (loading) return (
    <div className="min-h-96 flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-sky-600"></div>
    </div>
  );

  if (error) return (
    <div className="min-h-96 flex items-center justify-center">
      <p className="text-red-500 text-lg bg-red-50 px-6 py-3 rounded-lg">{error}</p>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-sky-900 mb-4">Our Latest Blogs</h2>
        <p className="text-lg text-sky-700 max-w-2xl mx-auto">
          Discover our latest thoughts and expertise in business solutions
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {blogs.map((blog, index) => (
          <motion.div
            key={blog.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 border border-sky-100"
          >
            <div className="relative h-64 overflow-hidden">
              <img
                src={`${API_BASE_URL}/${blog.image}`}
                alt={blog.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-sky-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute top-4 left-4">
                <span className="bg-sky-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
                  {blog.tags?.[0] || "Business"}
                </span>
              </div>
            </div>

            <div className="p-6">
              <div className="flex items-center text-sm text-sky-600 mb-3 space-x-4">
                <div className="flex items-center">
                  <FiCalendar className="mr-1" size={14} />
                  {new Date(blog.created_at).toLocaleDateString()}
                </div>
                <div className="flex items-center">
                  <FiClock className="mr-1" size={14} />
                  {calculateReadTime(blog.content)} min read
                </div>
              </div>

              <h3 className="text-xl font-bold text-sky-900 mb-3 line-clamp-2 group-hover:text-sky-700 transition-colors">
                {blog.title}
              </h3>

              <p className="text-sky-700 mb-4 text-sm leading-relaxed">
                {truncateContent(blog.content)}
              </p>

              <div className="flex items-center justify-between pt-4 border-t border-sky-100">
                <div className="flex items-center text-sky-600 text-sm">
                  <FiUser className="mr-1" size={14} />
                  {blog.author}
                </div>
                <Link
                  to={`/blog/${blog.id}`}
                  state={{ blog }}
                  className="inline-flex items-center text-sky-600 font-semibold text-sm hover:text-sky-800 transition-colors group/btn"
                >
                  Read More
                  <FiArrowRight className="ml-2 group-hover/btn:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="text-center mt-12">
        <Link
          to="/blogs"
          className="inline-flex items-center bg-sky-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-sky-700 transition-colors shadow-lg hover:shadow-xl"
        >
          View All Blogs
          <FiArrowRight className="ml-2" />
        </Link>
      </div>
    </div>
  );
};

export default BlogList;