import React from "react";
import { NavLink } from "react-router-dom";

function Card({ post }) {
  return (
    <div
      key={post.id}
      className="bg-white shadow-md rounded-2xl p-4 hover:shadow-lg transition duration-300 w-full flex flex-col"
    >
      <h2 className="text-base font-semibold text-gray-900 mb-1 hover:underline">
        <NavLink to={`/blog/${post.id}`} >{post.title}</NavLink>
      </h2>
      <p className="text-xs text-gray-500 mb-1">
        By{" "}
        <span className="font-medium text-indigo-600 italic">
          {post.author}
        </span>{" "}
        on <span className="font-medium text-indigo-600 hover:underline"><NavLink to={`/category/${post.category.replaceAll(" ","-")}`} >{post.category}</NavLink></span>
      </p>
      <p className="text-[10px] text-gray-400 mb-1">Posted on {post.date}</p>
      <p className="text-gray-700 text-sm mb-2 leading-relaxed">
        {post.content}
      </p>
      <div className="flex flex-wrap gap-1 mt-auto">
        {post.tags.map((tag, index) => (
          <span
            key={index}
            className="bg-indigo-100 text-indigo-600 px-2 py-0.5 rounded-full text-[10px] font-medium transition-all duration-300 ease-in-out hover:bg-indigo-600 hover:text-white hover:scale-105 hover:shadow-md"
          >
            <NavLink to={`/tag/${tag.replaceAll(" ","-")}`} >#{tag}</NavLink>
          </span>
        ))}
      </div>
    </div>
  );
}

export default Card;
