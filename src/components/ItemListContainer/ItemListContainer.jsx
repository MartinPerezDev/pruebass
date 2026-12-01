import { useEffect, useState } from "react";
import ItemList from "../ItemList/ItemList"
import { useParams } from "react-router";
import Loading from "../Loading/Loading";

import "./itemlistcontainer.css";
import { db } from "../../service/firebase.js";
import { getDocs, collection, query, where } from "firebase/firestore";

const ItemListContainer = ({ greeting }) => {
  const { type } = useParams();

  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setIsLoading(true);

    const productsRef = collection(db, "products");
    const productsQuery = type
      ? query(productsRef, where("category", "==", type))
      : productsRef;

    getDocs(productsQuery)
      .then((dataDb) => {
        const data = dataDb.docs.map((productDb) => {
          return {
            id: productDb.id,
            ...productDb.data()
          }
        })
        setProducts(data);
      })
      .catch((errorMessage) => setError(errorMessage))
      .finally(() => setIsLoading(false))
  }, [type]);

  if (isLoading === true) return <Loading />

  if (error !== null) return <div>404 - {error}</div>

  return (
    <div className="item-list-container">
      <h2>{greeting} - v2</h2>
      <ItemList products={products} />
    </div>
  )

}

export default ItemListContainer