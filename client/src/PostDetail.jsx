
import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, Link } from "react-router-dom";

function PostDetail() {
  const { id } = useParams();

  const [post, setPost] = useState(null);
  const [error, setError] = useState("");

  const token = localStorage.getItem("blogToken");

  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/posts/${id}`)
      .then((response) => setPost(response.data))
      .catch(() => setError("Blog not found."));
  }, [id]);

  const handleDelete = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this blog?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(
        `http://localhost:5000/api/posts/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Blog deleted successfully!");
      window.location.href = "/";
    } catch (error) {
      alert(
        error.response?.data?.message || "Unable to delete blog."
      );
    }
  };

  if (error) return <div className="container">{error}</div>;
  if (!post) return <div className="container">Loading blog...</div>;

  const loggedInUserId = (() => {
    try {
      const payload = JSON.parse(
        atob(token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/"))
      );
      return payload.id;
    } catch {
      return null;
    }
  })();

  const authorId = post.author?._id || post.author;

  const isOwner =
    loggedInUserId && authorId &&
    loggedInUserId === authorId.toString();

  return (
    <div className="container">
      <div className="blog-card">
        {post.image && (
          <img
            src={`http://localhost:5000${post.image}`}
            alt={post.title}
            className="blog-image"
          />
        )}

        <h1>{post.title}</h1>
        <p>{post.content}</p>
        <p>Author: {post.author?.name || "Unknown Author"}</p>

        {isOwner && (
          <div className="post-actions">
            <Link to={`/edit/${post._id}`}>
              <button>Edit Blog</button>
            </Link>

            <button onClick={handleDelete}>
              Delete Blog
            </button>
          </div>
        )}

        <Link to="/">Back to Home</Link>
      </div>
    </div>
  );
}

export default PostDetail;
