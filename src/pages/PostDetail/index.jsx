import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import styles from "./PostDetail.module.scss";
function PostDetail() {
  const param = useParams();
  const [post, setPost] = useState(null);
  const navigate = useNavigate();
  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/posts/${param.id}`)
      .then((res) => {
        if (!res.ok) {
          navigate("/posts");
        }
        return res.json();
      })
      .then((post) => setPost(post));
  }, []);
  if (!post) return <h1>Loading...</h1>;
  return (
    <div className={styles.detailRoot}>
      <div className={styles.areaContent}>
        <h1 className={styles.pageTitle}>{post.title}</h1>
        <p className={styles.pageBody}>{post.body}</p>
        <p className={styles.pageDesc}>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Soluta velit
          non cupiditate, eius inventore officia magni, consectetur doloremque
          fugiat animi dolor vitae voluptatem dolorem enim illo repudiandae,
          neque fugit distinctio vel ut. Accusantium recusandae reprehenderit
          modi, minima quia, corrupti enim quibusdam voluptatibus quam, aliquid
          accusamus. Exercitationem quaerat doloremque reiciendis dolore vitae
          aperiam dolorem provident qui quo, esse quisquam soluta recusandae id
          dicta ab excepturi laborum voluptatum earum aliquam iure. Enim animi
          asperiores deserunt esse, amet nobis voluptates optio ad non.
          Voluptate expedita dicta impedit nobis, debitis, iure odio error
          itaque illum eum excepturi explicabo, culpa saepe laboriosam cum ipsam
          sunt.
        </p>
        <Link to={"/posts"} className={styles.backBtn}>
          Back
        </Link>
      </div>
    </div>
  );
}
export default PostDetail;
