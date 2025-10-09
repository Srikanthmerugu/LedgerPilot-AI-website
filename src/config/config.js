// src/config/api.js
export const API_BASE_URL = "https://LedgerAIapi.mavenerp.in";
export const BLOGS_PUBLISHED_API = `${API_BASE_URL}/api/v1/blogs/published/`;
export const BLOG_SINGLE_API = (id) => `${API_BASE_URL}/api/v1/blogs/${id}/`;
