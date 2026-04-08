import { useNavigate } from "react-router-dom"

function Home() {
  const navigate = useNavigate()

  return (
    <>
      <style>
        {`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          font-family: "Poppins", sans-serif;
        }

        .home-container {
          text-align: center;
        }

        /* NAVBAR */
        .navbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 15px 40px;
          background: rgba(0,0,0,0.8);
          color: white;
          position: fixed;
          width: 100%;
          top: 0;
          z-index: 10;
        }

        .logo {
          font-size: 1.3rem;
          font-weight: 600;
        }

        /* HERO */
        .hero {
          height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          color: white;
        }

        .hero-overlay {
          position: absolute;
          width: 100%;
          height: 100%;
          background: rgba(0,0,0,0.7); /* darker overlay for clarity */
        }

        .hero-content {
          position: relative;
          max-width: 750px;
          z-index: 2;
        }

        .hero h1 {
          font-size: 3rem;
          margin-bottom: 20px;
        }

        .hero p {
          font-size: 1.2rem;
          margin-bottom: 30px;
        }

        /* BUTTONS */
        .btn {
          padding: 12px 25px;
          border-radius: 8px;
          cursor: pointer;
          font-size: 1rem;
          margin: 5px;
          transition: 0.3s;
        }

        .btn-login {
          background: transparent;
          border: 2px solid white;
          color: white;
        }

        .btn-login:hover {
          background: white;
          color: black;
        }

        .btn-primary {
          background: linear-gradient(45deg, #ff7a18, #ffb347);
          border: none;
          color: white;
          font-weight: bold;
        }

        .btn-primary:hover {
          transform: scale(1.05);
        }

        /* FEATURES */
        .features {
          padding: 80px 20px;
        }

        .features h2 {
          margin-bottom: 40px;
        }

        .features-grid {
          display: flex;
          flex-direction: column;
          gap: 20px;
          max-width: 900px;
          margin: auto;
        }

        /* CARD */
        .feature-card {
          display: flex;
          align-items: center;
          gap: 20px;
          background: rgba(255, 255, 255, 0.75);
          padding: 20px;
          border-radius: 12px;
          backdrop-filter: blur(6px);
          box-shadow: 0 4px 15px rgba(0,0,0,0.1);
          transition: 0.3s;
          text-align: left;
        }

        .feature-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 25px rgba(0,0,0,0.15);
        }

        .feature-card img {
          width: 60px;
          height: 60px;
        }

        .feature-card h3 {
          margin-bottom: 8px;
        }

        /* FOOTER */
        .footer {
          padding: 20px;
          background: #111;
          color: white;
        }
        `}
      </style>

      <div className="home-container">

        {/* NAVBAR */}
        <header className="navbar">
          <h2 className="logo">🌟 Indian Heritage Explorer</h2>

          <button 
            className="btn btn-login"
            onClick={() => navigate("/login")}
          >
            Login / Sign Up
          </button>
        </header>

        {/* HERO */}
        <section
          className="hero"
          style={{
            backgroundImage: `url("https://wallpapercave.com/wp/wp6949513.jpg")`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat"
          }}
        >
          <div className="hero-overlay"></div>

          <div className="hero-content">
            <h1>Discover India's Timeless Cultural Legacy</h1>
            <p>
              Explore monuments, traditions, and immersive heritage experiences.
            </p>

            <button
              className="btn btn-primary"
              onClick={() => navigate("/explore")}
            >
              Start Your Journey →
            </button>
          </div>
        </section>

        {/* FEATURES */}
        <section className="features">
          <h2>Experience Heritage Like Never Before</h2>

          <div className="features-grid">

            <div className="feature-card">
              <img src="https://cdn-icons-png.flaticon.com/512/684/684908.png" />
              <div>
                <h3>Explore Monuments</h3>
                <p>Discover historical landmarks with rich stories and visuals.</p>
              </div>
            </div>

            <div className="feature-card">
              <img src="https://cdn-icons-png.flaticon.com/512/1995/1995574.png" />
              <div>
                <h3>Virtual Tours</h3>
                <p>Experience immersive 360° heritage tours.</p>
              </div>
            </div>

            <div className="feature-card">
              <img src="https://cdn-icons-png.flaticon.com/512/1380/1380338.png" />
              <div>
                <h3>Community</h3>
                <p>Connect with historians and enthusiasts.</p>
              </div>
            </div>

            <div className="feature-card">
              <img src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png" />
              <div>
                <h3>Multi-Role Platform</h3>
                <p>Personalized experiences for all users.</p>
              </div>
            </div>

          </div>
        </section>

        {/* FOOTER */}
        <footer className="footer">
          <p>© 2024 Indian Heritage Explorer</p>
          <p>Preserving India's Cultural Legacy 🇮🇳</p>
        </footer>

      </div>
    </>
  )
}

export default Home