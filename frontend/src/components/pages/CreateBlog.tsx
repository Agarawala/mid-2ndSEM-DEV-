// url : http://localhost:3000/Create

import { apiClient } from "@/lib/axios-instance";
import React, { useState } from "react";

export default function CreateBlog() {
  const [title, settitle] = useState("");
  const [content, setContent] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  async function handleClick() {
    setIsLoading(true);
    setErrorMessage("");

    try {
      await apiClient.post("/blogs/createBlog", {
        title,
        content,
      });
    } catch {
      setErrorMessage("failed");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section className="mx-auto max-w-md space-y-4">
      <h1 className="text-2xl font-semibold">ADD BLOG</h1>

      <input
        type="title"
        value={title}
        onChange={(event) => settitle(event.target.value)}
        placeholder="Title"
        className="w-full rounded border p-2"
      />

      <input
        type="content"
        value={content}
        onChange={(event) => setContent(event.target.value)}
        placeholder="Content"
        className="w-full rounded border p-2"
      />
      <input
        type= "file"
        // value={}
        // onChange={(event) => setContent(event.target.value)}
        placeholder="upload-image"
        className="w-full rounded border p-2"
      />
      <button
        type="button"
        onClick={handleClick}
        disabled={isLoading}
        className="rounded bg-black px-4 py-2 text-white disabled:opacity-60 cursor-pointer"
      >
        {isLoading ? "adding..." : "done"}
      </button>
      {errorMessage ? (
        <p className="text-sm text-red-600">{errorMessage}</p>
      ) : null}
    </section>
  );
}
