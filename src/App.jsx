import { useState, useEffect, useRef } from "react";

const services = [
  {
    icon: "❄️",
    title: "AC Repair & Service",
    desc: "Full AC diagnostics, gas refilling, PCB repair, and seasonal maintenance.",
  },
  {
    icon: "🧊",
    title: "Refrigerator Repair",
    desc: "Cooling issue fixing, compressor replacement, and thermostat repair.",
  },
  {
    icon: "🔥",
    title: "Stove & Burner Repair",
    desc: "Gas stove cleaning, burner repair, and ignition fixing.",
  },
  {
    icon: "🏭",
    title: "Deep Freezer Service",
    desc: "Commercial deep freezer repair and maintenance.",
  },
  {
    icon: "🍽️",
    title: "Commercial Equipment",
    desc: "Restaurant and industrial kitchen equipment repair service.",
  },
  {
    icon: "🔧",
    title: "Installation & AMC",
    desc: "Professional appliance installation and maintenance plans.",
  },
];

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold }
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);

  return [ref, inView];
}

function AnimSection({ children, delay = 0 }) {
  const [ref, inView] = useInView();

  return (
    <div
      ref={ref}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0px)" : "translateY(40px)",
        transition: `all 0.7s ease ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [scrolled, setScrolled] = useState(false);

  const [showModal, setShowModal] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "",
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);

    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });

    setMenuOpen(false);
  };

  const handleBooking = () => {
    const message = `Hii, I want service support.

Name: ${formData.name}
Phone: ${formData.phone}
Service: ${formData.service}`;

    const whatsappURL = `https://wa.me/918286357442?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappURL, "_blank");

    setShowModal(false);
  };

  const theme = {
    bg: darkMode ? "#0b0f1a" : "#f5f7fb",
    card: darkMode ? "#131826" : "#ffffff",
    text: darkMode ? "#f0ede6" : "#111111",
    sub: darkMode ? "#cfcfcf" : "#555555",
    border: darkMode ? "#ffffff10" : "#00000010",
    nav: darkMode ? "#0b0f1af0" : "#ffffffee",
  };

  return (
    <div
      style={{
        background: theme.bg,
        color: theme.text,
        fontFamily: "'Segoe UI', sans-serif",
        overflowX: "hidden",
        transition: "0.3s",
      }}
    >
      <style>{`
        *{
          margin:0;
          padding:0;
          box-sizing:border-box;
        }

        html{
          scroll-behavior:smooth;
        }

        body{
          background:${theme.bg};
        }

        .container{
          max-width:1200px;
          margin:auto;
          padding:0 20px;
        }

        .nav-link{
          cursor:pointer;
          font-size:0.95rem;
          font-weight:600;
          text-transform:uppercase;
          transition:0.3s;
        }

        .nav-link:hover{
          color:#ff7b29;
        }

        .btn-primary{
          border:none;
          background:linear-gradient(135deg,#ff6b00,#ff9d42);
          color:white;
          padding:14px 28px;
          border-radius:12px;
          cursor:pointer;
          font-size:0.95rem;
          font-weight:700;
          transition:0.3s;
        }

        .btn-primary:hover{
          transform:translateY(-3px);
        }

        .btn-outline{
          border:2px solid #ff7b29;
          background:transparent;
          color:${theme.text};
          padding:12px 28px;
          border-radius:12px;
          cursor:pointer;
          font-size:0.95rem;
          font-weight:700;
          transition:0.3s;
        }

        .btn-outline:hover{
          background:#ff7b29;
          color:white;
        }

        .service-card{
          background:${theme.card};
          border:1px solid ${theme.border};
          border-radius:20px;
          padding:30px;
          transition:0.3s;
        }

        .service-card:hover{
          transform:translateY(-8px);
          box-shadow:0 10px 30px rgba(0,0,0,0.15);
        }

        .mobile-menu{
          display:none;
        }

        input::placeholder{
          color:${theme.sub};
        }

        @media(max-width:768px){

          .desktop-nav{
            display:none !important;
          }

          .mobile-menu{
            display:block;
          }

          .hero-buttons{
            flex-direction:column;
          }

          .hero-buttons button{
            width:100%;
          }

          .services-grid{
            grid-template-columns:1fr !important;
          }

          .contact-grid{
            grid-template-columns:1fr !important;
          }

          h1{
            font-size:2.8rem !important;
          }

          h2{
            font-size:2rem !important;
          }
        }
      `}</style>

      {/* NAVBAR */}

      <nav
        style={{
          position: "fixed",
          top: 0,
          width: "100%",
          zIndex: 100,
          background: scrolled ? theme.nav : "transparent",
          backdropFilter: "blur(10px)",
          borderBottom: scrolled
            ? `1px solid ${theme.border}`
            : "none",
          transition: "0.3s",
        }}
      >
        <div
          className="container"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            height: 80,
          }}
        >
          {/* LOGO */}

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              fontWeight: 800,
              fontSize: "1.4rem",
            }}
          >
            <span>🍳</span>

            <span style={{ color: "#ff7b29" }}>
              Smart Kitchen
            </span>

            <span
              style={{
                color: darkMode ? "#ffffff" : "#111111",
              }}
            >
              Service
            </span>
          </div>

          {/* DESKTOP MENU */}

          <div
            className="desktop-nav"
            style={{
              display: "flex",
              gap: 30,
            }}
          >
            {["about", "services", "contact"].map((item) => (
              <div
                key={item}
                className="nav-link"
                onClick={() => scrollTo(item)}
              >
                {item}
              </div>
            ))}
          </div>

          {/* RIGHT SIDE */}

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
            }}
          >
            {/* THEME BUTTON */}

            <button
              onClick={() => setDarkMode(!darkMode)}
              style={{
                width: 45,
                height: 45,
                borderRadius: "50%",
                border: "none",
                cursor: "pointer",
                background: theme.card,
                color: theme.text,
                fontSize: 20,
              }}
            >
              {darkMode ? "🌙" : "☀️"}
            </button>

            {/* BOOK BUTTON */}

            <button
              className="btn-primary"
              onClick={() => setShowModal(true)}
            >
              Book Service
            </button>

            {/* MOBILE MENU */}

            <div
              className="mobile-menu"
              style={{
                fontSize: 30,
                cursor: "pointer",
              }}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              ☰
            </div>
          </div>
        </div>

        {/* MOBILE DROPDOWN */}

        {menuOpen && (
          <div
            style={{
              background: theme.card,
              padding: 20,
              display: "flex",
              flexDirection: "column",
              gap: 18,
            }}
          >
            {["about", "services", "contact"].map((item) => (
              <div
                key={item}
                className="nav-link"
                onClick={() => scrollTo(item)}
              >
                {item}
              </div>
            ))}
          </div>
        )}
      </nav>

      {/* HERO SECTION */}

      <section
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          background: darkMode
            ? "radial-gradient(circle at top,#1b2942,#0b0f1a)"
            : "linear-gradient(135deg,#f5f7fb,#e7efff)",
          paddingTop: 100,
        }}
      >
        <div className="container">
          <AnimSection>
            <div
              style={{
                maxWidth: 700,color: "#8ca170",
              }}
            >
              <div
                style={{
                  display: "inline-block",
                  background: "#ff7b2915",
                  color: "#ec1616",
                  padding: "8px 18px",
                  borderRadius: 50,
                  marginBottom: 20,
                  fontWeight: 700,
                }}
              >
                Mumbai Trusted Repair Experts
              </div>

              <h1
                style={{
                  fontSize: "5rem",
                  lineHeight: 1.1,
                  marginBottom: 20,
                  fontWeight: 800,color: theme.sub,
                }}
              >
                Smart Kitchen Service
              </h1>

              <p
                style={{
                  fontSize: "1.1rem",
                  color: theme.sub,
                  lineHeight: 1.8,
                  marginBottom: 35,
                }}
              >
                AC Repair · Fridge Repair · Stove Service ·
                Industrial Kitchen Equipment Repair for Homes
                and Commercial Kitchens.
              </p>

              <div
                className="hero-buttons"
                style={{
                  display: "flex",
                  gap: 16,
                }}
              >
                <button
                  className="btn-primary"
                  onClick={() => setShowModal(true)}
                >
                  Book Service
                </button>

                <a
                  href="https://wa.me/918286357442?text=Hii%20I%20want%20service%20support"
                  target="_blank"
                  rel="noreferrer"
                >
                  <button className="btn-outline">
                    WhatsApp Now
                  </button>
                </a>
              </div>
            </div>
          </AnimSection>
        </div>
      </section>

      {/* ABOUT */}

      <section
        id="about"
        style={{
          padding: "100px 0",
        }}
      >
        <div className="container">
          <AnimSection>
            <h2
              style={{
                fontSize: "3rem",
                marginBottom: 20,
              }}
            >
              About Us
            </h2>

            <p
              style={{
                color: theme.sub,
                lineHeight: 1.9,
                maxWidth: 850,
              }}
            >
              Smart Kitchen Service provides professional
              repair and maintenance services for AC,
              refrigerators, gas stoves, deep freezers, and
              commercial kitchen equipment across Mumbai.
              We offer fast doorstep service for homes,
              restaurants, hotels, and industrial kitchens.
            </p>
          </AnimSection>
        </div>
      </section>

      {/* SERVICES */}

      <section
        id="services"
        style={{
          padding: "100px 0",
        }}
      >
        <div className="container">
          <AnimSection>
            <h2
              style={{
                fontSize: "3rem",
                textAlign: "center",
                marginBottom: 60,
              }}
            >
              Our Services
            </h2>
          </AnimSection>

          <div
            className="services-grid"
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit,minmax(300px,1fr))",
              gap: 24,
            }}
          >
            {services.map((service, index) => (
              <AnimSection
                key={index}
                delay={index * 0.1}
              >
                <div className="service-card">
                  <div
                    style={{
                      fontSize: 40,
                      marginBottom: 20,
                    }}
                  >
                    {service.icon}
                  </div>

                  <h3
                    style={{
                      marginBottom: 12,
                    }}
                  >
                    {service.title}
                  </h3>

                  <p
                    style={{
                      color: theme.sub,
                      lineHeight: 1.7,
                    }}
                  >
                    {service.desc}
                  </p>
                </div>
              </AnimSection>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}

      <section
        id="contact"
        style={{
          padding: "100px 0",
        }}
      >
        <div className="container">
          <AnimSection>
            <h2
              style={{
                textAlign: "center",
                fontSize: "3rem",
                marginBottom: 50,
              }}
            >
              Contact Us
            </h2>
          </AnimSection>

          <div
            className="contact-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 24,
            }}
          >
            {[
              {
                icon: "📍",
                title: "Location",
                value: "Mumbai, Maharashtra",
              },
              {
                icon: "📞",
                title: "Phone",
                value: "+91 82863 57442",
              },
              {
                icon: "✉️",
                title: "Email",
                value: "smartkitchen@gmail.com",
              },
              {
                icon: "🕒",
                title: "Working Hours",
                value: "Mon - Sat : 8 AM - 8 PM",
              },
            ].map((item, index) => (
              <AnimSection
                key={index}
                delay={index * 0.1}
              >
                <div
                  style={{
                    background: theme.card,
                    border: `1px solid ${theme.border}`,
                    borderRadius: 20,
                    padding: 30,
                  }}
                >
                  <div
                    style={{
                      fontSize: 34,
                      marginBottom: 15,
                    }}
                  >
                    {item.icon}
                  </div>

                  <h3
                    style={{
                      marginBottom: 10,
                    }}
                  >
                    {item.title}
                  </h3>

                  <p
                    style={{
                      color: theme.sub,
                    }}
                  >
                    {item.value}
                  </p>
                </div>
              </AnimSection>
            ))}
          </div>
        </div>
      </section>

      {/* BOOKING MODAL */}

      {showModal && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.7)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 999,
            padding: 20,
          }}
        >
          <div
            style={{
              width: "100%",
              maxWidth: 450,
              background: theme.card,
              borderRadius: 24,
              padding: 30,
              border: `1px solid ${theme.border}`,
            }}
          >
            {/* HEADER */}

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 25,
              }}
            >
              <h2
                style={{
                  fontSize: "1.8rem",
                }}
              >
                Book Service
              </h2>

              <button
                onClick={() => setShowModal(false)}
                style={{
                  background: "transparent",
                  border: "none",
                  fontSize: 28,
                  cursor: "pointer",
                  color: theme.text,
                }}
              >
                ×
              </button>
            </div>

            {/* FORM */}

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 18,
              }}
            >
              <input
                type="text"
                placeholder="Your Name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    name: e.target.value,
                  })
                }
                style={{
                  padding: 15,
                  borderRadius: 12,
                  border: `1px solid ${theme.border}`,
                  background: theme.bg,
                  color: theme.text,
                  outline: "none",
                }}
              />

              <input
                type="text"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    phone: e.target.value,
                  })
                }
                style={{
                  padding: 15,
                  borderRadius: 12,
                  border: `1px solid ${theme.border}`,
                  background: theme.bg,
                  color: theme.text,
                  outline: "none",
                }}
              />

              <select
                value={formData.service}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    service: e.target.value,
                  })
                }
                style={{
                  padding: 15,
                  borderRadius: 12,
                  border: `1px solid ${theme.border}`,
                  background: theme.bg,
                  color: theme.text,
                  outline: "none",
                }}
              >
                <option value="">
                  Select Service
                </option>

                <option>
                  AC Repair
                </option>

                <option>
                  Refrigerator Repair
                </option>

                <option>
                  Stove Repair
                </option>

                <option>
                  Deep Freezer Service
                </option>

                <option>
                  Commercial Equipment
                </option>
              </select>

              <button
                className="btn-primary"
                style={{
                  width: "100%",
                  marginTop: 10,
                }}
                onClick={handleBooking}
              >
                Continue to WhatsApp
              </button>
            </div>
          </div>
        </div>
      )}

      {/* FOOTER */}

      <footer
        style={{
          background: darkMode ? "#080c14" : "#ffffff",
          borderTop: `1px solid ${theme.border}`,
          padding: "40px 20px",
          textAlign: "center",
        }}
      >
        <h3
          style={{
            marginBottom: 10,
          }}
        >
          <span style={{ color: "#ff7b29" }}>
            Smart Kitchen
          </span>{" "}
          Service
        </h3>

        <p
          style={{
            color: theme.sub,
          }}
        >
          Fast & Reliable Appliance Repair Services in
          Mumbai
        </p>

        <p
          style={{
            marginTop: 10,
            color: theme.sub,
            fontSize: "0.9rem",
          }}
        >
          © {new Date().getFullYear()} Smart Kitchen
          Service
        </p>
      </footer>
    </div>
  );
}