import { Link } from "react-router-dom";
import "../styles/main.css";
import "../styles/scrap-notice.css";

export default function ScrapNotice({ title, message }) {
  return (
    <div className="main-title scrap-notice" role="alert">
      <h1>{title}</h1>
      <p className="description-paragraph">
        {message} Try the pre saved stars instead.
      </p>
      <div className="container">
        <Link to="/pre-saved" className="btn">
          Pre Saved Stars
        </Link>
      </div>
    </div>
  );
}
