// src/pages/ProductDetail.jsx
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getProductById } from "../services/serviceAPI";
import useGlobalReducer from "../hooks/useGlobalReducer";


export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const {store, dispatch} = useGlobalReducer()

  const [product, setProduct] = useState(null);

  const getProductData = async () => {
    const productData = await getProductById(id)
    setProduct(productData)
  }

  useEffect(() => {
    getProductData()
  }, [id]);

  if (!product) {
    return (
      <div className="container py-4">
        <span className="badge text-bg-secondary">Cargando...</span>
      </div>
    );
  }

  const onAddToCart = () => {
    dispatch({ type: "add_to_cart", payload: product });
  };

  return (
    <div className="container py-4">
      <button className="btn btn-link p-0 mb-3" onClick={() => navigate("/")}>
        ← Volver
      </button>

      <div className="card shadow-sm">
        <div className="row g-0">
          <div className="col-md-4 p-3 d-flex justify-content-center align-items-center">
            <img
              src={product.image}
              alt={product.title}
              className="img-fluid"
              style={{ maxHeight: 260, objectFit: "contain" }}
            />
          </div>

          <div className="col-md-8">
            <div className="card-body">
              <h1 className="h4">{product.title}</h1>
              <p className="fw-bold mb-2">${product.price}</p>

              <p className="mb-2">
                <span className="badge text-bg-light">{product.category}</span>
              </p>

              <p className="text-muted">{product.description}</p>

              <div className="d-flex gap-2 mt-3">
                <button className="btn btn-primary" onClick={onAddToCart}>
                  Agregar al carrito
                </button>
                <button className="btn btn-outline-secondary" onClick={() => navigate("/")}>
                  Home
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
