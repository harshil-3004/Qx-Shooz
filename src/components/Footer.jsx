import React, { useState } from 'react';
import './Footer.css';
import { Link } from 'react-router-dom';
import paymentImg from '../assets/payment.png';

const Footer = () => {
    const [activeIndex, setActiveIndex] = useState(null);

    const toggleAccordion = (index) => {
      setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <>
            <footer>
                <div className="footer-container">
                    <div className={`container ${activeIndex === 0 ? 'active' : ''}`}>
                        <h4 onClick={() => toggleAccordion(0)}>
                            INFORMATION 
                            <span className="accordion-icon">+</span>
                        </h4>
                        <ul>
                            <li><a href="">About Us</a></li>
                            <li><a href="">Privacy Policy</a></li>
                            <li><a href="">Return Policy</a></li>
                            <li><a href="">Shipping Policy</a></li>
                            <li><a href="">Terms & Conditions</a></li>
                        </ul>
                    </div>

                    <div className={`container ${activeIndex === 1 ? 'active' : ''}`}>
                        <h4 onClick={() => toggleAccordion(1)}>
                            QUICK LINKS
                            <span className="accordion-icon">+</span>
                        </h4>
                        <ul>
                            <li><a href="">My Account</a></li>
                            <li><Link to="/cart">My Cart</Link></li>
                            <li><a href="">Size Chart</a></li>
                            <li><Link to="/wishlist">Wishlist</Link></li>
                            <li><a href="">Gift Card</a></li>
                        </ul>
                    </div>
                    <div className="container-logo">
                      <a href="#top"><img src="https://qx-shooz.myshopify.com/cdn/shop/files/logo.png?v=1731409697&width=360" alt="" className="logo" /></a>
                      <ul>
                        <li>T: + (08) 9055 0269</li>
                        <li>E: example@example.com</li>
                        <li>50 Porana Place, West Casuarinas,</li>
                        <li>Western Australia, Australia.</li>
                      </ul>
                    </div>
                    <div className={`container ${activeIndex === 2 ? 'active' : ''}`}>
                        <h4 onClick={() => toggleAccordion(2)}>
                            CATEGORIES
                            <span className="accordion-icon">+</span>
                        </h4>
                        <ul>
                            <li><a href="">Athletic Footwear</a></li>
                            <li><a href="">Boots for Every Occasion</a></li>
                            <li><a href="">Luxury Leather Shoes</a></li>
                            <li><a href="">Sandals & Slides</a></li>
                            <li><a href="">Sneakerhead's Haven</a></li>
                        </ul>
                    </div>
                    <div className={`container ${activeIndex === 3 ? 'active' : ''}`}>
                        <h4 onClick={() => toggleAccordion(3)}>
                            SUPPORT
                            <span className="accordion-icon">+</span>
                        </h4>
                        <ul>
                            <li><a href="">Contact Us</a></li>
                            <li><a href="">Newsletter</a></li>
                            <li><a href="">Gift Cards</a></li>
                            <li><a href="">Sign In</a></li>
                            <li><a href="">My Account</a></li>
                        </ul>
                    </div>
                </div>
            </footer>

            <div className="footer-copyright">
                <div className="footer-copyright-container">
                    <div className="footer-copyright-left">
                        <p>Copyright © 2024 <span>Shooz</span>. All rights reserved</p>
                    </div>
                    <div className="footer-copyright-right">
                        <img src={paymentImg} alt="" />
                    </div>
                </div>
            </div>
        </>
    );
};

export default Footer;