import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Home from '../Home.jsx';
import './Navbar.css';

const Navbar = ({
  wishlist = [],
  cart = [],
  increaseQuantity = () => { },
  decreaseQuantity = () => { },
  removeItem = () => { },
  isCart = false,
  cartOpen = () => { }
}) => {

  const [prevScrollPos, setPrevScrollPos] = useState(0);
  const [visible, setVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);

  const [isOpen, setIsopen] = useState(false);

  const toggleOpen = () => {
    setIsopen(!isOpen)
  }

  const [isSearch, setIssearch] = useState(false);

  const searchBOx = () => {
    setIssearch(!isSearch)
  }

  const cartTotal = cart.reduce((total, item) => {
    return total + (item.price * item.quantity);
  }, 0);

  const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollPos = window.scrollY;

      if (currentScrollPos > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      setVisible(prevScrollPos > currentScrollPos || currentScrollPos < 50);
      setPrevScrollPos(currentScrollPos);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [prevScrollPos]);


  return (
    <>
      <nav className={`navbar ${visible ? "" : "navbar--hidden"} ${isScrolled ? "is-scrolled" : ""}`}>
        <div className="infinite-scroll">
          <div className="infinite-scroll-container">
            <div className="text-content">
              <p>Enjoy 20% off your entire order with the code SHOEFRESH20.</p>
              <p>Get 15% off your first purchase when you sign up for our newsletter.</p>
            </div>
            <div className="text-content">
              <p>Enjoy 20% off your entire order with the code SHOEFRESH20.</p>
              <p>Get 15% off your first purchase when you sign up for our newsletter.</p>
            </div>
            <div className="text-content">
              <p>Enjoy 20% off your entire order with the code SHOEFRESH20.</p>
              <p>Get 15% off your first purchase when you sign up for our newsletter.</p>
            </div>
          </div>
        </div>
        <div className="nav-top">
          <div className="nav-top-container">
            <div className="nav-top-container-left">
              <p>One Day Delivery Available</p>
            </div>
            <div className="nav-top-container-right">
              <div className="login-register">
                <a href="">Log In </a>
                /
                <a href=""> Register</a>
              </div>
              <div className="links">
                <a href=""><i className="fa-brands fa-facebook-f"></i></a>
                <a href=""><i className="fa-brands fa-twitter"></i></a>
                <a href=""><i className="fa-brands fa-instagram"></i></a>
              </div>
            </div>
          </div>
        </div>
        <div className="nav-bottom">
          <div className="nav-bottom-container">
            <div className="nav-pre-icon">
              <button onClick={toggleOpen}><i className="fa-solid fa-bars"></i></button>
              <button onClick={searchBOx}><i className="fa-solid fa-magnifying-glass"></i></button>
            </div>
            <div className="nav-logo">
              <Link to="/">
                <img src="https://qx-shooz.myshopify.com/cdn/shop/files/logo.png?v=1731409697&width=250" alt="logo" />
              </Link>
            </div>
            <div className="link-list">
              <ul>
                <li><Link to="/">Home</Link></li>
                <li><a href="">Shop <i className="fa-solid fa-chevron-down"></i></a>
                  <div className="dropdown">
                    <div className="dropdown-container">
                      <div className="dropdown-list">
                        <ul>
                          <li><h3>Layout</h3></li>
                          <li><a href="">1. Filter SIdebar</a></li>
                          <li><a href="">2. Filter TOp</a></li>
                          <li><a href="">3. Filter Drawer</a></li>
                          <li><a href="">4. Without Filter</a></li>
                          <li><a href="">5. Collection-2 Columns</a></li>
                          <li><a href="">6. Collection-3 Columns</a></li>
                          <li><a href="">7. Collection-4 Columns</a></li>
                        </ul>
                      </div>
                      <div className="dropdown-list">
                        <ul>
                          <li><h3>Banner Image</h3></li>
                          <li><a href="">Banner No Image</a></li>
                          <li><a href="">Banner Split</a></li>
                          <li><a href="">Banner List</a></li>
                          <li><a href="">Collection List</a></li>
                          <li><a href="">Sub Collection</a></li>
                          <li><a href="">Pagination</a></li>
                          <li><a href="">Infinity</a></li>
                          <li><a href="">Load More</a></li>
                        </ul>
                      </div>
                      <div className="dropdown-list">
                        <ul>
                          <li><h3>Hover Style</h3></li>
                          <li><a href="">Hover Style 1</a></li>
                          <li><a href="">Hover Style 2</a></li>
                          <li><a href="">Hover Style 3</a></li>
                          <li><a href="">Hover Style 4</a></li>
                          <li><a href="">Hover Style 5</a></li>
                          <li><a href="">Hover Style 6</a></li>
                          <li><a href="">Hover Style 7</a></li>
                          <li><a href="">Hover Style 8</a></li>
                        </ul>
                      </div>
                      <div className="dropdown-list-img">
                        <ul>
                          <li><a href=""><div className="img"><img src="https://qx-shooz.myshopify.com/cdn/shop/collections/col-5.png?v=1731658002&width=540" alt="" /></div></a></li>
                          <li><a href=""><h3>Athletic Footware</h3></a></li>
                          <li><a href="">8Products</a></li>
                        </ul>
                      </div>
                      <div className="dropdown-list-img">
                        <ul>
                          <li><a href=""><div className="img"><img src="https://qx-shooz.myshopify.com/cdn/shop/collections/col-4.png?v=1731657987&width=540" alt="" /></div></a></li>
                          <li><a href=""><h3>Boots For Every Occation</h3></a></li>
                          <li><a href="">8Products</a></li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </li>
                <li><a href="">Product <i className="fa-solid fa-chevron-down"></i></a>
                  <div className="dropdown">
                    <div className="dropdown-container">
                      <div className="dropdown-list">
                        <ul>
                          <li><h3>Product Layouts</h3></li>
                          <li><a href="">1. Thumbnails - bottom</a></li>
                          <li><a href="">2. Thumbnails - left</a></li>
                          <li><a href="">3. Thumbnails - right</a></li>
                          <li><a href="">4. Without Thumbnails</a></li>
                          <li><a href="">5. List - stacked</a></li>
                          <li><a href="">6. List - grid</a></li>
                          <li><a href="">7. Collage - style 1</a></li>
                          <li><a href="">8. Collage - style 2</a></li>
                        </ul>
                      </div>
                      <div className="dropdown-list">
                        <ul>
                          <li><h3>Product Type</h3></li>
                          <li><a href="">Simple Product</a></li>
                          <li><a href="">Variable Product</a></li>
                          <li><a href="">With Video</a></li>
                          <li><a href="">Sold Out - Comming</a></li>
                        </ul>
                      </div>
                      <div className="dropdown-list">
                        <ul>
                          <li><h3>List Featured 1</h3></li>
                          <li><a href="">Sticky ATC</a></li>
                          <li><a href="">Frequently Bought Together</a></li>
                          <li><a href="">Cout Down</a></li>
                          <li><a href="">Cross Selling</a></li>
                          <li><a href="">Upsell Popup</a></li>
                          <li><a href="">Low Stock Alert</a></li>
                          <li><a href="">PickupStore</a></li>
                        </ul>
                      </div>
                      <div className="dropdown-list">
                        <ul>
                          <li><h3>List Featured 2</h3></li>
                          <li><a href="">Dropdown Varient</a></li>
                          <li><a href="">Swatch Varient Color</a></li>
                          <li><a href="">Swatch Varient Image</a></li>
                          <li><a href="">Varient Image Square</a></li>
                          <li><a href="">Size Guide</a></li>
                          <li><a href="">Description Accordion</a></li>
                          <li><a href="">Description Tab Center</a></li>
                        </ul>
                      </div>
                      <div className="dropdown-list-img">
                        <ul>
                          <li><a href=""><div className="img"><img src="https://qx-shooz.myshopify.com/cdn/shop/collections/col-4.png?v=1731657987&width=540" alt="" /></div></a></li>
                          <li><a href=""><h3>Boots For Every Occation</h3></a></li>
                          <li><a href="">8Products</a></li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </li>
                <li><a href="">Blog <i className="fa-solid fa-chevron-down"></i></a>
                  <div className="dropdown">
                    <div className="dropdown-container">
                      <div className="dropdown-list">
                        <ul>
                          <li><h3>List Layout</h3></li>
                          <li><a href="">List Left Sidebar</a></li>
                          <li><a href="">List Right Sidebar</a></li>
                          <li><a href="">List Item Basic</a></li>
                          <li><a href="">List Item Overlay</a></li>
                          <li><a href="">List Item Box</a></li>
                          <li><a href="">List Item Classic</a></li>
                          <li><a href="">List Item Classic Box</a></li>
                        </ul>
                      </div>
                      <div className="dropdown-list">
                        <ul>
                          <li><h3>Grid Layout</h3></li>
                          <li><a href="">Grid Left Sidebar</a></li>
                          <li><a href="">Grid Right Sidebar</a></li>
                          <li><a href="">Grid Item Basic</a></li>
                          <li><a href="">Grid Item Overlay</a></li>
                          <li><a href="">Grid Item Box</a></li>
                          <li><a href="">Grid Item Classic</a></li>
                        </ul>
                      </div>
                      <div className="dropdown-list">
                        <ul>
                          <li><h3>Article</h3></li>
                          <li><a href="">Title in Image</a></li>
                          <li><a href="">Title After Image</a></li>
                          <li><a href="">Title Before Image</a></li>
                          <li><a href="">Left Sidebar</a></li>
                          <li><a href="">Right Sidebar</a></li>
                          <li><a href="">Title Center</a></li>
                          <li><a href="">Article Video</a></li>
                        </ul>
                      </div>
                      <div className="dropdown-list-img" style={{ width: '400px' }}>
                        <ul>
                          <li><a href=""><div className="img" style={{ width: '400px' }}><img src="https://qx-shooz.myshopify.com/cdn/shop/files/filler1.png?v=1731501348&width=540" alt="" /></div></a></li>
                          <li><h3>Enjoy a 50% Price Slash</h3></li>
                          <li><a href="">Revamp Your Wardrobe at Jaw-Dropping Prices.</a></li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </li>
                <li><a href="">Pages <i className="fa-solid fa-chevron-down"></i></a>
                  <div className="dropdown-pr">
                    <div className="dropdown-container-pr">
                      <div className="dropdown-list-pr">
                        <ul>
                          <li><a href="">About Us 1</a></li>
                          <li><a href="">About Us 2</a></li>
                          <li><a href="">About Us 3</a></li>
                          <li><a href="">Contact</a></li>
                          <li><a href="">Faqs</a></li>
                          <li><a href="">LockBook</a></li>
                          <li><a href="">Size Guide</a></li>
                          <li><Link to="/wishlist">Wishlist</Link></li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </li>
                <li><div className="buy-now"><a href="">Buy Now</a><div className="new">Sale</div></div></li>
              </ul>
            </div>
            <div className="icon-list">
              <span onClick={searchBOx}><i className="fa-brands fa-sistrix"></i></span>
              <i className="fa-regular fa-user"></i>
              <div className="wishlist">
                <Link to="/wishlist">
                  <i className="fa-regular fa-heart"></i>
                  <div className="count">{wishlist.length}</div>
                </Link>
              </div>
              <div onClick={cartOpen} className="cart"><i className="fa-solid fa-bag-shopping"></i>({totalQuantity})</div>
            </div>
          </div>
        </div>
      </nav>

      {isOpen && (
        <div className="sidenav">
          <div className={`navmenu ${isOpen ? 'active' : ''}`}>
            <div className="close-btn">
              <button onClick={toggleOpen}><i className="fa-solid fa-xmark"></i></button>
            </div>
            <ul className="drawer-list">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <a href="">Shop</a>
                <button><i className="fa-solid fa-plus"></i></button>
              </li>
              <li>
                <a href="">Product</a>
                <button><i className="fa-solid fa-plus"></i></button>
              </li>
              <li>
                <a href="">Blog</a>
                <button><i className="fa-solid fa-plus"></i></button>
              </li>
              <li>
                <a href="">Pages</a>
                <button><i className="fa-solid fa-plus"></i></button>
              </li>
              <li>
                <a href="">Buy Now <div className="new">Sale</div></a>
              </li>
              <li className='login'>
                <span>Login</span>
                <span>/</span>
                <span>Register</span>
              </li>
              <li className='login'>
                <p>AUD $ <i className="fa-solid fa-angle-down"></i></p>
                <span></span>
                <p>English <i className="fa-solid fa-angle-down"></i></p>
              </li>
            </ul>
          </div>
          <div className="overlay" onClick={toggleOpen}></div>
        </div>
      )}

      {isSearch && (
        <div className="searchbox">
          <div className={`searchbox-main ${isSearch ? 'active' : ''}`}>
            <div className="searchbox-container">
              <div className="searchbox-top">
                <p>what are you looking for?</p>
                <button onClick={searchBOx}><i className="fa-solid fa-xmark"></i></button>
              </div>
              <div className="search-input">
                <input type="text" placeholder='Search Products...' />
                <i className="fa-solid fa-magnifying-glass"></i>
              </div>
            </div>
          </div>
          <div className="overlay" onClick={searchBOx}></div>
        </div>
      )}

      {isCart && (
        <div className="mini-cart">
          <div className={`cart-main ${isCart ? 'active' : ''}`}>
            <div className="cart-header">
              <div className="cart-count">
                <p>Cart</p>
                <span>({totalQuantity})</span>
              </div>
              <div className="cart-close">
                <i onClick={cartOpen} className="fa-solid fa-xmark"></i>
              </div>
            </div>

            <div className="cart-content">
              {cart.length === 0 ? (
                <div className="empty-cart">
                  <div className="empty-cart-logo">
                    <i className="fa-solid fa-bag-shopping"></i>
                  </div>
                  <p>No products in the cart.</p>
                  <Link to="/" onClick={cartOpen}>shop our products</Link>
                </div>
              ) : (
                <>
                  <div className="cart-items">
                    {cart.map((item, index) => (
                      <div key={index} className="cart-item">
                        <img src={item.main_img} alt="" />
                        <div className="cart-item-des">
                          <p>{item.p_name}</p>
                          <p>${item.price} x {item.quantity}</p>
                          <div className="plus-minus">
                            <div className="item-quantity">
                              <button onClick={() => decreaseQuantity(item.id)}>-</button>
                              <p>{item.quantity}</p>
                              <button onClick={() => increaseQuantity(item.id)}>+</button>
                            </div>
                            <a onClick={() => removeItem(item.id)} style={{ cursor: 'pointer' }}>Remove</a>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="cart-footer">
                    <div className="coupon">
                      <p><i className="fa-solid fa-book"></i> Order Note</p>
                      <p><i className="fa-solid fa-receipt"></i> Coupon</p>
                      <p><i className="fa-solid fa-box-open"></i> Shipping</p>
                    </div>
                    <div className="total-container">
                      <div className="total">
                        <h3>Total :</h3>
                        <h3>${cartTotal.toFixed(2)}</h3>
                      </div>
                      <p>Taxes and shipping calculated at checkout</p>
                    </div>
                    <div className="btn-wrapper">
                      <Link to="/cart">view cart</Link>
                      <a href="">check out</a>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
          <div onClick={cartOpen} className="overlay"></div>
        </div>
      )}
    </>
  )
}

export default Navbar