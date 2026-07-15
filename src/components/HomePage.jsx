"use client";

import { useState } from "react";
import Image from "next/image";

export default function HomePage() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isReserveModalOpen, setIsReserveModalOpen] = useState(false);
  
  // Reservation Form State
  const [reserveStatus, setReserveStatus] = useState("");
  const [reserveLoading, setReserveLoading] = useState(false);
  
  // Subscribe Form State
  const [subscribeStatus, setSubscribeStatus] = useState("");
  const [subscribeLoading, setSubscribeLoading] = useState(false);
  const [email, setEmail] = useState("");

  const handleReserveSubmit = async (e) => {
    e.preventDefault();
    setReserveLoading(true);
    setReserveStatus("");
    
    try {
      const res = await fetch("/api/reserve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: e.target.name.value,
          date: e.target.date.value,
          time: e.target.time.value,
          guests: e.target.guests.value,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setReserveStatus("Reservation confirmed! See you soon.");
        e.target.reset();
        setTimeout(() => {
          setIsReserveModalOpen(false);
          setReserveStatus("");
        }, 3000);
      }
    } catch (error) {
      setReserveStatus("Failed to submit. Please try again.");
    } finally {
      setReserveLoading(false);
    }
  };

  const handleSubscribeSubmit = async (e) => {
    e.preventDefault();
    setSubscribeLoading(true);
    setSubscribeStatus("");
    
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (data.success) {
        setSubscribeStatus("Thank you for subscribing to Ivora updates!");
        setEmail("");
        setTimeout(() => setSubscribeStatus(""), 3000);
      }
    } catch (error) {
      setSubscribeStatus("Failed to subscribe. Please try again.");
    } finally {
      setSubscribeLoading(false);
    }
  };

  return (
    <>
      {/* Nav */}
      <nav className="navbar">
        <div className="nav-links left-links desktop-only">
          <a href="#home">Home</a>
          <a href="#menu">Our Menu</a>
          <a href="#about">About Us</a>
        </div>
        <div className="logo">
          <img src="/assets/images/logo.png" alt="Ivora Logo" className="navbar-logo" />
        </div>
        <div className="nav-links right-links desktop-only">
          <a href="#gallery">Gallery</a>
          <a href="#reservations">Reservations</a>
          <a href="#contact">Contact</a>
        </div>
        <button className="mobile-menu-btn" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? "✕" : "☰"}
        </button>

        {/* Mobile Menu Drawer */}
        {isMobileMenuOpen && (
          <div className="mobile-menu-drawer">
            <a href="#home" onClick={() => setIsMobileMenuOpen(false)}>Home</a>
            <a href="#menu" onClick={() => setIsMobileMenuOpen(false)}>Our Menu</a>
            <a href="#about" onClick={() => setIsMobileMenuOpen(false)}>About Us</a>
            <a href="#gallery" onClick={() => setIsMobileMenuOpen(false)}>Gallery</a>
            <a href="#reservations" onClick={() => setIsMobileMenuOpen(false)}>Reservations</a>
            <a href="#contact" onClick={() => setIsMobileMenuOpen(false)}>Contact</a>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-content">
          <div className="eyebrow-pill">Multicuisine · Made For Every Table</div>
          <h1 className="hero-headline">Flavors From Everywhere,<br />Served Like Home</h1>
          <a href="#reservations" className="circular-cta">
            <span className="cta-text">RESERVE<br />A TABLE</span>
            <span className="cta-arrow">↓</span>
          </a>
        </div>
        <div className="hero-image-wrapper">
          <img src="/assets/images/hero_interior.png" alt="Warm multicuisine restaurant interior" className="full-width-img" />
        </div>
      </section>

      {/* Reservation Strip */}
      <section id="reservations" className="reservation-strip maroon-band">
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}>
          <img src="/assets/images/logo.png" alt="Ivora Logo" className="section-logo" />
        </div>
        <div className="reservation-content">
          <h2>Reserve your table — taste the difference</h2>
          <button className="primary-btn" onClick={() => setIsReserveModalOpen(true)}>RESERVE YOUR TABLE</button>
        </div>
        <div className="reservation-photos">
          <img src="/assets/images/reservation_1.png" alt="Friends enjoying meal" className="stacked-img top-img" />
          <img src="/assets/images/reservation_2.png" alt="Family dinner" className="stacked-img bottom-img" />
        </div>
        <div className="menu-slider-chips">
          <div className="chip"><span className="num">01</span> North Indian</div>
          <div className="chip"><span className="num">02</span> Chinese & Oriental</div>
          <div className="chip"><span className="num">03</span> Continental</div>
          <div className="chip"><span className="num">04</span> Tandoor & Grills</div>
          <div className="chip"><span className="num">05</span> Beverages</div>
          <div className="chip"><span className="num">06</span> Desserts</div>
        </div>
      </section>

      {/* Reservation Modal */}
      {isReserveModalOpen && (
        <div className="modal-overlay" style={{
          position: "fixed", top: 0, left: 0, right: 0, bottom: 0, 
          backgroundColor: "rgba(0,0,0,0.8)", zIndex: 1000, display: "flex", 
          justifyContent: "center", alignItems: "center"
        }}>
          <div className="modal-content" style={{
            backgroundColor: "var(--bg-cream)", padding: "3rem", borderRadius: "12px", 
            width: "90%", maxWidth: "500px", color: "var(--text-ink)", position: "relative"
          }}>
            <button 
              onClick={() => setIsReserveModalOpen(false)}
              style={{ position: "absolute", top: "15px", right: "20px", background: "none", border: "none", fontSize: "1.5rem", cursor: "pointer" }}
            >
              ×
            </button>
            <h2 style={{ marginBottom: "1.5rem", fontSize: "2rem" }}>Book a Table</h2>
            <form onSubmit={handleReserveSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <input type="text" name="name" placeholder="Your Name" required style={{ padding: "0.8rem", border: "1px solid #ccc", borderRadius: "4px" }} />
              <input type="date" name="date" required style={{ padding: "0.8rem", border: "1px solid #ccc", borderRadius: "4px" }} />
              <input type="time" name="time" required style={{ padding: "0.8rem", border: "1px solid #ccc", borderRadius: "4px" }} />
              <input type="number" name="guests" placeholder="Number of Guests" min="1" max="20" required style={{ padding: "0.8rem", border: "1px solid #ccc", borderRadius: "4px" }} />
              <button type="submit" className="primary-btn" disabled={reserveLoading} style={{ marginTop: "1rem" }}>
                {reserveLoading ? "BOOKING..." : "CONFIRM RESERVATION"}
              </button>
              {reserveStatus && <p style={{ color: "var(--accent-red)", fontWeight: "600", marginTop: "1rem" }}>{reserveStatus}</p>}
            </form>
          </div>
        </div>
      )}

      {/* About Section */}
      <section id="about" className="about-section">
        <div className="about-layout">
          <div className="about-text">
            <div className="eyebrow">KNOW ABOUT US</div>
            <h2>Bringing the world's flavors to one table in the heart of Ranchi</h2>
            <p>Ivora sits in Lalpur as a casual, multicuisine kitchen — North Indian, Chinese, and Continental menus made for everyday moments, not just special occasions. Come as a family on a Tuesday, or celebrate a birthday on a Saturday — the table's always set.</p>
            <button className="secondary-btn">READ OUR STORY</button>
            <div className="avatar-row">
              <div className="avatars">
                <div className="avatar"></div>
                <div className="avatar"></div>
                <div className="avatar"></div>
              </div>
              <span className="avatar-text">Satisfied Customers — hundreds of happy regulars</span>
            </div>
          </div>
          <div className="about-image">
            <img src="/assets/images/about_group.png" alt="Group of people sharing a meal" />
          </div>
        </div>
      </section>

      {/* Menu Preview */}
      <section id="menu" className="menu-preview">
        <div className="eyebrow text-center">DISCOVER OUR MENU</div>
        <h2 className="text-center">Your next favorite meal awaits</h2>
        
        <div className="category-cards">
          <div className="card">
            <img src="/assets/images/dish_butter_chicken.png" alt="Main Course" className="card-image" />
            <h3>Main Course</h3>
            <p>Rich curries and tandoor classics</p>
          </div>
          <div className="card">
            <img src="/assets/images/dish_soup_salad.png" alt="Soups & Salads" className="card-image" />
            <h3>Soups & Salads</h3>
            <p>Light starts, full of flavor</p>
          </div>
          <div className="card highlighted">
            <img src="/assets/images/dish_hakka_noodles.png" alt="Chinese & Oriental" className="card-image" />
            <h3>Chinese & Oriental</h3>
            <p>Wok-tossed favorites, done right</p>
          </div>
          <div className="card">
            <img src="/assets/images/dish_mocktails.png" alt="Beverages & Desserts" className="card-image" />
            <h3>Beverages & Desserts</h3>
            <p>Sweet, cool, and worth the wait</p>
          </div>
        </div>
      </section>

      {/* Gallery Band */}
      <section id="gallery" className="gallery-band maroon-band">
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}>
          <img src="/assets/images/logo.png" alt="Ivora Logo" className="section-logo" />
        </div>
        <div className="gallery-header">
          <div className="eyebrow light">A FEAST FOR THE EYES</div>
          <h2>Taste the vibes through our gallery</h2>
        </div>
        
        <div className="tilted-cards-row">
          <div className="tilted-card">
            <img src="/assets/images/dish_butter_chicken.png" alt="Butter Chicken" />
            <div className="dish-label">Butter Chicken</div>
          </div>
          <div className="tilted-card">
            <img src="/assets/images/dish_hakka_noodles.png" alt="Hakka Noodles" />
            <div className="dish-label">Hakka Noodles</div>
          </div>
          <div className="tilted-card">
            <img src="/assets/images/dish_paneer_tikka.png" alt="Paneer Tikka" />
            <div className="dish-label">Paneer Tikka</div>
          </div>
          <div className="tilted-card">
            <img src="/assets/images/dish_chilli_chicken.png" alt="Chilli Chicken" />
            <div className="dish-label">Chilli Chicken</div>
          </div>
          <div className="tilted-card">
            <img src="/assets/images/dish_mocktails.png" alt="Mocktails" />
            <div className="dish-label">Mocktails</div>
          </div>
          <div className="tilted-card">
            <img src="/assets/images/dish_continental.png" alt="Continental Platter" />
            <div className="dish-label">Continental Platter</div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials">
        <div className="eyebrow text-center">CUSTOMER REVIEWS</div>
        <h2 className="text-center">Where every visit feels like coming home</h2>
        
        <div className="marquee-container">
          <div className="marquee-content">
            {/* Real Google Reviews */}
            <div className="review-card">
              <div className="stars">★★★★★</div>
              <p>"Ivora Restaurant offers a wonderful dining experience with its elegant ambiance, flavorful dishes, and attentive service. The menu features a great variety, and each dish is thoughtfully prepared."</p>
              <div className="reviewer">
                <span className="name">M. Minal</span>
              </div>
            </div>
            <div className="review-card highlighted">
              <div className="stars">★★★★★</div>
              <p>"Had a wonderful birthday bash here. Beautiful decoration done by the staff. Sumeet and Suraj were very humble hosts. Nice happening place with friends and loved ones."</p>
              <div className="reviewer">
                <span className="name">Dr. Megha Lakra</span>
              </div>
            </div>
            <div className="review-card">
              <div className="stars">★★★★★</div>
              <p>"It's a good place for lunch or dinner with family, friends, and couples. Overall nice experience with them. Food, price, atmosphere, ambience, and staff are all excellent."</p>
              <div className="reviewer">
                <span className="name">S. Saimy</span>
              </div>
            </div>
            <div className="review-card">
              <div className="stars">★★★★☆</div>
              <p>"Great place to hang out in Ranchi. Love the aesthetic decor, and the Chinese menu options are highly recommended. A solid place for gatherings."</p>
              <div className="reviewer">
                <span className="name">Sneha Gupta</span>
              </div>
            </div>
            <div className="review-card">
              <div className="stars">★★★★☆</div>
              <p>"Awesome restaurant, good food, good view, do try starters. We had a great time celebrating a family get-together."</p>
              <div className="reviewer">
                <span className="name">Ankit Roy</span>
              </div>
            </div>

            {/* Duplicate for Seamless Loop */}
            <div className="review-card">
              <div className="stars">★★★★★</div>
              <p>"Ivora Restaurant offers a wonderful dining experience with its elegant ambiance, flavorful dishes, and attentive service. The menu features a great variety, and each dish is thoughtfully prepared."</p>
              <div className="reviewer">
                <span className="name">M. Minal</span>
              </div>
            </div>
            <div className="review-card highlighted">
              <div className="stars">★★★★★</div>
              <p>"Had a wonderful birthday bash here. Beautiful decoration done by the staff. Sumeet and Suraj were very humble hosts. Nice happening place with friends and loved ones."</p>
              <div className="reviewer">
                <span className="name">Dr. Megha Lakra</span>
              </div>
            </div>
            <div className="review-card">
              <div className="stars">★★★★★</div>
              <p>"It's a good place for lunch or dinner with family, friends, and couples. Overall nice experience with them. Food, price, atmosphere, ambience, and staff are all excellent."</p>
              <div className="reviewer">
                <span className="name">S. Saimy</span>
              </div>
            </div>
            <div className="review-card">
              <div className="stars">★★★★☆</div>
              <p>"Great place to hang out in Ranchi. Love the aesthetic decor, and the Chinese menu options are highly recommended. A solid place for gatherings."</p>
              <div className="reviewer">
                <span className="name">Sneha Gupta</span>
              </div>
            </div>
            <div className="review-card">
              <div className="stars">★★★★☆</div>
              <p>"Awesome restaurant, good food, good view, do try starters. We had a great time celebrating a family get-together."</p>
              <div className="reviewer">
                <span className="name">Ankit Roy</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="maroon-band">
        <div className="footer-content">
          <div className="footer-top">
            <div className="newsletter">
              <h3>Get tasty updates straight to your inbox</h3>
              <form className="subscribe-form" onSubmit={handleSubscribeSubmit}>
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  required 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <button type="submit" disabled={subscribeLoading}>
                  {subscribeLoading ? "SUBSCRIBING..." : "SUBSCRIBE NOW"}
                </button>
              </form>
              {subscribeStatus && <p style={{ marginTop: "1rem", color: "var(--gold-hairline)" }}>{subscribeStatus}</p>}
            </div>
            <div className="footer-links">
              <div className="link-column">
                <h4>Location</h4>
                <p>Sandhya Tower, Near Dangratoli Chowk, Ajit Enclave, Purulia Road<br />Lalpur, Ranchi – 834001, Jharkhand</p>
              </div>
              <div className="link-column">
                <h4>Quick Links</h4>
                <a href="#home">Home</a>
                <a href="#menu">Our Menu</a>
                <a href="#about">About Us</a>
                <a href="#reservations">Reservations</a>
              </div>
              <div className="link-column">
                <h4>Follow Us</h4>
                <a href="https://www.instagram.com/ivoraranchi/?hl=en" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                  </svg>
                  Instagram
                </a>
              </div>
            </div>
          </div>
          <div className="oversized-wordmark">
            <img src="/assets/images/logo.png" alt="Ivora Logo" className="footer-logo" />
          </div>
        </div>
      </footer>
    </>
  );
}
