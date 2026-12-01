import { useParams } from "react-router";
import ItemDetail from "../ItemDetail/ItemDetail";
import { useEffect, useState } from "react";
import Loading from "../Loading/Loading";
import { db } from "../../service/firebase.js";
import { getDoc, doc } from "firebase/firestore";

const ItemDetailContainer = () => {
  const { id } = useParams();

  const [product, setProduct] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const productRef = doc(db, "products", id);
    getDoc(productRef)
      .then((dataDb) => {
        if (dataDb.data()) {
          setProduct({ id: dataDb.id, ...dataDb.data() })
        } else {
          setError('Error al obtener el producto')
        }
      })
      .catch((errorMessage) => setError(errorMessage))
      .finally(() => setIsLoading(false));
  }, [id]);

  if (isLoading === true) return <Loading />

  if (error !== null) return <div>404 - {error}</div>

  return (
    <ItemDetail product={product} />
  )
}

export default ItemDetailContainer