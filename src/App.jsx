import { useContext, useState } from "react";
import "./App.css";
import Header from "./components/Header";
import Blogs from "./components/Blogs";
import Pagination from "./components/Pagination";
import { Route, Routes, useLocation, useSearchParams } from "react-router-dom";
import Home from "./pages/Home";
import Blog from "./pages/Blog";
import Tag from "./pages/Tag";
import Category from "./pages/Category";
import { AppContext } from "./Context/AppContext";
import { useEffect } from "react";

function App() {

  const { fetchBlogPosts } = useContext(AppContext)
  const [searchParams,setSearchParams] = useSearchParams();
  const location = useLocation();

  useEffect( ()=> {
      const page = searchParams.get("page") ?? 1;

      if(location.pathname.includes("tag"))
      {
        const tag = location.pathname.split("/").at(-1).replaceAll("-"," ");
        fetchBlogPosts(Number(page),tag);
      }
      else if(location.pathname.includes("category"))
      {
        const category = location.pathname.split("/").at(-1).replaceAll("-"," ");
        fetchBlogPosts(Number(page),null,category);
      }
      else
      {
        fetchBlogPosts(Number(page));
      }
    },[location.pathname, location.search])

  return (
    <div>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/blog/:blogId" element={<Blog/>} />
        <Route path="/tag/:tag" element={<Tag/>} />
        <Route path="/category/:category" element={<Category/>} />
      </Routes>
    </div>
  );
}

export default App;
