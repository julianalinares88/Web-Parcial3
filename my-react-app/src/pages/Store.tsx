import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import type { RootState } from "../redux/store";
import { saveProducts, deleteProduct } from "../redux/slice/ProductsSlice";

const Store = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const userType = useSelector((state: RootState) => state.role.userType);
  

  const products = useSelector(
    (state: RootState) => state.product.products
  );
  console.log(products)

  useEffect(() => {
    const getProducts = async () => {
      try {
        const datos = await fetch(
          "https://fakestoreapi.com/products?limit=20"
        ).then((res) => res.json());

        dispatch(saveProducts(datos.results));
      } catch (error) {
        console.log(error);
      }
    };
      getProducts();
    
  }, [dispatch]); 


  return (
    <>

      {userType === "manager" && (
        <button onClick={() => navigate("/create")}>Crear Producto</button>
      )}

      {products.map((product) => (
        <div key={product.id}>
            <img src={product.image} alt={product.title} />
            <h2>Title: {product.title}</h2>
            <h2>Price: {product.price}</h2>
            <h2>Description: {product.description}</h2>
            <h2>Category: {product.category}</h2>

          

          {userType === "manager" && (
            <>
              <button onClick={() => dispatch(deleteProduct(product.id))}>
                Eliminar
              </button>
            </>
          )}
        </div>
      ))}
    </>
  );
};

export default Store;