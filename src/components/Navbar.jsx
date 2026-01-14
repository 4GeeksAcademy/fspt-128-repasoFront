import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";

export const Navbar = () => {

	const { store } = useGlobalReducer();

	
	const cartCount = store.cart.reduce((acc, item) => acc + item.qty, 0);

	
	const [bump, setBump] = useState(false);

	useEffect(() => {
		if (cartCount === 0) return;

		setBump(true);
		const t = setTimeout(() => setBump(false), 250);
		return () => clearTimeout(t);
	}, [cartCount]);

	return (
		<nav className="navbar navbar-light bg-light">
			<div className="container">
				<Link to="/">
					<span className="navbar-brand mb-0 h1">React Boilerplate</span>
				</Link>
				<div className="ml-auto">
					<button
						className={`btn btn-outline-primary position-relative ${bump ? "cart-bump" : ""}`}
						type="button"
						data-bs-toggle="offcanvas"
						data-bs-target="#cartOffcanvas"
					>
						<i className="fa-solid fa-cart-shopping"></i> Carrito

						{cartCount > 0 && (
							<span className="position-absolute top-0 start-100 translate-middle badge rounded-pill text-bg-danger">
								{cartCount}
							</span>
						)}
					</button>
				</div>
			</div>
		</nav>
	);
};