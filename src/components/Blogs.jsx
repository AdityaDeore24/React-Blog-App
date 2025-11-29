import React, { useContext } from "react";
import { AppContext } from "../Context/AppContext";
import Spinner from "./Spinner";
import Card from "./Card";
import NoFound from "./NoFound";
function Blogs() {
  const { loading, posts } = useContext(AppContext);
  return (
    <div className="w-full flex justify-center mt-5 mb-27">
      {" "}
      {loading ? (
        <Spinner />
      ) : posts.length === 0 ? (
        <NoFound title = "No Posts Found" desc = "Posts are not available, because admin didn't added any posts or due to network issues." />
      ) : (
        <div className="flex flex-col gap-8 w-11/12 max-w-3xl">
          {" "}
          {posts.map((post) => (
            <Card key={post.id} post={post} />
          ))}{" "}
        </div>
      )}{" "}
    </div>
  );
}
export default Blogs;
