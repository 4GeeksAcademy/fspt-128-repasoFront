import { useEffect, useState } from "react";
import rigoImageUrl from "../assets/img/rigo-baby.jpg";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import { getProducts } from "../services/serviceAPI.js";
import { ProductCard } from "../components/ProductsCard.jsx";

export const Home = () => {

	const { store, dispatch } = useGlobalReducer()

	const [loading, setLoading] = useState(false)

	const getData = async () => {
		const productsData = await getProducts()
		dispatch({ type: "set_products", payload: productsData })
		setLoading(false)
	}

	useEffect(() => {
		if (store.products?.length) return

		setLoading(true)

		getData()

	})

	return (
		<div className="container py-4">
			<div className="d-flex align-items-center justify-content-between mb-3">
				<h1 className="h3 m-0">Productos</h1>
				{loading && <span className="badge text-bg-secondary">Cargando...</span>}
			</div>

			<div className="row g-3">
				{store.products?.map((p) => (
					<div className="col-12 col-sm-6 col-md-4 col-lg-3" key={p.id}>
						<ProductCard product={p} />
					</div>
				))}
			</div>
		</div>
	);
}; 