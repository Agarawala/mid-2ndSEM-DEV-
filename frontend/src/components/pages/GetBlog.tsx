//url : http://localhost:3000/blog/1

// getallblogs :

export default function GetBlog({ title, content, author }) {
  return (
    <div>
      <div
        style={{ height: "300px", width: "300px", border: "3px solid black" , margin : "30px", padding: "10px"}}
      >
        <div>title : {title}</div>
        <div>content : {content}</div>
        <div>author : {author}</div>
      </div>
    </div>
  );
}