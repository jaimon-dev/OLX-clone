import React from 'react';
import { getDocs, collection, query, orderBy } from 'firebase/firestore';
import { db } from '../../Firebase/config';
import { useEffect, useState } from 'react';
import Heart from '../../assets/Heart';
import { useSearchParams } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import './Post.css';

function Posts() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const searchTerm = searchParams.get('search') || '';
  const [products, setProductList] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {

        const productsQuery = query(
          collection(db, 'products'),
          orderBy('createdAt', 'desc')
        )

        const snapshort = await getDocs(productsQuery);

        const productList = snapshort.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }))
        setProductList(productList)
      } catch (error) {
        console.log(error.message);
      }
    }
    fetchProducts()

  }, [])

  const filterProducts = products.filter((products) => {
    const search = searchTerm.toLowerCase();

    return (
      products.title?.toLowerCase().includes(search) ||
      products.category?.toLowerCase().includes(search) ||
      products.location?.toLowerCase().includes(search) ||
      products.description?.toLowerCase().includes(search)
    )
  })

  return (
    <div className="postParentDiv">
      <div className="moreView">

        <div className="heading">
          <span>
            {searchTerm ? `Results for ${searchTerm}` : 'Quick Menu'}</span>
          <span>View more</span>
        </div>
        {
          filterProducts.length === 0 ? (
            <div className="no-reulsts">
              <h3>No products found</h3>
              <p>Try searching for something else</p>
            </div>
          ) : (
            <div className="cards">

              {filterProducts.map((product) => (

                <div key={product.id} onClick={()=> navigate(`/product-details/${product.id}`)} className="card">

                  <div className="favorite">
                    <Heart />
                  </div>

                  <div className="image">
                    <img
                      src={product.imageUrl}
                      alt={product.title}
                    />
                  </div>

                  <div className="content">

                    <p className="rate">
                      ₹ {product.price}
                    </p>

                    <span className="kilometer">
                      {product.category}
                    </span>

                    <p className="name">
                      {product.title}
                    </p>

                  </div>

                  <div className="date">
                    <span>
                      {product.createdAt?.toDate().toLocaleDateString()}
                    </span>
                  </div>

                </div>

              ))}

            </div>
          )}

      </div>
    </div>
  );
}

export default Posts;
