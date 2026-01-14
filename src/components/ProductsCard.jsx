import { Link, useNavigate } from "react-router-dom"
import useGlobalReducer from "../hooks/useGlobalReducer"

export const ProductCard = ({product}) => {

    const navigate = useNavigate()

    const { store, dispatch } = useGlobalReducer()

    const onAddToCart = () => {
        dispatch({ type: "add_to_cart", payload: product })
    }

    return (
        <div className="card h-100 shadow-sm d-flex flex-column">
      <Link
        to={`/product/${product.id}`}
        className="text-decoration-none text-dark"
      >
        <div className="p-3 d-flex justify-content-center align-items-center product-img">
          <img
            src={product.image}
            alt={product.title}
            className="img-fluid"
            style={{ maxHeight: 160, objectFit: "contain" }}
          />
        </div>

        {/* Body que crece */}
        <div className="card-body">
          <h2 className="h6 card-title product-title mb-2">
            {product.title}
          </h2>

          <p className="fw-bold mb-0">${product.price}</p>
        </div>
      </Link>

      {/* Footer pegado abajo */}
      <div className="card-footer bg-white border-0 mt-auto pt-0">
        <div className="d-flex gap-2">
          <button
            className="btn btn-outline-primary btn-sm w-50"
            onClick={() => navigate(`/product/${product.id}`)}
          >
            Ver
          </button>
          <button
            className="btn btn-primary btn-sm w-50"
            onClick={onAddToCart}
          >
            Agregar
          </button>
        </div>
      </div>
    </div>

    )
}