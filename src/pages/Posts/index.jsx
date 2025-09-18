import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import styles from "./Posts.module.scss";
function Posts() {
  const [params, setParams] = useSearchParams();
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(params.get("page") ?? 1);
  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/posts?_limit=10&_page=${page}`)
      .then((res) => res.json())
      .then((posts) => {
        setPosts(posts);
      });
  }, [page]);
  useEffect(() => {
    setParams({page});
  }, [page, setParams]);

  return (
    <div className={styles.postsRoot}>
      <h1 className={styles.pageTitle}>Posts</h1>
      <p className={styles.pageIntro}>Lorem ipsum dolor sit amet.   </p>
      <ul className={styles.cardGrid}>
        {posts.map((post) => (
          <li key={post.id} className={styles.postCard}>
            <h3 className={styles.postTitle}>{post.id}.{post.title}</h3>
            <p className={styles.postBody}>{post.body}</p>
            <Link className={styles.postLink} to={`/posts/${post.id}`}>
              Detail
            </Link>
          </li>
        ))}
      </ul>
      <div className={styles.Pagination}>
        <h2 className={styles.pagiTitle}>Pagination</h2>
        <ul style={{ display: "flex", gap: "2px", }}>
          {Array(10)
            .fill()
            .map((_, index) => {
              const pageNum = index + 1;
              const isActive = page === pageNum;
              return (
                <li
                  key={index}
                  style={{
                    border: "1px solid black",
                    padding: "2px 4px",
                    borderRadius: "3px",
                    color: isActive ? "#fff" : "#0b0808ff",
                    background: isActive ? "#0b0909ff" : "#fff",
                  }}
                  onClick={() => setPage(index + 1)}
                >
                  {index + 1}
                </li>
              );
            })}
        </ul>
      </div>
    </div>
  );
}
export default Posts;
