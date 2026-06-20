import { Swiper, SwiperSlide } from 'swiper/react';
import { Link } from 'react-router-dom';
import { Pagination, Autoplay, EffectFade } from 'swiper/modules';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';
import './Home.css';

function Home({ cart, increaseQuantity, decreaseQuantity, removeItem, isCart, cartOpen, addToCart, wishlist, toggleWishlist, handleProductClick }) {

  const slides = [
    { id: 1,
      position: 'end',
      pre_title: "STEP INTO STYLE",
      title: "Discover The Latest Trends In Footwear",
      description:"From classic sneakers to trendy boots, our collection has something for everyone.",
      img: 'https://qx-shooz.myshopify.com/cdn/shop/files/banner-1.png?v=1731045553'
    },
    { id: 2,
      position: 'end',
      pre_title: "ELEVATE YOUR LOOK",
      title: "Find The Perfact Pair Of Shoes To Complete.",
      description:"Explore our wide range of styles, colors, and materials to find the perfect shoes for any occasion.",
      img: 'https://qx-shooz.myshopify.com/cdn/shop/files/banner-2.png?v=1731045552'
    },
    { id: 3,
      position: 'start',
      pre_title: "COMFORT MEETS FASHION",
      title: "Discover SHoes That Look Great And Feel Even Better.",
      description:"Our collection features comfortable and stylish footwear designed to keep your feet happyall day long.",
      img: 'https://qx-shooz.myshopify.com/cdn/shop/files/banner-3.png?v=1731045552'
    }
  ]

  const collection = [
    { id: 1,
      pre_title: "Trending",
      title: "Men Collection",
      img: 'https://qx-shooz.myshopify.com/cdn/shop/files/grid-three-1.png?v=1731045511&width=1920'
    },
    { id: 2,
      pre_title: "latest",
      title: "Women Collection",
      img: 'https://qx-shooz.myshopify.com/cdn/shop/files/grid-three-3.png?v=1731045510&width=1920'
    },
    { id: 3,
      pre_title: "comfort",
      title: "Kids Collection",
      img: 'https://qx-shooz.myshopify.com/cdn/shop/files/grid-three-2.png?v=1731045516&width=1920'
    }
  ]

  const arrival_list = [
    { id: 1,
      main_img: 'https://qx-shooz.myshopify.com/cdn/shop/files/product-4_a9f5532a-47cd-4f32-8958-57ee765f0a27.jpg?v=1731311278&width=360',
      hover_img: 'https://qx-shooz.myshopify.com/cdn/shop/files/product-19_323f61e6-cfd6-4407-823a-273f154d188c.jpg?v=1731311295&width=360',
      price: 25.00,
      p_name: 'Classic White Tennis Sneakers',
      category: 'SportyFeet'
    },
    { id: 2,
      main_img: 'https://qx-shooz.myshopify.com/cdn/shop/files/product-20_e8528337-5425-4244-a682-7632fa76a3a0.jpg?v=1731315325&width=720',
      hover_img: 'https://qx-shooz.myshopify.com/cdn/shop/files/product-17.jpg?v=1731315215&width=720',
      price: 25.00,
      p_name: 'Waterproof Hiking Boots',
      category: 'TrailGear'
    },
    { id: 3,
      main_img: 'https://qx-shooz.myshopify.com/cdn/shop/files/product-3_be4a38ab-621f-46d5-a126-3488687e10f6.jpg?v=1731311211&width=360',
      hover_img: 'https://qx-shooz.myshopify.com/cdn/shop/files/product-26_a72ab182-4323-4754-aa41-d64401571e17.jpg?v=1731311225&width=360',
      price: 21.00,
      p_name: 'Classic Leather Sneakers',
      category: 'UrbanStep'
    },
    { id: 4,
      main_img: 'https://qx-shooz.myshopify.com/cdn/shop/files/product-7_bf9fee80-650d-4775-a219-0eaccf66d47b.jpg?v=1731311538&width=360',
      hover_img: 'https://qx-shooz.myshopify.com/cdn/shop/files/product-19_49ae4265-2610-48a8-b934-1a24b6136832.jpg?v=1731311550&width=360',
      price: 25.00,
      p_name: 'Classic White Tennis Sneakers',
      category: 'TrendyFeet'
    },
    { id: 5,
      main_img: 'https://qx-shooz.myshopify.com/cdn/shop/files/product-1_831d6162-6f44-4896-ac4c-88eb8a35a6a9.jpg?v=1731310932&width=960',
      hover_img: 'https://qx-shooz.myshopify.com/cdn/shop/files/product-18_be1e3b54-5764-4f9d-b77d-f23718b8bd6f.jpg?v=1731310946&width=540',
      price: 25.00,
      p_name: 'Breathable Mesh Slip-Ons',
      category: 'AirWalk'
    },
    { id: 6,
      main_img: 'https://qx-shooz.myshopify.com/cdn/shop/files/product-11_a12147c9-4d7c-49e7-976a-690fea2264cd.jpg?v=1731314667&width=960',
      hover_img: 'https://qx-shooz.myshopify.com/cdn/shop/files/product-18_b63bf456-53dd-4c96-a994-753c3915d93c.jpg?v=1731314688&width=540',
      price: 25.00,
      p_name: 'Premium Leather Chelsia Boots',
      category: 'LuxeFeet'
    },
    { id: 7,
      main_img: 'https://qx-shooz.myshopify.com/cdn/shop/files/product-2_f21b4635-7aa2-414f-b44c-6ce8171394ed.jpg?v=1731310979&width=960',
      hover_img: 'https://qx-shooz.myshopify.com/cdn/shop/files/product-22.jpg?v=1731310991&width=540',
      price: 25.00,
      p_name: 'Chunky Platform Sandls',
      category: 'BoldWalks'
    },
    { id: 8,
      main_img: 'https://qx-shooz.myshopify.com/cdn/shop/files/product-8_c70f2fa3-a720-4f73-a2b0-0e0e01967d19.jpg?v=1731311653&width=960',
      hover_img: 'https://qx-shooz.myshopify.com/cdn/shop/files/product-21_3ab22edc-32aa-4831-beb5-7ff416b17834.jpg?v=1731311666&width=540',
      price: 25.00,
      p_name: 'Light Weight Running Shoes',
      category: 'SprintMax'
    }
    ,
    { id: 9,
      main_img: 'https://qx-shooz.myshopify.com/cdn/shop/files/product-16_e04d477d-efdc-4ec6-b50b-c2988e78b8a5.jpg?v=1731315204&width=960',
      hover_img: 'https://qx-shooz.myshopify.com/cdn/shop/files/product-20_e8528337-5425-4244-a682-7632fa76a3a0.jpg?v=1731315325&width=540',
      price: 25.00,
      p_name: 'Vintage Suede Loafers',
      category: 'RetroSole'
    },
    { id: 10,
      main_img: 'https://qx-shooz.myshopify.com/cdn/shop/files/product-15_eeedf8cf-f93a-488c-9c0b-e62716ede97c.jpg?v=1731315192&width=960',
      hover_img: 'https://qx-shooz.myshopify.com/cdn/shop/files/product-17.jpg?v=1731315215&width=540',
      price: 25.00,
      p_name: 'Veagan Leather Combat Boots',
      category: 'EcoStride'
    }
  ]

  const boots_and_booties_list = [
    { id: 1,
      img: 'https://qx-shooz.myshopify.com/cdn/shop/collections/col-5.png?v=1731658002&width=540',
      category: 'Athletic Footwear'
    },
    { id: 2,
      img: 'https://qx-shooz.myshopify.com/cdn/shop/collections/col-6.png?v=1731658012&width=540',
      category: 'LuxuryLeather Shoes'
    },
    { id: 3,
      img: 'https://qx-shooz.myshopify.com/cdn/shop/collections/col-1.png?v=1731657959&width=540',
      category: 'Sustainable Footwear'
    },
    { id: 4,
      img: 'https://qx-shooz.myshopify.com/cdn/shop/collections/col-2.png?v=1731657969&width=540',
      category: 'Sandles & Slides'
    }
  ]

  const timeless_style_list = [
    { id: 1,
      img: 'https://qx-shooz.myshopify.com/cdn/shop/files/five-col-banner-1.png?v=1731045532&width=1920',
      pre_title: 'Comfort Meets Fashion',
      title: 'Discover shoes that look great'
    },
    { id: 2,
      img: 'https://qx-shooz.myshopify.com/cdn/shop/files/five-col-banner-2.png?v=1731045532&width=1920',
      pre_title: 'Elevate Your Look',
      title: 'Find the perfect pair of shoes'
    },
    { id: 3,
      img: 'https://qx-shooz.myshopify.com/cdn/shop/files/five-col-banner-3.png?v=1731045526&width=1920',
      pre_title: 'Step into Style',
      title: 'The latest trends in footwear'
    }
  ]

  const timeless_style_2_list = [
    { id: 1,
      img: 'https://qx-shooz.myshopify.com/cdn/shop/files/five-col-banner-4.png?v=1731045517&width=1920',
      pre_title: 'Shop by Brand',
      title: 'Find your favorite brands and styles'
    },
    { id: 2,
      img: 'https://qx-shooz.myshopify.com/cdn/shop/files/five-col-banner-5.png?v=1731045518&width=1920',
      pre_title: 'Sale and Clearance',
      title: 'Shop our latest deals and discounts'
    }
  ]

  const brand_logo = [
    { id: 1,
      img: 'https://qx-shooz.myshopify.com/cdn/shop/files/text-logo-1.png?v=1731499378&width=1920',
      img_2: 'https://qx-shooz.myshopify.com/cdn/shop/files/text-logo-2.png?v=1731499378&width=1920'
    },
    { id: 2,
      img: 'https://qx-shooz.myshopify.com/cdn/shop/files/text-logo-3.png?v=1731499378&width=1920',
      img_2: 'https://qx-shooz.myshopify.com/cdn/shop/files/text-logo-11.png?v=1731499961&width=1920'
    },
    { id: 3,
      img: 'https://qx-shooz.myshopify.com/cdn/shop/files/text-logo-5.png?v=1731499378&width=1920',
      img_2: 'https://qx-shooz.myshopify.com/cdn/shop/files/text-logo-6.png?v=1731499378&width=1920'
    },
    { id: 4,
      img: 'https://qx-shooz.myshopify.com/cdn/shop/files/text-logo-7.png?v=1731499378&width=1920',
      img_2: 'https://qx-shooz.myshopify.com/cdn/shop/files/text-logo-8.png?v=1731499379&width=1920'
    },
    { id: 5,
      img: 'https://qx-shooz.myshopify.com/cdn/shop/files/text-logo-9.png?v=1731499378&width=1920',
      img_2: 'https://qx-shooz.myshopify.com/cdn/shop/files/text-logo-10.png?v=1731499378&width=1920'
    }
  ]

  const recet_post = [
    { id: 1,
      img: 'https://qx-shooz.myshopify.com/cdn/shop/articles/blog-1.png?v=1731500921&width=360',
      date: 'Oct 28 2024',
      comment: '0 Comments',
      title: 'Eco-Friendly Footwear: Sustainable Style'
    },
    { id: 2,
      img: 'https://qx-shooz.myshopify.com/cdn/shop/articles/blog-6.png?v=1731500962&width=360',
      date: 'Oct 17 2024',
      comment: '0 Comments',
      title: 'The Ultimate Guide to Sneaker Care'
    },
    { id: 3,
      img: 'https://qx-shooz.myshopify.com/cdn/shop/articles/blog-5.png?v=1731500994&width=360',
      date: 'Oct 17 2024',
      comment: '0 Comments',
      title: 'How to Style Your Favorite Sneakers'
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

      <Swiper
          modules={[Pagination, Autoplay, EffectFade]}
          spaceBetween={0}
          slidesPerView={1}
          pagination={{ clickable: true }}
          autoplay={{ delay: 5000 }}
          loop={true}
        >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div 
              className="home-image" 
              style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url(${slide.img})` }}
            >
              <div 
                className="home-image-container" 
                style={{ justifyContent: slide.position === 'start' ? 'flex-start' : 'flex-end' }}
              >
                <div className="home-image-item">
                  <div className="home-image-container">
                    <div className="home-image-item">
                      <p>{slide.pre_title}</p>
                      <h2>{slide.title}</h2>
                      <h4>{slide.description}</h4>
                      <div className="home-image-btn">
                        <a href="">
                          Shop Now <i className="fa-solid fa-arrow-right"></i>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="category">
        <div className="category-container">
          {collection.map((item) => (
            <div className="men-category" key={item.id}>
              <a href="">
                <div className="men-category-cover">
                  <img src={item.img} alt="" />
                </div>
              </a>
              <div className="men-category-description">
                <p>{item.pre_title}</p>
                <h2>{item.title}</h2>
                <a href="">SHOP NOW</a>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="sneaker-kicks">
        <div className="sneaker-kicks-container">
          <div className="sneaker-kicks-title">
            <p>The latest trends in athletic footwear</p>
            <h2>Sneakers & Kicks</h2>
          </div>
          <div className="sneaker-kicks-list">
            <ul>
              <li><a href="">FEATURES</a></li>
              <li><a href="">NEW ARRIVALS</a></li>
              <li><a href="">BEST SELLER</a></li>
            </ul>
          </div>
          <div className="features-list-container">
            <Swiper
              modules={[Autoplay]}
              spaceBetween={20}
              slidesPerView={4}
              grabCursor={true}
              autoplay={{
                delay: 500000,
                disableOnInteraction: false,
              }}
              loop={true}
              centeredSlides={true}
              breakpoints={{
                320: { slidesPerView: 1.2, centeredSlides: true },
                500: { slidesPerView: 2, centeredSlides: false },
                768: { slidesPerView: 2, centeredSlides: false },
                1024: { slidesPerView: 3, centeredSlides: false },
                1200: { slidesPerView: 4, centeredSlides: false }
              }}
            >
              {arrival_list.map((item) => (
                <SwiperSlide key={item.id}>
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
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>

      <div className="discover">
        <div className="discover-container">
          <div className="discover-description">
            <span>Comfort Meets Fashion</span>
            <h2>Discover shoes that look great and feel even better</h2>
            <p>Our collection features comfortable and stylish footwear designed to keep your feet happy all day long.</p>
            <div className="home-image-btn">
              <a href="">
                Shop Now <i className="fa-solid fa-arrow-right"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="offer">
        <div className="offer-animation">
          <p>Get 15% off your first purchase when you sign up for our newsletter. Use code NEWSHOES15</p>
          <p>Buy one pair of shoes, get the second pair 50% off. Use code BOGO50</p>
          <p>Enjoy 20% off your entire order with the code SHOEFRESH20</p>
        </div>
        <div className="offer-animation">
          <p>Get 15% off your first purchase when you sign up for our newsletter. Use code NEWSHOES15</p>
          <p>Buy one pair of shoes, get the second pair 50% off. Use code BOGO50</p>
          <p>Enjoy 20% off your entire order with the code SHOEFRESH20</p>
        </div>
        <div className="offer-animation">
          <p>Get 15% off your first purchase when you sign up for our newsletter. Use code NEWSHOES15</p>
          <p>Buy one pair of shoes, get the second pair 50% off. Use code BOGO50</p>
          <p>Enjoy 20% off your entire order with the code SHOEFRESH20</p>
        </div>
      </div>

      <div className="boots-and-booties">
        <div className="boots-and-booties-container">
          <div className="boots-and-booties-title">
            <span>Stylish and comfortable for every season</span>
            <h2>Boots & Booties</h2>
            <p>Check out our collection of the top New Products that encourage conversion.</p>
          </div>
          <div className="boots-and-booties-list">
            <Swiper
              modules={[Autoplay]}
              spaceBetween={20}
              slidesPerView={4}
              autoplay={{
                delay: 3000,
                disableOnInteraction: false,
              }}
              loop={true}
              centeredSlides={true}
              breakpoints={{
                320: { slidesPerView: 1.2, centeredSlides: true },
                500: { slidesPerView: 2, centeredSlides: false },
                768: { slidesPerView: 2, centeredSlides: false },
                1024: { slidesPerView: 3, centeredSlides: false },
                1200: { slidesPerView: 4, centeredSlides: false }
              }}
            >
              {boots_and_booties_list.map((item) => (
                <SwiperSlide key={item.id}> 
                  <div className="boots-and-booties-item">
                    <a href="">
                      <img src={item.img} alt={item.category} />
                    </a>
                    <div className="shop-now">
                      <a href="">
                        {item.category} <p>8</p>
                      </a>
                    </div>
                  </div>
                </SwiperSlide>
              ))} 
            </Swiper>
          </div>
        </div>
      </div>

      <div className="timeless-styes">
        <div className="timeless-styes-container">
          <div className="timeless-styes-title">
            <span>Fashion Sneakers</span>
            <h2>Timeless styles for everyday wear</h2>
            <p>High-performance footwear for sports and workouts</p>
          </div>
          <div className="timeless-styes-list">
            {timeless_style_list.map((item) => (
              <div className="timeless-styes-item" key={item.id}>
                <a href="">
                  <img src={item.img} alt="" />
                </a>
                <div className="timeless-styes-des">
                  <p>{item.pre_title}</p>
                  <h2>{item.title}</h2>
                  <a href="">shop now</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="timeless-styes-2">
        <div className="timeless-styes-2-container">
            <div className="timeless-styes-2-list">
              {timeless_style_2_list.map((item) => (
                <div className="timeless-styes-2-item" key={item.id}>
                  <a href="">
                    <img src={item.img} alt="" />
                  </a>
                  <div className="timeless-styes-des">
                    <p>{item.pre_title}</p>
                    <h2>{item.title}</h2>
                    <a href="">shop now</a>
                  </div>
                </div>
              ))}
            </div>
          </div>
      </div>

      <div className="discount">
        <div className="discount-container">
          <div className="discount-title">
            <span>Season's End Sale</span>
            <h2>Huge discounts on last season's styles</h2>
            <p>Himenaeos nascetur tristique consequat mus ad. Accumsan fringilla in laoreet id bibendum et.</p>
          </div>
          <div className="discount-main-list">
            <div className="discount-list">
              <div className="discount-item">
                <div className="discount-item-image">
                  <a href="">
                    <img src="https://qx-shooz.myshopify.com/cdn/shop/files/product-4_a9f5532a-47cd-4f32-8958-57ee765f0a27.jpg?v=1731311278&width=150" alt="" />
                  </a>
                </div>
                <div className="discount-item-des">
                  <a href="">Classic White Tennis Sneakers</a>
                  <p>$25.00</p>
                </div>
              </div>
              <div className="discount-item">
                <div className="discount-item-image">
                  <a href="">
                    <img src="https://qx-shooz.myshopify.com/cdn/shop/files/product-17.jpg?v=1731315215&width=150" alt="" />
                  </a>
                </div>
                <div className="discount-item-des">
                  <a href="">Waterproof Hiking Boots</a>
                  <p>$25.00</p>
                </div>
              </div>
              <div className="discount-item">
                <div className="discount-item-image">
                  <a href="">
                    <img src="https://qx-shooz.myshopify.com/cdn/shop/files/product-3_be4a38ab-621f-46d5-a126-3488687e10f6.jpg?v=1731311211&width=150" alt="" />
                  </a>
                </div>
                <div className="discount-item-des">
                  <a href="">Classic Leather Sneakers</a>
                  <p>$25.00</p>
                </div>
              </div>
            </div>
            <div className="discount-list">
              <div className="discount-item">
                <div className="discount-item-image">
                  <a href="">
                    <img src="https://qx-shooz.myshopify.com/cdn/shop/files/product-4_a9f5532a-47cd-4f32-8958-57ee765f0a27.jpg?v=1731311278&width=150" alt="" />
                  </a>
                </div>
                <div className="discount-item-des">
                  <a href="">Classic White Tennis Sneakers</a>
                  <p>$25.00</p>
                </div>
              </div>
              <div className="discount-item">
                <div className="discount-item-image">
                  <a href="">
                    <img src="https://qx-shooz.myshopify.com/cdn/shop/files/product-17.jpg?v=1731315215&width=150" alt="" />
                  </a>
                </div>
                <div className="discount-item-des">
                  <a href="">Waterproof Hiking Boots</a>
                  <p>$25.00</p>
                </div>
              </div>
              <div className="discount-item">
                <div className="discount-item-image">
                  <a href="">
                    <img src="https://qx-shooz.myshopify.com/cdn/shop/files/product-3_be4a38ab-621f-46d5-a126-3488687e10f6.jpg?v=1731311211&width=150" alt="" />
                  </a>
                </div>
                <div className="discount-item-des">
                  <a href="">Classic Leather Sneakers</a>
                  <p>$25.00</p>
                </div>
              </div>
            </div>
            <div className="discount-list">
              <div className="discount-item">
                <div className="discount-item-image">
                  <a href="">
                    <img src="https://qx-shooz.myshopify.com/cdn/shop/files/product-4_a9f5532a-47cd-4f32-8958-57ee765f0a27.jpg?v=1731311278&width=150" alt="" />
                  </a>
                </div>
                <div className="discount-item-des">
                  <a href="">Classic White Tennis Sneakers</a>
                  <p>$25.00</p>
                </div>
              </div>
              <div className="discount-item">
                <div className="discount-item-image">
                  <a href="">
                    <img src="https://qx-shooz.myshopify.com/cdn/shop/files/product-17.jpg?v=1731315215&width=150" alt="" />
                  </a>
                </div>
                <div className="discount-item-des">
                  <a href="">Waterproof Hiking Boots</a>
                  <p>$25.00</p>
                </div>
              </div>
              <div className="discount-item">
                <div className="discount-item-image">
                  <a href="">
                    <img src="https://qx-shooz.myshopify.com/cdn/shop/files/product-3_be4a38ab-621f-46d5-a126-3488687e10f6.jpg?v=1731311211&width=150" alt="" />
                  </a>
                </div>
                <div className="discount-item-des">
                  <a href="">Classic Leather Sneakers</a>
                  <p>$25.00</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="save-big">
        <div className="save-big-container">
          <div className="save-big-des">
            <span>Our most popular styles</span>
            <h2>Save big on shoes from last season</h2>
            <p className='p1'>Morbi natoque id finibus natoque sapien turpis elementum maximus. Sociosqu auctor a urna consequat laoreet nisi accumsan magna. Adipiscing vulputate nec euismod, a aliquam enim. Mi facilisi ex est habitant lacus sagittis vitae.</p>
            <p>Molestie dolor mus vitae penatibus sed lectus convallis ut neque. Leo elementum euismod penatibus cras sociosqu aliquet tellus.</p>
            <div className="home-image-btn">
              <a href="">
                Shop Now <i className="fa-solid fa-arrow-right"></i>
              </a>
            </div>
          </div>
          <div className="save-big-img">
            <img src="https://qx-shooz.myshopify.com/cdn/shop/files/video-pic.png?v=1731407733&width=720" alt="" />
          </div>
        </div>
      </div>
      <div className="discover-store">
        <div className="discover-store-h3">
          <h3>Discover Our Stores: Your Local Shoe Haven</h3>
        </div>
        <div className="discover-store-a">
          <a href="">Find Store</a>
        </div>
      </div>

      <div className="customer-feedback">
        <div className="customer-feedback-container">
          <div className="customer-feedback-title">
            <h2>Customer Feedback Highlights</h2>
            <p>Laoreet ridiculus congue magna malesuada phasellus condimentum taciti mus primis.</p>
          </div>
          <div className="brand-logo-list">
            <Swiper
              modules={[Autoplay]}
              slidesPerView={5}
              grabCursor={true}
              autoplay={{
                delay: 500000,
                disableOnInteraction: false,
              }}
              loop={true}
              centeredSlides={true}
              breakpoints={{
                320: { slidesPerView: 2, centeredSlides: true },
                768: { slidesPerView: 3, centeredSlides: false },
                1024: { slidesPerView: 4, centeredSlides: false },
                1200: { slidesPerView: 5, centeredSlides: false }
              }}
            >
              {brand_logo.map((item) => (
                <SwiperSlide key={item.id}>
                  <div className="brand-logo-item">
                    <a href="">
                      <img src={item.img} alt="" />
                    </a>
                    <a href="">
                      <img src={item.img_2} alt="" />
                    </a>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>

      <div className="recent-posts">
        <div className="recent-posts-container">
          <div className="recent-posts-title">
            <span>From The Blog</span>
            <h2>Recently Our Posts</h2>
            <p>Sit amet conse ctetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
          </div>
          <div className="post-container">
            <div className="recent-post-main">
              <a href="">
                <img src="https://qx-shooz.myshopify.com/cdn/shop/articles/blog-2.png?v=1731500928&width=720" alt="" />
              </a>
              <div className="recent-post-main-des">
                <div className="date-comment">
                  <p>Oct 28 2024</p>
                  <p className='comment'><i className="fa-regular fa-message"></i> 0 Comments</p>
                </div>
                <a href="">The Future Of Footwear: A Look Ahead</a>
              </div>
            </div>
            <div className="recent-posts-list">
              {recet_post.map((item) => (
                <div className="recent-posts-item" key={item.id}>
                  <div className="recent-posts-item-img">
                    <a href="">
                      <img src={item.img} alt="" />
                    </a>
                  </div>
                  <div className="recent-posts-item-des">
                    <div className="item-date-comment">
                      <p>{item.date}</p>
                      <p className='comment'><i className="fa-regular fa-message"></i> {item.comment}</p>
                    </div>
                    <a href="">{item.title}</a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="subscribe">
        <div className="subscribe-container">
          <div className="subscribe-des">
            <h2>subscribe to our news articals</h2>
            <div className="input-btn">
              <input type="email" placeholder="Your email"/>
              <button>SUBSCRIBE</button>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-top">
      </div>

      <Footer/>
    </>
  )
}

export default Home