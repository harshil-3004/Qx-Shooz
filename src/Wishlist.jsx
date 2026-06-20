import React, { useEffect } from 'react'
import './Wishlist.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import { Link } from 'react-router-dom'

const Wishlist = ({ wishlist, addToCart, cartOpen, toggleWishlist, handleProductClick, ...cartProps }) => {
  
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);

  return (
    <>
      <Navbar 
        wishlist={wishlist}
        cartOpen={cartOpen}
        {...cartProps} 
      />
    
    <div className="wishlist-top">
      <div className="wishlist-top-container">
          <p><Link className='home' to="/"> Home</Link> / <span> Wishlist</span></p>
      </div>
    </div>

    <div className="wishlist-content">
      <div className="wishlist-content-container">
        <h2>Wishlist</h2>
        <div className="wishlist-main-container">
          {wishlist.length === 0 ? (
            <div className="empty-wishlist">
              <span>There are no products in your wishlist!</span>
            </div>
          ) : 
          <div className="wishlist-container">
            {wishlist.map((item) => (
              <div className="wishlist-item" key={item.id}>
                <div className="wishlist-item-img">
                  <Link to="/products" onClick={() => handleProductClick(item)}>
                    <img src={item.main_img || item.img} alt={item.p_name} />
                  </Link>
                </div>
                <div className="wishlist-item-des">
                  <Link to="/products" onClick={() => handleProductClick(item)}>{item.p_name}</Link>
                  <p>${item.price.toFixed(2)}</p>
                  <button onClick={() => toggleWishlist(item)}>Remove</button>
                </div>
              </div>
            ))}
          </div>}
        </div>
      </div>
    </div>

    <Footer />
    </>
  )
}

export default Wishlist