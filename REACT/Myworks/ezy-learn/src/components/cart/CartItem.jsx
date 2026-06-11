import DeleteItem from "./DeleteItem";

function CartItem({ item }) {
  const { Price, name, Author, src, level, Rating } = item;
  /*const currentQuantity = useSelector(getCurrentQuantityById(pizzaId));*/
  //console.log(Author);

  return (
    <li className="cartItem">
      <div className="inner1">
        <img src={`images/categories/${src}`} alt={src} />
      </div>

      <div className="inner1">
        <p className="name">{name}</p>
        <p className="author">{Author}</p>
        <p className="author">{level}</p>
        <p className="rating">{Rating}</p>
        <p className="name">Rs.{Price}</p>
      </div>

      <DeleteItem id={name} />
    </li>
  );
}

export default CartItem;
