export default function ProductCard({ product, addToCart }) {
  return (
    <div className="card h-100 shadow-sm">
      <img
        src={product.image}
        className="card-img-top"
        alt={product.name}
        style={{
          height: "200px",
          objectFit: "cover",
        }}
      />

      <div className="card-body d-flex flex-column">
        <h5>{product.name}</h5>

        <p className="text-success fw-bold">
          ₹{product.price}
        </p>

        <button
          className="btn btn-success mt-auto"
          onClick={() => addToCart(product)}
        >
          Add To Cart
        </button>
      </div>
    </div>
  );
}