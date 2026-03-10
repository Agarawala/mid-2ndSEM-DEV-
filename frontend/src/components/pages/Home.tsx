//url : http://localhost:3000/

import { apiClient } from "@/lib/axios-instance";
import React, { useEffect, useState } from "react";
import GetBlog from "./GetBlog";
import {  useNavigate } from "react-router-dom";
import { Button } from "../ui/button";

export default function Home() {
  const navigate = useNavigate();
  const [blogs, setBlogs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    async function fn() {
      try {
        const response = await apiClient.get("/blogs/getallBlog");
        console.log(response.data);
        setBlogs(response.data.message);
      } catch {
        setErrorMessage("failed");
      } finally {
        setIsLoading(true);
      }
      setIsLoading(false);
    }
    fn();
  }, []);

  return (
    <div>
      <div>
        <Button
          onClick={() => {
            navigate("/create");
          }}
        >create post</Button>
      </div>
      {isLoading == true ? (
        <div>loading...</div>
      ) : (
        blogs.map((blog) => {
          return (
            <div>
              <GetBlog
                title={blog.title}
                content={blog.Content}
                author={blog.author}
              ></GetBlog>
            </div>
          );
        })
      )}
    </div>
  );
}
