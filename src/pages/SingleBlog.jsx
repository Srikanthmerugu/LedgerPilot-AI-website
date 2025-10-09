import React, { useMemo } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import DOMPurify from "dompurify";
import { motion } from "framer-motion";
import { FiArrowLeft, FiCalendar, FiUser, FiClock, FiShare2 } from "react-icons/fi";
import { API_BASE_URL } from "../config/config";

const getImageUrl = (path) => `${API_BASE_URL}/${path}`;

const SingleBlog = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { blog: post } = location.state || {};

  const calculateReadTime = (content) => {
    if (!content) return 1;
    const text = content.replace(/<[^>]*>/g, '');
    const words = text.split(/\s+/).length;
    return Math.ceil(words / 200);
  };

  const sanitizedContent = useMemo(() => ({
    __html: DOMPurify.sanitize(post?.content || '')
  }), [post?.content]);

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-sky-50 to-blue-100">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-sky-900 mb-4">Blog Not Found</h2>
          <Link to="/blogs" className="text-sky-600 hover:text-sky-800">
            Back to Blogs
          </Link>
        </div>
      </div>
    );
  }

  const shareBlog = () => {
    if (navigator.share) {
      navigator.share({
        title: post.title,
        text: post.content.substring(0, 100),
        url: window.location.href,
      });
    }
  };

  return (
    <motion.div 
      className="min-h-screen bg-gradient-to-br from-sky-50 to-blue-100"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Header Section */}
      <div className="bg-sy-900 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <button 
            onClick={() => navigate(-1)}
            className="flex items-center text-sky-900 hover:text-sky-700 mb-8 transition-colors group"
          >
            <FiArrowLeft className="mr-2 group-hover:-translate-x-1 transition-transform" />
            Back to Blog
          </button>

          <div className="mb-4 flex flex-wrap gap-2">
  {post.tags && post.tags.length > 0 ? (
    post.tags.map((tag, index) => (
      <span
        key={index}
        className="bg-sky-600 text-white text-sm font-semibold px-4 py-2 rounded-full"
      >
        {tag}
      </span>
    ))
  ) : (
    <span className="bg-gray-400 text-white text-sm font-semibold px-4 py-2 rounded-full">
      General
    </span>
  )}
</div>

          
          <h1 className="text-4xl md:text-4xl text-sky-900 hover:text-sky-700 font-bold mb-6 leading-tight">
            {post.title}
          </h1>
          
          <div className="flex flex-wrap items-center text-sky-800 gap-6 text-sm">
            <div className="flex items-center">
              <FiCalendar className="mr-2" />
              {new Date(post.created_at).toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </div>
            <div className="flex items-center">
              <FiUser className="mr-2" />
              {post.author || "Unknown Author"}
            </div>
            <div className="flex items-center">
              <FiClock className="mr-2" />
              {calculateReadTime(post.content)} min read
            </div>
            <button 
              onClick={shareBlog}
              className="flex items-center hover:text-sky-500 transition-colors"
            >
              <FiShare2 className="mr-2" />
              Share
            </button>
          </div>
        </div>
      </div>

      {/* Featured Image */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-10">
        <motion.div 
          className="rounded-2xl overflow-hidden shadow-2xl"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <img 
            src={getImageUrl(post.image)} 
            alt={post.title}
            className="w-full h-96 object-cover"
          />
        </motion.div>
      </div>

      {/* Content Section */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div 
          className="prose prose-lg max-w-none bg-white p-8 md:p-12 rounded-2xl shadow-lg"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <div 
            dangerouslySetInnerHTML={sanitizedContent} 
            className="text-sky-800 leading-relaxed"
          />
        </motion.div>

        {/* Author Bio */}
        <motion.div 
          className="bg-sky-50 rounded-2xl p-8 mt-8 border border-sky-200"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <div className="flex items-center">
            <div className="bg-sky-600 text-white rounded-full w-12 h-12 flex items-center justify-center mr-4">
              <FiUser size={20} />
            </div>
            <div>
              <h4 className="font-semibold text-sky-900">{post.author || "Unknown Author"}</h4>
              <p className="text-sky-700 text-sm">Published on {new Date(post.created_at).toLocaleDateString()}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default SingleBlog;