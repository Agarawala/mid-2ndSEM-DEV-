//url : http://localhost:3000/

import { apiClient } from "@/lib/axios-instance";
import React, { useEffect, useState } from "react";
import GetBlog from "./GetBlog";
import { useNavigate } from "react-router-dom";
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

  if (isLoading) {
    return <div>loading...</div>;
  }

  return (
    <div>
      {/* {isLoading == true && <div>loading...</div>} */}

      <nav
        style={{
          height: "50px",
          width: "100%",
          border: "2px solid black",
          // position: "fixed",
        }}
      ></nav>
      <div style={{ display: "flex" }}>
        <div
          style={{
            width: "200px",
            height: "100vh",
            border: "2px solid black",
            // position: "fixed",
          }}
        >
          sidebar
        </div>
        <div style={{ flex: 1 }}>
          <div
            style={{
              border: "2px solid black",
              display: "flex",
              justifyContent: "flex-end",
              // marginTop: "50px",
              // marginLeft: "200px",
              // padding: "10px",
            }}
          >
            <Button
              onClick={() => {
                navigate("/create");
              }}
            >
              create post
            </Button>
          </div>
          <div
            style={{
              // marginTop: "50px",
              // marginLeft: "200px",
              // padding: "10px",
            }}
          >
            {blogs.map((blog) => {
              return (
                <div>
                  <GetBlog
                    title={blog.title}
                    content={blog.Content}
                    author={blog.author}
                  ></GetBlog>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
