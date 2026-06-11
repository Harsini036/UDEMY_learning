/* import { useDispatch } from "react-redux";
import { addItem } from "../cart/cartSlice";

function BottomCourse({ course }) {
  const dispatch = useDispatch();
  const {
    name,
    src,
    actual_price,
    bestseller,
    Author,
    Rating,
    duration,
    lecture,
    level,
    Price,
  } = course;

  function handleAddToCart() {
    console.log(name);
    const newItem = {
      name,
      src,
      Author,
      Rating,
      level,
      Price,
    };
    //console.log(newItem);
    dispatch(addItem(newItem));
  }
  return (
    <div className="course-container" key={name}>
      <img src={`images/categories/${src}`} alt="" />
      <div className="content">
        {bestseller ? <span className="best-seller">Best Seller</span> : null}
        <p className="name">{name}</p>
        <p className="author">{Author}</p>
        <p className="rating">{Rating}</p>

        <div className="flex">
          <p className="duration">{duration}</p>
          <p className="duration">{lecture} Lectures</p>
          <p className="duration">{level}</p>
        </div>
       

        <span>
          <button className="cart-btn" onClick={handleAddToCart}>
            Add to Cart
          </button>
        </span>
      </div>
      <div className="flex">
        <p className="actual">Rs.{actual_price}</p>
        <p className="discount">Rs.{Price}</p>
      </div>
    </div>
  );
} */

import { useDispatch, useSelector } from "react-redux";
import { addItem, getCurrentQuantityById } from "../cart/cartSlice";

function BottomCourse({ course }) {
  const dispatch = useDispatch();
  const {
    name,
    Author,
    Rating,
    src,
    Price,
    level,
    actual_price,
    duration,
    lecture,
    bestseller,
  } = course;
  const currentQuantity = useSelector(getCurrentQuantityById(name));
  const isInCart = currentQuantity > 0;

  function handleAddToCart() {
    //console.log(name);
    const newItem = {
      name,
      Author,
      Price,
      level,
      src,
      Rating,
    };
    dispatch(addItem(newItem));
    /* notify(); */
  }
  return (
    <div className="course-container" key={name}>
      <img src={`images/categories/${src}`} alt="" />
      <div className="content">
        {bestseller ? <span className="best-seller">Best Seller</span> : null}
        <p className="name">{name}</p>
        <p className="author">{Author}</p>
        <p className="rating">{Rating}</p>

        <div className="flex">
          <p className="duration">{duration} hrs</p>
          <p className="duration">{lecture} Lectures</p>
          <p className="duration">{level}</p>
        </div>

        {!isInCart && (
          <span>
            <button className="cart-btn" onClick={handleAddToCart}>
              Add to Cart
            </button>
          </span>
        )}
      </div>
      <div className="flex">
        <p className="actual">Rs.{actual_price}</p>
        <p className="discount">Rs.{Price}</p>
      </div>
    </div>
  );
}

export default BottomCourse;
