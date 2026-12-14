
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
} from "react-router-dom";

import { useEffect, useState } from "react";
import axios from "axios";

import Login from "./Login";
import Register from "./Register";
import CreatePost from "./CreatePost";
import PostDetail from "./PostDetail";
import EditPost from "./EditPost";

import "./App.css";

function Home() {
  const [posts, setPosts] = useState([]);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Search Debounce: Wait 500ms after typing stops
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1);
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  // Fetch blogs when search or page changes
  useEffect(() => {
    fetchPosts();
  }, [debouncedSearch, page]);

  const fetchPosts = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await axios.get(
        "http://localhost:5000/api/posts",
        {
          params: {
            search: debouncedSearch,
            page: page,
            limit: 5,
          },
        }
      );

      setPosts(response.data.posts);
      setTotalPages(response.data.totalPages);
    } catch (error) {
      setError("Unable to load blogs.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="container">

      {/* Welcome Section */}
      <div className="welcome">
        <h1>Welcome to My Blog App</h1>
        <p>Share your thoughts, stories and ideas.</p>
      </div>

      {/* Search Section */}
      <div className="search-section">
        <input
          type="text"
          placeholder="Search blogs by title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Blog Section */}
      <section className="blog-section">
        <h2>Latest Blogs</h2>

        {loading && <p>Loading blogs...</p>}

        {error && <p>{error}</p>}

        {!loading && !error && posts.length === 0 && (
          <div className="blog-card">
            <h3>No Blogs Found</h3>
            <p>Try searching with another title.</p>
          </div>
        )}

        {!loading && posts.map((post) => (
          <Link
            to={`/post/${post._id}`}
            key={post._id}
            className="post-link"
          >
            <div className="blog-card">

              {post.image && (
                <img
                  src={`http://localhost:5000${post.image}`}
                  alt={post.title}
                  className="blog-image"
                />
              )}

              <h3>{post.title}</h3>

              <p>{post.content}</p>

              <small>
                By: {post.author?.name || "Unknown Author"}
              </small>

            </div>
          </Link>
        ))}

        {/* Pagination */}
        {!loading && totalPages > 1 && (
          <div className="pagination">

            <button
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
            >
              Previous
            </button>

            <span>
              Page {page} of {totalPages}
            </span>

            <button
              disabled={page === totalPages}
              onClick={() => setPage(page + 1)}
            >
              Next
            </button>

          </div>
        )}
      </section>
    </main>
  );
}

function App() {
  const token = localStorage.getItem("blogToken");

  return (
    <BrowserRouter>
      <div className="app">

        {/* Navbar */}
        <nav className="navbar">
          <Link to="/" className="logo">
            MyBlog
          </Link>

          <div>
            <Link to="/">Home</Link>

            {token ? (
              <>
                <Link to="/create">Create Blog</Link>

                <Link
                  to="/"
                  onClick={() => {
                    localStorage.removeItem("blogToken");
                  }}
                >
                  Logout
                </Link>
              </>
            ) : (
              <>
                <Link to="/login">Login</Link>
                <Link to="/register">Register</Link>
              </>
            )}
          </div>
        </nav>

        {/* Routes */}
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/login" element={<Login />} />

          <Route path="/register" element={<Register />} />

          <Route path="/create" element={<CreatePost />} />

          <Route path="/post/:id" element={<PostDetail />} />

          <Route path="/edit/:id" element={<EditPost />} />
        </Routes>

      </div>
    </BrowserRouter>
  );
}

export default App;
