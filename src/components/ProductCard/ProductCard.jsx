import "./ProductCard.css";
const ProductCard = ({ product }) => {
  // console.log(product, 'hello what happend plz console the products')
  return (
    <div className="card">
      <div className="imgcontainer">
        <img src={product.image} alt="product image" />
      </div>
      <div className="text">
        <h2 className="title">{product.name}</h2>
        <p className="category">{product.category}</p>
        <h2 className="price">{product.price}</h2>
        <button>Add to Cart</button>
      </div>
    </div>
  );
};

export default ProductCard;
