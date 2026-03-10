//url : http://localhost:3000/blog/1

// getallblogs :

export default function GetBlog({ title, content, author }) {
  return (
    <div>
      <div
        style={{ height: "300px", width: "300px", border: "3px solid black" }}
      >
        <div>{title}</div>
        <div>{content}</div>
        <div>{author}</div>
      </div>
    </div>
  );
}