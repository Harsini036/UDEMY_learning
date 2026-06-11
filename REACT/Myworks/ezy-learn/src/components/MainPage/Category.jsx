import { Link } from "react-router-dom";

function Category({ name, img, id, category }) {
  return (
    <div className="category">
      <Link to={`/${category}-courses`}>
        <img src={`images/categories/${img}`} alt="" />{" "}
      </Link>
      <p>{name}</p>
    </div>
  );
}

export default Category;
