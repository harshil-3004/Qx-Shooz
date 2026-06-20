import React, { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import { Link } from 'react-router-dom'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import Demo from './assets/demo.png'
import PaymentImg from './assets/payment.png'
import 'swiper/css';
import 'swiper/css/navigation';
import './Cart.css'

const Cart = ({ cart, wishlist, increaseQuantity, decreaseQuantity, removeItem, handleProductClick, ...cartProps }) => {

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);

  const cartTotal = cart.reduce((total, item) => {
    return total + (item.price * item.quantity);
  }, 0);

  const locationData = {
    "United States": ["Alabama", "Alaska", "Arizona", "California", "Florida", "New York", "Texas"],
    "Canada": ["Alberta", "British Columbia", "Manitoba", "Ontario", "Quebec"],
    "United Kingdom": ["England", "Scotland", "Wales", "Northern Ireland"]
  };

  const [selectedCountry, setSelectedCountry] = useState("United States");
  const [selectedProvince, setSelectedProvince] = useState("");

  const handleCountryChange = (e) => {
    setSelectedCountry(e.target.value);
    setSelectedProvince(e.target.value);
  };

  const selectStyle = {
  width: '100%',
  padding: '12px',
  border: '1px solid #dee2e6',
  borderRadius: '4px',
  fontSize: '16px',
  appearance: 'auto',
  backgroundColor: 'white'
};

  const you_may_like = [
    { id: 1,
      img: Demo,
      p_name: "Example Product Title",
      price: "19.99"
    },
    { id: 2,
      img: Demo,
      p_name: "Example Product Title",
      price: "19.99"
    },
    { id: 3,
      img: Demo,
      p_name: "Example Product Title",
      price: "19.99"
    },
    { id: 4,
      img: Demo,
      p_name: "Example Product Title",
      price: "19.99"
    },
    { id: 5,
      img: Demo,
      p_name: "Example Product Title",
      price: "19.99"
    },
    { id: 6,
      img: Demo,
      p_name: "Example Product Title",
      price: "19.99"
    },
    { id: 7,
      img: Demo,
      p_name: "Example Product Title",
      price: "19.99"
    },
    { id: 8,
      img: Demo,
      p_name: "Example Product Title",
      price: "19.99"
    }
  ];

  return (
    <>
      <Navbar 
        wishlist={wishlist}
        cart={cart}
        {...cartProps} 
      />
      
      {cart.length === 0 ? (
      <div className="empty-cart">
        <div className="empty-cart-container">
          <div className="yourcart">
            <h2>Your Cart</h2>
            <p>No products in your cart.</p>
          </div>
          <div className="continue-shopping">
            <Link to='/'>Continue Shopping</Link>
          </div>
        </div>
      </div>) :
      (
        <div className="cart-top">
          <div className="cart-top-container">
            <h2>Your Cart</h2>
          </div>

          <div className="main-cart">
            <div className="main-cart-container">
              <table className="main-cart-table">
                <thead className="main-cart-header">
                  <tr>
                    <th>Product</th>
                    <th>Quantity</th>
                    <th>Total</th>
                  </tr>
                </thead>
                <tbody className="main-cart-body">
                  {cart.map((item) => (
                    <tr className="main-cart-item" key={item.id}>
                      <td className="main-cart-item-info">
                        <div className="main-cart-item-img">
                          <Link to="/products" onClick={() => handleProductClick(item)}><img src={item.main_img} alt={item.p_name} /></Link>
                        </div>
                        <div className="main-cart-item-des">
                          <Link to="/products" onClick={() => handleProductClick(item)}>{item.p_name}</Link>
                          <span>Material 1</span>
                          <p onClick={() => removeItem(item.id)}>Remove</p>
                        </div>
                      </td>
                      
                      <td className="main-cart-item-plus-minus">
                        <div className="main-cart-item-quantity">
                          <button onClick={() => decreaseQuantity(item.id)}>-</button>
                          <p>{item.quantity}</p>
                          <button onClick={() => increaseQuantity(item.id)}>+</button>
                        </div>
                      </td>
                      
                      <td className="main-cart-item-total">
                        <p>${(item.price * item.quantity).toFixed(2)}</p>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="main-cart-body-wt">
                {cart.map((item) => (
                  <div className="main-cart-item-wt" key={item.id}>
                    <div className="main-cart-item-wt-info">
                      <div className="main-cart-item-wt-img">
                        <Link to="/products" onClick={() => handleProductClick(item)}><img src={item.main_img} alt={item.p_name} /></Link>
                      </div>
                      <div className="main-cart-item-wt-des">
                        <Link to="/products" onClick={() => handleProductClick(item)}>{item.p_name}</Link>
                        <span>Material 1</span>
                        <div className="main-cart-item-wt-plus-minus">
                          <div className="main-cart-item-wt-quantity">
                            <button onClick={() => decreaseQuantity(item.id)}>-</button>
                            <p>{item.quantity}</p>
                            <button onClick={() => increaseQuantity(item.id)}>+</button>
                          </div>
                        </div>
                        <remove onClick={() => removeItem(item.id)}>Remove</remove>
                      </div>
                    </div>

                  </div>
                ))}
              </div>

              <div className="get-shipping-estimate">
                <div className="get-shipping-estimate-container">
                  <h5>Get Shipping Estimates</h5>
                  <div className="selection-menu">
                    <div className="country-select">
                      <label htmlFor='country-select'>Country</label>
                      <select 
                        id='country-select'
                        value={selectedCountry} 
                        onChange={handleCountryChange}
                      >
                        {Object.keys(locationData).map(country => (
                          <option key={country} value={country}>{country}</option>
                        ))}
                      </select>
                    </div>

                    <div className="province-select">
                      <label htmlFor='province-select'>Province</label>
                      <select 
                        id='province-select'
                        value={selectedProvince} 
                        onChange={(e) => setSelectedProvince(e.target.value)}
                      >
                        <option value="" disabled>Select Province</option>
                        {locationData[selectedCountry].map(province => (
                          <option key={province} value={province}>{province}</option>
                        ))}
                      </select>
                    </div>

                    <div className="zip-select">
                      <label htmlFor='zip-select'>Zip/Postal Code</label>
                      <input id='zip-select' type="text"/>
                    </div>
                  </div>
                  <div className="calculate-shipping">
                    <button>calculate shipping</button>
                  </div>
                </div>
              </div>
            </div>

            <div className="main-cart-side">
              <div className="main-cart-side-des">
                <div className="free-shipping">
                  <i class="fa-solid fa-box-open"></i>
                  <p>Spend $954.00 for Free Shipping</p>
                </div>
                <div className="progress-bar"></div>
                <div className="special-instruction">
                  <label htmlFor="cart-instruction">Special instruction for seller</label>
                  <textarea name="cart-instruction" id="cart-instruction"></textarea>
                </div>
                <div className="cart-coupon">
                  <h6>List Coupon</h6>
                  <div className="coupon-code-detail">
                    <p><strong>December</strong> → 20% off 14 collections</p>
                    <p><strong>Lotita</strong> → 25% off No usage limits</p>
                    <p>Coupon cide will workon checkout page</p>
                  </div>
                  <div className="coupon-input">
                    <label htmlFor="coupon-input">Coupon</label>
                    <div className="coupon-input-area">
                      <input id='coupon-input' type="text" />
                      <span>Save</span>
                    </div>
                  </div>
                </div>
                <div className="total-checkout">
                  <div className="main-cart-total">
                    <span>Total</span>
                    <p>${cartTotal.toFixed(2)}</p>
                  </div>
                  <p>Taxes and shipping calculated at checkout</p>
                  <button>Check out</button>
                  <div className="we-accept">
                    <p><small>We accept</small></p>
                    <img src={PaymentImg} alt="" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="you-may-like-swiper">
        <div className="you-may-like-swiper-container">
          <p>Recomment</p>
          <h1>You May Also Like</h1>
          <Swiper
            modules={[Navigation]}
            navigation={true}
            spaceBetween={20}
            slidesPerView={4.2}
            breakpoints={{
              320: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
              1200: { slidesPerView: 4 }
            }}
          >
            {you_may_like.map((product) => (
              <SwiperSlide key={product.id}>
                <div className="cart-product-card">
                  <img src={product.img} alt="" />
                  <div className="cart-product-card-des">
                    <span>{product.p_name}</span>
                    <p>${product.price}</p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      <Footer />
    </>
  )
}

export default Cart