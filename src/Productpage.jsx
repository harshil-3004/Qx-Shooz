import React, { useState, useEffect } from 'react'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import paymentImg from './assets/payment.png';
import { Link } from 'react-router-dom'
import './Productpage.css'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Thumbs, FreeMode, Navigation, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/thumbs';
import 'swiper/css/effect-fade';

const CountdownTimer = ({ targetDate }) => {
  const calculateTimeLeft = () => {
    const difference = +new Date(targetDate) - +new Date();
    if (difference <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    
    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <div className="timer-display">
      <span>{timeLeft.days} <small>D</small> :</span>
      <span>{timeLeft.hours} <small>H</small> :</span>
      <span>{timeLeft.minutes} <small>M</small> :</span>
      <span>{timeLeft.seconds} <small>S</small></span>
    </div>
  );
};

const Productpage = ({ cart, increaseQuantity, decreaseQuantity, removeItem, isCart, cartOpen, addToCart, wishlist, toggleWishlist, selectedProduct, handleProductClick }) => {

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);

  const [thumbsSwiper, setThumbsSwiper] = useState(null);

  const defaultProduct = {
    id: 3,
    p_name: "Waterproof Hiking Boots",
    price: 25.00,
    main_img: "https://qx-shooz.myshopify.com/cdn/shop/files/product-17.jpg?v=1731315215&width=960",
    images: [
      "https://qx-shooz.myshopify.com/cdn/shop/files/product-17.jpg?v=1731315215&width=960",
      "https://qx-shooz.myshopify.com/cdn/shop/files/product-23_8eeee338-7bad-4c2b-b296-6804d886a41a.jpg?v=1731315325&width=960",
      "https://qx-shooz.myshopify.com/cdn/shop/files/product-26_413d6a39-c312-4e37-a1f0-e75ed8149882.jpg?v=1731315325&width=960",
      "https://qx-shooz.myshopify.com/cdn/shop/files/product-20_e8528337-5425-4244-a682-7632fa76a3a0.jpg?v=1731315325&width=960",
      "https://qx-shooz.myshopify.com/cdn/shop/files/product-27_111ab98f-22d5-46a6-a468-87b9d143b8ec.jpg?v=1731315325&width=960"
    ]
  };

  const product = selectedProduct || defaultProduct;
  
  const productImages = selectedProduct 
    ? [selectedProduct.main_img, selectedProduct.hover_img, ...defaultProduct.images.slice(2)] 
    : defaultProduct.images;

  const [count, setCount] = useState(1);

  const increaseCount = () => {
    setCount (prev => prev + 1);
  }

  const decreaseCount = () => {
    setCount (prev => (prev > 1 ? prev - 1 : 1));
  }

  const [selectedSize, setSelectedSize] = useState('S');
  const sizes = ['S', 'M', 'L'];

  const colors = [
    { name: "Black", hex: "#000" },
    { name: "Blue", hex: "#243352" },
    { name: "Burgundy", hex: "#601b1e" },
    { name: "Camel", hex: "#c1936c" },
    { name: "Chilli", hex: "#9f3b2b" },
    { name: "Forest", hex: "#354c56" },
    { name: "Grey", hex: "#828282" },
    { name: "Hibiscus", hex: "#ca0910" },
    { name: "Ivory", hex: "#e3d9ce" },
    { name: "Mango", hex: "#fdb592" },
    { name: "Mulberry", hex: "#492438" },
    { name: "Terracotta", hex: "#c17e4b" },
    { name: "White", hex: "#fff" }
  ];
  const [selectedColor, setSelectedColor] = useState(colors[0]);

  const [activeAccordion, setActiveAccordion] = useState(null);

  const toggleAccordion = (section) => {
    setActiveAccordion(activeAccordion === section ? null : section);
  };

  const Recent_prod = [
    { id: 1,
      img: "https://qx-shooz.myshopify.com/cdn/shop/files/product-1_831d6162-6f44-4896-ac4c-88eb8a35a6a9.jpg?v=1731310932&width=360",
      p_name: "Breathable Mesh Slip-Ons",
      price: 25,
      p_before: ""
    },
    { id: 2,
      img: "https://qx-shooz.myshopify.com/cdn/shop/files/product-2_f21b4635-7aa2-414f-b44c-6ce8171394ed.jpg?v=1731310979&width=360",
      p_name: "Chunky Platform Sandals",
      price: 25,
      p_before: "$32.00"
    }
  ]

  const Features = [
    { id: 1,
      icon: "fa-regular fa-truck",
      title: "Free Shipping",
      post_title: "From all orders over $100"
    },
    { id: 2,
      icon: "fa-solid fa-headset",
      title: "Quality Support",
      post_title: "24/7 onine feedback"
    },
    { id: 3,
      icon: "fa-solid fa-boxes-packing",
      title: "Return & Refund",
      post_title: "Return money within 30 days"
    },
    { id: 4,
      icon: "fa-solid fa-ticket",
      title: "Gift Voucher",
      post_title: "20% off when you shop online"
    }
  ]

  const you_may_like = [
    { id: 1,
      main_img: 'https://qx-shooz.myshopify.com/cdn/shop/files/product-12_560514e6-9f15-4d62-aa87-e2863080cc21.jpg?v=1731314902&width=540',
      hover_img: 'https://qx-shooz.myshopify.com/cdn/shop/files/product-24_8fe577f2-dcbd-47da-8b42-d1311be6070e.jpg?v=1731314917&width=540',
      price: 25,
      p_name: 'Soft Leather Moccasins',
      category: 'ComfortCreek'
    },
    { id: 2,
      main_img: 'https://qx-shooz.myshopify.com/cdn/shop/files/product-11_a12147c9-4d7c-49e7-976a-690fea2264cd.jpg?v=1731314667&width=540',
      hover_img: 'https://qx-shooz.myshopify.com/cdn/shop/files/product-18_b63bf456-53dd-4c96-a994-753c3915d93c.jpg?v=1731314688&width=540',
      price: 25,
      p_name: 'Premium Leather Chelsia Boots',
      category: 'LuxeFeet'
    },
    { id: 3,
      main_img: 'https://qx-shooz.myshopify.com/cdn/shop/files/product-16_e04d477d-efdc-4ec6-b50b-c2988e78b8a5.jpg?v=1731315204&width=540',
      hover_img: 'https://qx-shooz.myshopify.com/cdn/shop/files/product-20_e8528337-5425-4244-a682-7632fa76a3a0.jpg?v=1731315325&width=540',
      price: 25,
      p_name: 'Vintage Suede Loafers',
      category: 'RetroSole'
    },
    { id: 4,
      main_img: 'https://qx-shooz.myshopify.com/cdn/shop/files/product-14_79b97c2f-93a7-42c3-896a-84676c54189e.jpg?v=1731315102&width=540',
      hover_img: 'https://qx-shooz.myshopify.com/cdn/shop/files/product-19_c1fdc221-ed92-45fc-bc6b-ef1875799b61.jpg?v=1731315114&width=540',
      price: 25,
      p_name: 'Ultra-Soft House Slippers',
      category: 'CozySteps'
    }
  ]

  const Recent_view = [
    { id: 1,
      img: "https://cdn.shopify.com/s/files/1/0714/6517/3218/files/product-2_f21b4635-7aa2-414f-b44c-6ce8171394ed.jpg?v=1731310979",
      p_name: "Chunky Platform Sandals",
      price: 25,
      p_before: "$32.00"
    },
    { id: 2,
      img: "https://cdn.shopify.com/s/files/1/0714/6517/3218/files/product-11_a12147c9-4d7c-49e7-976a-690fea2264cd.jpg?v=1731314667",
      p_name: "Premium Leather Chelsea Boots",
      price: 25,
      p_before: ""
    },
    { id: 3,
      img: "https://cdn.shopify.com/s/files/1/0714/6517/3218/files/product-17.jpg?v=1731315215",
      p_name: "Waterproof Hiking Boots",
      price: 25,
      p_before: ""
    },
    { id: 4,
      img: "https://cdn.shopify.com/s/files/1/0714/6517/3218/files/product-4_a9f5532a-47cd-4f32-8958-57ee765f0a27.jpg?v=1731311278",
      p_name: "Classic White Tennis Sneakers",
      price: 25,
      p_before: ""
    },
    { id: 5,
      img: "https://cdn.shopify.com/s/files/1/0714/6517/3218/files/product-3_be4a38ab-621f-46d5-a126-3488687e10f6.jpg?v=1731311211",
      p_name: "Classic Leather Sneakers",
      price: 25,
      p_before: ""
    },
    { id: 6,
      img: "https://cdn.shopify.com/s/files/1/0714/6517/3218/files/product-7_bf9fee80-650d-4775-a219-0eaccf66d47b.jpg?v=1731311538",
      p_name: "High-Top Canvas Sneakers",
      price: 25,
      p_before: ""
    }
  ]

  return (
    <>
      <Navbar 
        cart={cart} 
        increaseQuantity={increaseQuantity} 
        decreaseQuantity={decreaseQuantity} 
        removeItem={removeItem} 
        isCart={isCart} 
        cartOpen={cartOpen}
        wishlist={wishlist}
      />
      
      <div className="product-top">
        <div className="product-top-container">
          <p><Link className='home' to="/"> Home</Link> / <span> {product.p_name}</span></p>
        </div>
      </div>

      <div className="main">
        <div className="main-container">
          <div className="product-img">
            <Swiper
              style={{ '--swiper-navigation-color': '#fff', '--swiper-pagination-color': '#fff' }}
              loop={true}
              spaceBetween={10}
              navigation={true}
              effect="fade"
              thumbs={{ swiper: thumbsSwiper }}
              modules={[FreeMode, Navigation, Thumbs, EffectFade]}
              className="mySwiper2"
            >
              {productImages.map((img, index) => (
                <SwiperSlide key={index}>
                  <img src={img} style={{ height: '100%', display: 'block' }} alt="product" />
                </SwiperSlide>
              ))}
            </Swiper>

            <Swiper
              onSwiper={setThumbsSwiper} 
              loop={true}
              spaceBetween={10}
              slidesPerView={productImages.length > 5 ? 5 : productImages.length}
              freeMode={true}
              watchSlidesProgress={true}
              modules={[FreeMode, Navigation, Thumbs]}
              className="mySwiper"
              style={{ marginTop: '10px' }}
            >
              {productImages.map((img, index) => (
                <SwiperSlide key={index}>
                  <img src={img} style={{ width: '100%', height: '150px', cursor: 'pointer', border: '1px solid #ddd' }} alt="thumbnail" />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          <div className="product-des">
            <div className="p-des">
              <div className="product-title">
                <h1>{product.p_name}</h1>
                <p>${product.price.toFixed(2)}</p>
              </div>

              <div className="p-size">
                <p>Size : {selectedSize}</p>
                <div className="p-size-block">
                  {sizes.map((size) => (
                    <div key={size} className={`box ${selectedSize === size ? 'active' : ''}`} onClick={() => setSelectedSize(size)}>{size}</div>
                  ))}
                </div>
              </div>

              <div className="p-color">
                <p>Color : {selectedColor.name}</p>
                <div className="p-color-colors">
                  {colors.map((item) => (
                  <div className={`color ${selectedColor.hex === item.hex ? 'active' : ''}`} key={item.hex} onClick={() => setSelectedColor(item)} style={{backgroundColor: item.hex}}></div>
                  ))}
                </div>
              </div>

              <div className="size-guide">
                <a href=""><i className="fa-solid fa-ruler-horizontal"></i>Size Guide</a>
              </div>

              <div className="quantity-addtocart">
                <div className="add-remove">
                  <div className="quantity">
                    <button type="button" onClick={decreaseCount}>-</button>
                    <span>{count}</span>
                    <button type="button" onClick={increaseCount}>+</button>
                  </div>
                  <div className="btn-wrapper">
                    <button type="button" className="btn-add" onClick={() => { addToCart(product); cartOpen(); }}>Add to Cart</button>
                    <button type="button" className="btn-buy">Buy It Now</button>
                  </div>
                </div>
              </div>

              <div className="wish-compare">
                <a onClick={() => toggleWishlist(product)} style={{ cursor: 'pointer' }}>
                  <i className={wishlist.find(i => i.id === product.id) ? "fa-solid fa-heart" : "fa-regular fa-heart"} 
                    style={{ color: wishlist.find(i => i.id === product.id) ? 'red' : 'inherit' }}>
                  </i> {wishlist.find(i => i.id === product.id) ? "In Wishlist" : "Add To Wishlist"}
                </a>
                <a href=""><i class="fa-solid fa-arrow-right-arrow-left"></i> Compare</a>
              </div>

              <div className="cat-des">
                <p>
                  <small>Vendor:</small>
                  <small>TrailGear</small>
                </p>
                <p>
                  <small>Type:</small>
                  <small>Hiking Boots</small>
                </p>
                <p>
                  <small>Sku:</small>
                  <small>Null</small>
                </p>
                <p>
                  <small>Available:</small>
                  <small>Available</small>
                </p>
              </div>

              <div className="timer-block">
                <h2>🔥 Sale ends in !</h2>
                <CountdownTimer targetDate="2026-12-31T23:59:59" />
              </div>

              <div className="product-accordion">
                <div className="accordion-item">
                  <div 
                    className="accordion-header" 
                    onClick={() => toggleAccordion('shipping')}
                  >
                    <span><i className="fa-solid fa-truck"></i> Shipping information</span>
                    <i className={`fa-solid ${activeAccordion === 'shipping' ? 'fa-minus' : 'fa-plus'}`}></i>
                  </div>
                  {activeAccordion === 'shipping' && (
                    <div className="accordion-content">
                      <p>- No EU import duties.
                        <br/>- Ships within 1-2 business days.
                        <br/>- Ships in our fully recyclable and biodegradable signature boxes.
                      </p>
                    </div>
                  )}
                </div>

                <div className="accordion-item">
                  <div 
                    className="accordion-header" 
                    onClick={() => toggleAccordion('care')}
                  >
                    <span><i className="fa-solid fa-leaf"></i> Care Guide</span>
                    <i className={`fa-solid ${activeAccordion === 'care' ? 'fa-minus' : 'fa-plus'}`}></i>
                  </div>
                  {activeAccordion === 'care' && (
                    <div className="accordion-content">
                      <p>Regularcare. Use a slightly damp, soft and lint-free cloth for regular dust removal. Always clean in the direction of the grain.</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="features">
                <p><i className="fa-solid fa-leaf"></i>55% Linen, 45% Rayon</p>
                <p><i className="fa-solid fa-lock"></i>Secure Payment</p>
                <p><i class="fa-solid fa-shield"></i>2 Year Warranty</p>
              </div>

              <div className="look">
                <p>👀<span>15</span>customers are viewing this product</p>
                <p>🔥  30 sold in last 18 hours</p>
              </div>

              <div className="shipping">
                <p><i class="fa-solid fa-box-open"></i>Spend $1,000.00 for Free Shipping</p>
              </div>

              <div className="link-wrap">
                <a href="https://www.facebook.com/sharer.php?u=https://qx-shooz.myshopify.com/products/waterproof-hiking-boots" target="_blank"><i class="fa-brands fa-facebook-f"></i>Share</a>
                <a href="https://twitter.com/share?text=Waterproof%20Hiking%20Boots&url=https://qx-shooz.myshopify.com/products/waterproof-hiking-boots" target="_blank"><i class="fa-brands fa-x-twitter"></i>Tweet</a>
                <a href="https://pinterest.com/pin/create/button/?url=https://qx-shooz.myshopify.com/products/waterproof-hiking-boots&media=//qx-shooz.myshopify.com/cdn/shop/files/product-17.jpg?crop=center&height=1024&v=1731315215&width=1024&description=Waterproof%20Hiking%20Boots" target="_blank"><i class="fa-brands fa-pinterest"></i>Pin It</a>
              </div>

              <div className="safe-payment">
                <div className="payment-img">
                  <img src={paymentImg} alt="" style={{width: '400px'}}/>
                </div>
                <div className="safe-title">
                  <h2>Guarantee safe checkout</h2>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="rel-des">
        <div className="rel-des-container">
          <div className="description">
            <div className="description-header">
              <a href="">Description</a>
              <a href="">Material</a>
              <a href="">Reviews</a>
            </div>
            <div className="description-content">
              <p>Integer ante arcu, accumsan a, consectetuer eget, posuere ut, mauris. Praesent adipiscing. Phasellus ullamcorper ipsum rutrum nunc. Nunc nonummy metus. Vestibulum volutpat pretium libero. Cras id dui. Aenean ut eros et nisl sagittis vestibulum. Nullam nulla eros, ultricies sit amet, nonummy id, imperdiet feugiat, pede. Sed lectus. Donec mollis hendrerit risus. Phasellus nec sem in justo pellentesque facilisis. Etiam imperdiet imperdiet orci. Nunc nec neque. Phasellus leo dolor, tempus non, auctor et, hendrerit quis, nisi. Curabitur ligula sapien, tincidunt non, euismod vitae, posuere imperdiet, leo. Maecenas malesuada.</p>
              <p>Praesent congue erat at massa. Sed cursus turpis vitae tortor. Donec posuere vulputate arcu. Phasellus accumsan cursus velit. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia Curae; Sed aliquam, nisi quis porttitor congue, elit erat euismod orci, ac placerat dolor lectus quis orci. Phasellus consectetuer vestibulum elit. Aenean tellus metus, bibendum sed, posuere ac, mattis non, nunc. Vestibulum fringilla pede sit amet augue. In turpis. Pellentesque posuere.</p>
            </div>
          </div>

          <div className="related-products">
            <div className="related-products-main">
              <div className="related-products-header">
                <h5>Related Products</h5>
              </div>

              <div className="product-list">
                {Recent_prod.map((item) => (
                  <div className="product-item" key={item.id}>
                    <div className="item-img">
                      <img src={item.img} alt="Product Img" />
                    </div>
                    <div className="item-des">
                      <a href="">{item.p_name}</a>
                      <p>${item.price.toFixed(2)} <tp>{item.p_before}</tp></p>
                      <span>+ Add To Cart</span>
                    </div>
                </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="effortless-fashion">
        <div className="effortless-des">
          <span>Effortless Fashion, Every Day</span>
          <h2>Chic Styles for the Modern Woman</h2>
          <p>Embrace effortless elegance with our curated collection of chic styles designed for the modern woman. From desk to dinner, our fashion pieces effortlessly transition with you. Unlock exclusive offers and redefine your daily style with ease.</p>
        </div>
      </div>

      <div className="timeless-styles">
        <div className="timeless-styles-container">
          <div className="timeless-img">
            <div className="img-1">
              <img src="https://qx-shooz.myshopify.com/cdn/shop/files/filler3.png?v=1731652694&width=900" alt="" />
            </div>
            <div className="img-2">
              <img src="https://qx-shooz.myshopify.com/cdn/shop/files/filler4.png?v=1731652693&width=360" alt="" />
            </div>
          </div>

          <div className="timeless-des">
            <div className="timeless-des-main">
              <span>Classic Meets Contemporary</span>
              <h2>Timeless Styles with a Modern Edge</h2>
              <p>Experience the best of both worlds with our collection that seamlessly blends timeless classics with modern twists. Elevate your wardrobe with pieces that stand the test of time while embracing the latest fashion innovations. Shop now for exclusive discounts.</p>
              <a href="">discover now</a>
            </div>
          </div>
        </div>
      </div>

      <div className="features-new">
        <div className="features-container">
          {Features.map((item) =>(
            <div className="item-box" key={item.id}>
              <i class={item.icon}></i>
              <h5>{item.title}</h5>
              <p>{item.post_title}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="video-section">
        <video src="https://cdn.shopify.com/videos/c/o/v/4625c676b883437ebb9472d75b2f720c.mp4"
          autoPlay 
          muted 
          loop 
          playsInline>
        </video>
        <div className="video-des">
          <span>★★★★★ 3000+ Reviews</span>
          <h2>For the Explorers.</h2>
          <p>Weekends are better with friends</p>
        </div>
      </div>

      <div className="faq">
        <div className="faq-container">
          <div className="faq-header">
            <h2>FAQs</h2>
            <p>Have a quastion ? We are here to help.</p>
          </div>
          <div className="faq-accordion">
            <div className="faq-accordion-item">
              <div 
                className="faq-accordion-header" 
                onClick={() => toggleAccordion('free')}
              >
                <span>Is the shipping free?</span>
                <i className={`fa-solid ${activeAccordion === 'free' ? 'fa-minus' : 'fa-plus'}`}></i>
              </div>
              {activeAccordion === 'free' && (
                <div className="faq-accordion-content">
                  <p>Yes. Worldwide shipping is already included in the price. We use DHL express with 3 days delivery time.</p>
                </div>
              )}
            </div>

            <div className="faq-accordion-item">
              <div 
                className="faq-accordion-header" 
                onClick={() => toggleAccordion('receive')}
              >
                <span>When will I receive my item?</span>
                <i className={`fa-solid ${activeAccordion === 'receive' ? 'fa-minus' : 'fa-plus'}`}></i>
              </div>
              {activeAccordion === 'receive' && (
                <div className="faq-accordion-content">
                  <p>When we have received your order, you will automatically receive an e-mail confirming your order. Orders made before 2 PM (CET) will be picked, packed and shipped the same day. Delivery time is usually 2-4 working days with DHL Express.</p>
                </div>
              )}
            </div>

            <div className="faq-accordion-item">
              <div 
                className="faq-accordion-header" 
                onClick={() => toggleAccordion('change')}
              >
                <span>Can I change or return my item?</span>
                <i className={`fa-solid ${activeAccordion === 'change' ? 'fa-minus' : 'fa-plus'}`}></i>
              </div>
              {activeAccordion === 'change' && (
                <div className="faq-accordion-content">
                  <p>If you want to change a product into another model, strap color etc., please contact us so we are able to reserve the new item in our stock immediately. You are always entitled to an exchange or refund within 30 days after you have received your package, as long as the item has not been used.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="sale-event">
        <div className="sale-event-container">
          <div className="sale-content">
            <h2>Sale Event</h2>
            <p>We've refreshed our sale with discounts of up to 50% on select styles.</p>
          </div>
          <div className="sale-button">
            <span>End Deal</span>
            <a href="">shop collection</a>
          </div>
        </div>
      </div>

      <div className="you-may-like">
        <div className="you-may-like-container">
          <h2>You may also like</h2>
          <div className="you-may-like-list-container">
              {you_may_like.map((item) => (
                <div className="features-list-item">
                  <div className="features-list-image">
                    <Link to="/products" onClick={() => handleProductClick(item)}>
                      <img className='main-img' src={item.main_img} alt="" />
                      <img className='hover-img' src={item.hover_img} alt="" />
                    </Link>
                    <div className="main-des">
                      <div className="features-list-des">
                        <p>${item.price.toFixed(2)}</p>
                        <Link to="/products" onClick={() => handleProductClick(item)}>{item.p_name}</Link>
                        <p>{item.category}</p>
                      </div>
                      <div className="features-list-add-to-cart">
                        <a onClick={() => {addToCart(item);cartOpen();}} style={{ cursor: 'pointer' }}>
                          <i className="fa-solid fa-cart-arrow-down"></i>
                          Add To Cart
                        </a>
                        <div className="features-list-icons">
                          <i className="fa-regular fa-eye"></i>
                          <span onClick={() => toggleWishlist(item)} style={{ cursor: 'pointer' }}>
                            <i className={wishlist.find(i => i.id === item.id) ? "fa-solid fa-heart" : "fa-regular fa-heart"} 
                              style={{ color: wishlist.find(i => i.id === item.id) ? 'red' : 'inherit' }}>
                            </i>
                          </span>
                          <i className="fa-solid fa-arrow-right-arrow-left"></i>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>

      <div className="recently-viewed">
        <div className="recently-viewed-container">
          <h2>Recently Viewed</h2>
          <div className="recently-viewed-product">
            {Recent_view.map((item) => (
              <div className="recently-viewed-product-card" key={item.id}>
                <a href=""><img src={item.img} alt="" /></a>
                <div className="product-card-des">
                  <a href="">{item.p_name}</a>
                  <div className="product-card-price">
                    <p>${item.price.toFixed(2)}</p>
                    <span>{item.p_before}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      <Footer />
    </>
  )
}

export default Productpage