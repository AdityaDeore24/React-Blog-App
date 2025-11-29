import React, { useContext, useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { AppContext } from "../Context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";
import Header from "../components/Header";
import Spinner from "../components/Spinner";
import Card from "../components/Card";
import NoFound from "../components/NoFound";
import Pagination from "../components/Pagination";

const newBaseUrl = import.meta.env.VITE_newBaseUrl;

function Blog() {
  const [blog, setBlog] = useState(null);
  const [relatedBlogs, setRelatedBlogs] = useState([]);

  const { loading, setLoading } = useContext(AppContext);

  const location = useLocation();
  const navigate = useNavigate();

  const blogId = location.pathname.split("/").at(-1);

  const fetchRelatedBlogs = async () => {
    setLoading(true);
    let url = `${newBaseUrl}get-blog?blogId=${blogId}`;
    try {
      const res = await axios.get(url);
      const data = res.data;
      setBlog(data.blog);
      setRelatedBlogs(data.relatedBlogs);
    } catch (err) {
      console.log("Error :", err);
      toast.error("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (blogId) {
      fetchRelatedBlogs();
    }
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-blue-50">
      <Header />
      <div className="max-w-3xl mx-auto px-4 py-6 flex flex-col gap-4">
        <button
          onClick={() => navigate(-1)}
          className="px-3 py-1 w-fit rounded-full border border-blue-500 text-blue-600 font-medium bg-blue-50 hover:bg-blue-600 hover:text-white transition-all duration-200"
        >
          Back
        </button>

        <div className="mt-4">
          {loading ? (
            <Spinner />
          ) : blog ? (
            <div className="flex flex-col gap-6">
              <Card post={blog} />
              {relatedBlogs.length > 0 && (
                <h2 className="text-lg md:text-xl font-bold text-gray-800 tracking-wide">
                  Related Blogs
                </h2>
              )}
              <div className="flex flex-col gap-4">
                {relatedBlogs.map((post) => (
                  <div key={post.id}>
                    <Card post={post} />
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <NoFound
              title="No Blog Found"
              desc="Content related to the blog is not present because blog is not available."
            />
          )}
        </div>
      </div>
      <Pagination />
    </div>
  );
}

export default Blog;
