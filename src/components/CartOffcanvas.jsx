import { useMemo } from "react";
import useGlobalReducer from "../hooks/useGlobalReducer";


export default function CartOffcanvas() {
  
  const {store, dispatch} = useGlobalReducer()

  const total = store.cart.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );

  return (
    <div className="offcanvas offcanvas-end" tabIndex="-1" id="cartOffcanvas">
      <div className="offcanvas-header">
        <h5 className="offcanvas-title">Carrito</h5>
        <button type="button" className="btn-close" data-bs-dismiss="offcanvas" />
      </div>

      <div className="offcanvas-body">
        {store.cart.length === 0 ? (
          <p>Tu carrito está vacío.</p>
        ) : (
          <>
            <div className="list-group mb-3">
              {store.cart.map((item) => (
                <div key={item.id} className="list-group-item d-flex gap-2">
                  <img
                    src={item.image}
                    alt={item.title}
                    style={{ width: 50, height: 50, objectFit: "contain" }}
                  />
                  <div className="flex-grow-1">
                    <div className="fw-semibold">{item.title}</div>
                    <div className="text-muted small">
                      ${item.price} x {item.qty}
                    </div>
                  </div>
                  <button
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => dispatch({ type: "remove_from_cart", payload: item.id })}
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>

            <div className="d-flex justify-content-between fw-bold mb-3">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>

            <button className="btn btn-success w-100" onClick={() => alert("Checkout fake")}>
              Comprar
            </button>
          </>
        )}
      </div>
    </div>
  );
}
