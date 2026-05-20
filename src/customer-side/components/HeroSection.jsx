function HeroSection() {
  function handleShopNow() {
    const section = document.getElementById("products-section");
    if (section) {
      const top = section.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
  }
  return (
    <div className="hero" id="hero-section">
      <div className="hero-content">
        <h1>Handcrafted with Love, Made Just for You.</h1>
        <p>
          Every bow, bracelet, locket, and charm is handmade to add a soft
          elegance to your everyday style.
        </p>
        <button className="hero-btn" onClick={handleShopNow}>
          Shop Now
        </button>
      </div>
    </div>
  );
}

export default HeroSection;
