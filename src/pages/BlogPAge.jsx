import React, { useState, useMemo, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FiCalendar, FiUser, FiArrowRight, FiBookOpen, FiSearch, FiChevronDown, FiX } from "react-icons/fi";
import { Helmet } from "react-helmet-async";

// Image URL helper function
const getImageUrl = (path) => {
  const BASE_URL = "https://fpnainsightsapi.mavenerp.in";
  if (!path) return "/default-blog.png";
  if (path.startsWith("http")) return path;
  return `${BASE_URL}/${path.replace(/^\/+/, "")}`;
};

// Calculate read time function
const calculateReadTime = (content) => {
  if (!content) return 1;
  const text = content.replace(/<[^>]*>/g, '');
  const words = text.split(/\s+/).length;
  return Math.ceil(words / 200);
};

// Blog Card Component
const BlogCard = ({ post, index }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/blog/${post.id}`, { state: { blog: post } });
  };

  return (
    <motion.article 
      className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group cursor-pointer"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -5 }}
      onClick={handleClick}
    >
      {/* Image */}
      <div className="relative overflow-hidden h-48">
        <img 
          src={getImageUrl(post.image)} 
          alt={post.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-4 left-4">
          <span className="bg-sky-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
            {post.tags && post.tags.length > 0 ? post.tags[0] : "General"}
          </span>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Meta Information */}
        <div className="flex justify-between text-sm text-sky-600 mb-3">
          <div className="flex items-center mr-4">
            <FiCalendar className="mr-1" />
            <span>{new Date(post.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}</span>
          </div>
          <div className="flex items-center">
            <FiUser className="mr-1" />
            <span>{post.author || "Unknown Author"}</span>
          </div>
        </div>

        {/* Title */}
        <h3 className="text-xl text-start font-bold text-sky-900 mb-3 group-hover:text-sky-700 transition-colors duration-300 line-clamp-2">
          {post.title}
        </h3>

        {/* Excerpt */}
        <p className="text-sky-700 text-justify mb-4 line-clamp-3">
          {post.excerpt || (post.content ? post.content.replace(/<[^>]*>/g, '').substring(0, 150) + '...' : 'No content available')}
        </p>

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-sky-100">
          <div className="flex items-center text-sm text-sky-500">
            <FiBookOpen className="mr-1" />
            <span>{calculateReadTime(post.content)} min read</span>
          </div>
          <motion.div 
            className="flex items-center text-sky-600 font-semibold hover:text-sky-800 transition-colors duration-300"
            whileHover={{ x: 5 }}
          >
            Read More
            <FiArrowRight className="ml-2 transition-transform duration-300 group-hover:translate-x-1" />
          </motion.div>
        </div>
      </div>
    </motion.article>
  );
};

// Main Blog Component
const Blog = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("newest");
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [postsData, setPostsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Refs for click outside detection
  const categoryRef = useRef(null);
  const sortRef = useRef(null);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (categoryRef.current && !categoryRef.current.contains(event.target)) {
        setIsCategoryOpen(false);
      }
      if (sortRef.current && !sortRef.current.contains(event.target)) {
        setIsSortOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Fetch blog data from API
  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        setLoading(true);
        const response = await fetch('https://fpnainsightsapi.mavenerp.in/api/v1/blogs/published/');
        if (!response.ok) {
          throw new Error('Failed to fetch blog data');
        }
        const data = await response.json();
        setPostsData(data);
      } catch (err) {
        setError(err.message);
        console.error('Error fetching blog data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  // Extract unique categories for filter
  const categories = useMemo(() => {
    const allCategories = postsData.flatMap(post => post.tags || []);
    return ["All", ...new Set(allCategories)];
  }, [postsData]);

  // Filter and sort posts
  const filteredPosts = useMemo(() => {
    let result = postsData.filter(post => {
      const matchesSearch = post.title?.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           (post.content && post.content.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesCategory = selectedCategory === "All" || 
                             (post.tags && post.tags.includes(selectedCategory));
      return matchesSearch && matchesCategory;
    });

    // Sort posts
    if (sortBy === "newest") {
      result.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
    } else if (sortBy === "oldest") {
      result.sort((a, b) => new Date(a.created_at) - new Date(b.created_at));
    }

    return result;
  }, [searchQuery, selectedCategory, sortBy, postsData]);

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All");
    setSortBy("newest");
    setIsCategoryOpen(false);
    setIsSortOpen(false);
  };

  if (loading) {
    return (
      <section className="min-h-screen py-16 bg-gradient-to-br from-sky-50 to-blue-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-sky-600 mx-auto"></div>
          <p className="mt-4 text-sky-700">Loading blog posts...</p>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="min-h-screen py-16 bg-gradient-to-br from-sky-50 to-blue-100 flex items-center justify-center">
        <div className="text-center">
          <div className="text-sky-400 text-6xl mb-4">⚠️</div>
          <h3 className="text-xl font-semibold text-sky-800 mb-2">Error Loading Content</h3>
          <p className="text-sky-600 mb-4">{error}</p>
          <button 
            onClick={() => window.location.reload()}
            className="bg-sky-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-sky-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </section>
    );
  }

  return (
    <>
      <Helmet>
        <title>LedgerAI Blog | AI, FP&A & Business Planning Insights</title>
        <meta name="description" content="Read insights from LedgerAI on FP&A, workforce planning, and business strategy. Learn how AI is transforming financial and business planning" />
      </Helmet>
      
      <section id="blog" className="min-h-screen py-16 bg-gradient-to-br from-sky-50 to-blue-100 relative overflow-hidden md:mt-0 mt-5">
        {/* Animated background shapes */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div 
            className="absolute -top-20 -left-20 w-72 h-72 bg-sky-200 rounded-full mix-blend-multiply opacity-20"
            animate={{
              x: [0, 100, 0],
              y: [0, 50, 0],
              scale: [1, 1.1, 1]
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              repeatType: "reverse"
            }}
          />
          <motion.div 
            className="absolute -bottom-20 -right-20 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply opacity-20"
            animate={{
              x: [0, -100, 0],
              y: [0, -50, 0],
              scale: [1, 1.1, 1]
            }}
            transition={{
              duration: 18,
              repeat: Infinity,
              repeatType: "reverse"
            }}
          />
          <motion.div 
            className="absolute top-1/2 left-1/2 w-64 h-64 bg-indigo-200 rounded-full mix-blend-multiply opacity-20"
            animate={{
              x: [0, 50, 0],
              y: [0, -100, 0],
              scale: [1, 1.2, 1]
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              repeatType: "reverse"
            }}
          />
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          {/* Header */}
          <div className="relative z-10">
            {/* Badge */}
            <motion.div
              className="inline-flex items-center justify-center px-4 py-2 bg-gradient-to-r from-sky-500 to-blue-600 text-white text-sm font-semibold rounded-full mb-2 shadow-lg"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <FiBookOpen className="mr-2" />
              Latest Insights
            </motion.div>

            {/* Main Title */}
            <motion.h2 
              className="text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-sky-900 to-sky-800 text-transparent bg-clip-text mb-3 leading-tight"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
            >
              FP&A Insights
            </motion.h2>

            {/* Description */}
            <motion.p 
              className="text-lg md:text-xl text-sky-600 max-w-3xl mx-auto mb-5 leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.7 }}
            >
              Discover cutting-edge strategies, expert analysis, and transformative ideas 
              that bridge the gap between financial planning and technological innovation.
            </motion.p>
          </div>

          {/* Search and Filters */}
          <motion.div 
            className="bg-white rounded-2xl shadow-lg p-6 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              {/* Search Input */}
              <div className="relative flex-1">
                <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-sky-400" />
                <input
                  type="text"
                  placeholder="Search Blogs..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full outline-0 pl-10 pr-4 py-2 border border-sky-200 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                />
                {searchQuery && (
                  <button 
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-sky-400 hover:text-sky-600"
                  >
                    <FiX />
                  </button>
                )}
              </div>

              {/* Filter Toggle for Mobile */}
              <button 
                className="md:hidden flex items-center justify-between w-full p-2 border border-sky-200 rounded-lg"
                onClick={() => setIsFiltersOpen(!isFiltersOpen)}
              >
                <span>Filters</span>
                <FiChevronDown className={`transform transition-transform ${isFiltersOpen ? 'rotate-180' : ''}`} />
              </button>

              {/* Filters - Desktop */}
              <div className="hidden md:flex items-center gap-4">
                {/* Category Select */}
                <div className="relative" ref={categoryRef}>
                  <motion.div
                    onClick={() => setIsCategoryOpen(!isCategoryOpen)}
                    className="px-4 py-2 border border-sky-200 rounded-lg ring-1 ring-sky-500 bg-white cursor-pointer transition-all duration-200 hover:border-sky-300 hover:shadow-md min-w-[140px] flex items-center justify-between"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span className="text-sky-800 font-medium">{selectedCategory}</span>
                    <motion.div
                      animate={{ rotate: isCategoryOpen ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <FiChevronDown className="w-4 h-4 text-sky-600" />
                    </motion.div>
                  </motion.div>

                  <AnimatePresence>
                    {isCategoryOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-0 mt-1 w-full bg-white border border-sky-200 rounded-lg shadow-xl z-50 py-1 max-h-60 overflow-y-auto overflow-hidden"
                      >
                        {categories.map((category) => (
                          <motion.div
                            key={category}
                            onClick={() => {
                              setSelectedCategory(category);
                              setIsCategoryOpen(false);
                            }}
                            className={`px-4 py-2 cursor-pointer transition-all duration-150 ${
                              selectedCategory === category
                                ? "bg-sky-100 text-sky-700 font-medium"
                                : "text-gray-700 hover:bg-sky-50 hover:text-sky-600"
                            }`}
                            whileHover={{ x: 4 }}
                          >
                            {category}
                          </motion.div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Sort Select */}
                <div className="relative" ref={sortRef}>
                  <motion.div
                    onClick={() => setIsSortOpen(!isSortOpen)}
                    className="px-4 py-2 border border-sky-200 rounded-lg ring-1 ring-sky-500 bg-white cursor-pointer transition-all duration-200 hover:border-sky-300 hover:shadow-md min-w-[140px] flex items-center justify-between"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span className="text-sky-800 font-medium">
                      {sortBy === "newest" ? "Newest First" : "Oldest First"}
                    </span>
                    <motion.div
                      animate={{ rotate: isSortOpen ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <FiChevronDown className="w-4 h-4 text-sky-600" />
                    </motion.div>
                  </motion.div>

                  <AnimatePresence>
                    {isSortOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-0 mt-1 w-full bg-white border border-sky-200 rounded-lg shadow-xl z-50 py-1"
                      >
                        <motion.div
                          onClick={() => {
                            setSortBy("newest");
                            setIsSortOpen(false);
                          }}
                          className={`px-4 py-2 cursor-pointer transition-all duration-150 ${
                            sortBy === "newest"
                              ? "bg-sky-100 text-sky-700 font-medium"
                              : "text-gray-700 hover:bg-sky-50 hover:text-sky-600"
                          }`}
                          whileHover={{ x: 4 }}
                        >
                          Newest First
                        </motion.div>
                        <motion.div
                          onClick={() => {
                            setSortBy("oldest");
                            setIsSortOpen(false);
                          }}
                          className={`px-4 py-2 cursor-pointer transition-all duration-150 ${
                            sortBy === "oldest"
                              ? "bg-sky-100 text-sky-700 font-medium"
                              : "text-gray-700 hover:bg-sky-50 hover:text-sky-600"
                          }`}
                          whileHover={{ x: 4 }}
                        >
                          Oldest First
                        </motion.div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Clear Filters Button */}
                {(searchQuery !== "" || selectedCategory !== "All") && (
                  <motion.button
                    onClick={clearFilters}
                    className="text-sky-600 hover:text-sky-800 flex items-center transition-all duration-200 hover:bg-sky-50 px-3 py-2 rounded-lg border border-sky-200"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Clear filters
                    <FiX className="ml-1" />
                  </motion.button>
                )}
              </div>
            </div>

            {/* Filters - Mobile (Collapsible) */}
            <AnimatePresence>
              {isFiltersOpen && (
                <motion.div 
                  className="mt-4 grid grid-cols-2 gap-4 md:hidden"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="px-4 py-2 border border-sky-200 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                  >
                    {categories.map(category => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>

                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="px-4 py-2 border border-sky-200 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                  >
                    <option value="newest">Newest First</option>
                    <option value="oldest">Oldest First</option>
                  </select>

                  {(searchQuery !== "" || selectedCategory !== "All") && (
                    <motion.button 
                      onClick={clearFilters}
                      className="col-span-2 text-sky-600 hover:text-sky-800 flex items-center justify-center py-2 border border-sky-200 rounded-lg hover:bg-sky-50"
                      whileTap={{ scale: 0.95 }}
                    >
                      Clear filters
                      <FiX className="ml-1" />
                    </motion.button>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Blog Grid */}
          {filteredPosts.length > 0 ? (
            <motion.div 
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              {filteredPosts.map((post, index) => (
                <BlogCard key={post.id} post={post} index={index} />
              ))}
            </motion.div>
          ) : (
            <motion.div 
              className="text-center py-12"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <div className="text-sky-400 text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold text-sky-800 mb-2">No articles found</h3>
              <p className="text-sky-600">Try adjusting your search or filters</p>
              <motion.button 
                onClick={clearFilters}
                className="mt-4 text-sky-600 hover:text-sky-800 underline"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Clear all filters
              </motion.button>
            </motion.div>
          )}
        </div>
      </section>
    </>
  );
};

export default Blog;