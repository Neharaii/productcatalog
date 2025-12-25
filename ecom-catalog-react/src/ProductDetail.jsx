import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:8083/api/products/${id}`)
      .then(res => res.json())
      .then(data => setProduct(data))
      .catch(err => console.error(err));
  }, [id]);

  if (!product) return <p>Loading....</p>;

  return (
    <div className="container">
      <h2>{product.name}</h2>
      <img src={product.imageUrl || "https://placehold.co/600x400"} alt={product.name} />
      <p>{product.description}</p>
      <p><strong>₹{product.price}</strong></p>
      <p>Category: {product.category?.name}</p>
    </div>
  );

};

export default ProductDetail;
