import './View.css';
import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { db } from '../../Firebase/config';

import { getDoc, doc, } from 'firebase/firestore';
function View() {
  const { productId } = useParams();
  const [seller, setSeller] = useState('');

  const [products, setProducts] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const productRef = doc(
          db,
          'products',
          productId
        )
        const productSnapshort = await getDoc(productRef);
        if (productSnapshort.exists()) {
          const productData = ({
            id: productSnapshort.id,
            ...productSnapshort.data()
          })

          setProducts(productData);

          const sellerRef = doc(db, 'users', productData.userId);
          const userInfo = await getDoc(sellerRef);


          setSeller({
            id: userInfo.id,
            ...userInfo.data()
          })


        } else {
          console.log("Product doesn't exist");
        }
      } catch (error) {
        console.log("Internal Server Error", error.message);
      }
    }

    fetchProducts()
  }, [productId])



  return (
    <div className="viewParentDiv">
      <div className="imageShowDiv">
        <img
          src={products?.imageUrl} alt=""
        />
      </div>
      <div className="rightSection">
        <div className="productDetails">
          <p>₹{products?.price} </p>
          <span>{products?.title}</span>
          <p>{products?.category}</p>
          <span>{products?.createdAt?.toDate().toLocaleDateString()}</span>
        </div>
        <div className="contactDetails">
          <p>Seller details</p>
          <p>{seller?.name}</p>
          <p>{seller?.phone}</p>
        </div>
      </div>
    </div>
  );
}
export default View;
