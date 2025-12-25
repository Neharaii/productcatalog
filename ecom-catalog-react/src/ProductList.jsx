import { Link } from 'react-router-dom';
import './ProductList.css';

const ProductList = ({ products, addToCart }) => {
  return (
    <div className="row g-4">
      {products.map(product => (
        <div key={product.id} className="col-sm-6 col-md-4 col-lg-3">
          <div className="card product-card h-100">

            <Link to={`/product/${product.id}`} className="text-decoration-none">
              <img
                src={product.imageUrl}
                alt={product.name}
                className="card-img-top product-img"
              />
            </Link>

            <div className="card-body d-flex flex-column">
              <h6 className="card-title">{product.name}</h6>

              <p className="card-text text-muted small">
                {product.description}
              </p>

              <div className="mt-auto">
                <p className="fw-bold mb-2">₹{product.price}</p>
                <button
                  className="btn btn-primary w-100"
                  onClick={() => addToCart(product)}
                >
                  Add to Cart
                </button>
              </div>
            </div>

          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductList;
