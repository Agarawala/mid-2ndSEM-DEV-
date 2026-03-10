//url : http://localhost:3000/

import { apiClient } from "@/lib/axios-instance";
import React, { useEffect, useState } from "react";
import GetBlog from "./GetBlog";

export default function Home() {
  const [blogs, setBlogs] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    async function fn() {
      try {
        const response = await apiClient.get("/blogs/getallBlog");
        setBlogs(response.data.message);
      } catch {
        setErrorMessage("failed");
      } finally {
        setIsLoading(false);
      }
    }
    // fn();
  }, []);

  return (
    <div>
      {isLoading == false? (
        <div>loading...</div>
      ) : (
        blogs.map((blog) => {
          return (
            <div>
              <GetBlog title = {blog.title}  content = {blog.content} author= {blog.author}></GetBlog>
            </div>
          );
        })
      )}
    </div>
  );
}
