import React, { useEffect, useState } from "react";
import "./index.css";

const InayaDesignLanding = () => {
  const [navOpen, setNavOpen] = useState(false);

  // 🔥 States pour le formulaire
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [status, setStatus] = useState("");

  // 🔥 Mise à jour des inputs
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // 🔥 Envoi EmailJS
  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Envoi en cours...");

    try {
      const apiUrl = process.env.REACT_APP_API_URL || "http://localhost:5000";
      const response = await fetch(`${apiUrl}/send-email`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        setStatus("Votre message a bien été envoyé ✔");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus("Erreur lors de l’envoi. Veuillez réessayer.");
      }
    } catch (error) {
      console.error("Erreur lors de l'appel au serveur :", error);
      setStatus("Erreur réseau lors de l’envoi. Veuillez réessayer.");
    }
  };

  // Effets animations
  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY;
      document.querySelectorAll(".parallax").forEach((img) => {
        img.style.transform = `translateY(${scrolled * 0.05}px)`;
      });
    };
    window.addEventListener("scroll", handleScroll);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        });
      },
      { threshold: 0.2 }
    );

    document
      .querySelectorAll(
        ".fade-in-section, .service-item, .portfolio-item, .footer"
      )
      .forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener("scroll", handleScroll);
      document
        .querySelectorAll(
          ".fade-in-section, .service-item, .portfolio-item, .footer"
        )
        .forEach((el) => observer.unobserve(el));
    };
  }, []);

  return (
    <div>
      {/* NAVIGATION */}
      <header className="header">
        <div className="nav-container">
          <div className="nav-brand nav-brand--left">
            <a href="#hero" className="nav-logo-link" aria-label="Maison Arenah - Accueil">
              <img src="/maisonarenah.png" alt="Maison Arenah" className="logo-img" />
            </a>
          </div>

          <nav className={`nav-center ${navOpen ? "open" : ""}`} aria-label="Navigation principale">
            <a href="#services" onClick={() => setNavOpen(false)}>Services</a>
            <a href="#portfolio" onClick={() => setNavOpen(false)}>Portfolio</a>
            <a href="#about" onClick={() => setNavOpen(false)}>À propos</a>
            <a href="#contact" className="btn-contact" onClick={() => setNavOpen(false)}>Contact</a>
          </nav>

          <div className="nav-brand nav-brand--right">
            <a href="#hero" className="nav-logo-link" aria-label="Inaya Design - Accueil">
              <img src="/inaya.png" alt="Inaya Design" className="logo-img" />
            </a>
          </div>

          <button
            type="button"
            className={`burger ${navOpen ? "open" : ""}`}
            onClick={() => setNavOpen(!navOpen)}
            aria-label={navOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={navOpen}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </header>

      {/* HERO */}
      <section id="hero" className="hero fade-in-section">
        <div className="container hero-container">
          <div className="hero-text">
            <h1>INAYA DESIGN by Maison Arenah</h1>
            <p>L’élégance se construit</p>
            <div className="hero-buttons">
              <a href="#contact" className="btn">Demander un devis</a>
              <a href="#portfolio" className="btn btn-outline">Voir le portfolio</a>
            </div>
          </div>
          <div className="hero-image">
            <img className="parallax" src={process.env.PUBLIC_URL + "/hero.jpg"} alt="Mobilier Inaya" />
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="services fade-in-section">
        <div className="container">
          <h2>Nos services</h2>
          <div className="services-grid">
            <div className="service-item fade-in-section">
              <h3>Rendez-vous à l'atelier</h3>
              <p>Découverte de vos besoins, matériaux et inspirations.</p>
            </div>
            <div className="service-item fade-in-section">
              <h3>Prise des mesures</h3>
              <p>Analyse de l'espace pour garantir un ajustement parfait.</p>
            </div>
            <div className="service-item fade-in-section">
              <h3>Conception sur mesure</h3>
              <p>Plans, matériaux et création de votre pièce unique.</p>
            </div>
            <div className="service-item fade-in-section">
              <h3>Installation à domicile</h3>
              <p>Livraison, installation et finitions par notre équipe.</p>
            </div>
          </div>
        </div>
      </section>

      {/* PORTFOLIO */}
      <section id="portfolio" className="portfolio fade-in-section">
        <div className="container">
          <h2>Portfolio</h2>
          <div className="portfolio-grid">
            <div className="portfolio-item fade-in-section">
              <h3>Indoor</h3>
              <ul>
                <li>Canapés sur mesure</li>
                <li>Tables basses</li>
                <li>Buffets</li>
                <li>Bibliothèques & rangements</li>
                <li>Chaises & fauteuils</li>
                <li>Chambres complètes</li>
                <li>Cuisine sur mesure</li>
              </ul>
            </div>
            <div className="portfolio-item fade-in-section">
              <h3>Outdoor</h3>
              <ul>
                <li>Salons extérieurs</li>
                <li>Tables et chaises outdoor</li>
                <li>Chaises & bains de soleil</li>
                <li>Pergolas & structures bois</li>
                <li>Voiles d'ombrage</li>
                <li>Abris voiture</li>
                <li>Bars et espaces lounge</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="about fade-in-section">
        <div className="container about-container">
          <div className="about-text">
            <h2>À propos</h2>
            <p>Maison Arenah présente sa marque Inaya Design.<br/>
            Réalisation de mobilier indoor et outdoor entièrement créé dans notre atelier.</p>
            <p>Notre équipe assure conception, fabrication, finitions et installation.</p>
            <p>Chaque détail compte – matières, toucher, harmonie des volumes – pour sublimer votre espace.</p>
            <p>Nous créons des pièces uniques, durables et raffinées.</p>
            <p>Notre démarche repose sur une exigence absolue : offrir un design qui traverse le temps.<br/>
            Nous sélectionnons des matériaux nobles, travaillés avec précision.</p>
            <p>Chaque projet est accompagné avec attention, de la première esquisse à la mise en place finale.</p>
            <p>Nos réalisations ne se contentent pas d’habiller un espace : elles le transforment.</p>
          </div>

          <div className="about-image">
            <img className="parallax" src={process.env.PUBLIC_URL + "/atelier.jpeg"} alt="Atelier Maison Arenah" />
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="contact fade-in-section">
        <div className="container">
          <h2 className="contact-section-title">Contactez-nous</h2>
          <p className="contact-section-intro">Parlez-nous de votre projet – nous préparons un devis sur-mesure.</p>

          <div className="contact-layout">
            <div className="contact-info-card">
              <h3 className="contact-info-title">Nos coordonnées</h3>
              <ul className="contact-details-list">
                <li><span className="contact-label">Email</span><span className="contact-value">maisonarenah@yahoo.fr</span></li>
                <li><span className="contact-label">Téléphone</span><span className="contact-value">032 28 856 42</span></li>
                <li><span className="contact-label">Facebook</span><span className="contact-value">Maison Arenah</span></li>
                <li><span className="contact-label">Lieu</span><span className="contact-value">Antananarivo, Madagascar</span></li>
              </ul>
            </div>

            <div className="contact-form-wrapper">
              <h3 className="contact-form-title">Envoyez-nous un message</h3>
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="contact-form-row">
                  <label htmlFor="contact-name" className="contact-label-sr">Votre nom</label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    placeholder="Votre nom"
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="contact-form-row">
                  <label htmlFor="contact-email" className="contact-label-sr">Votre email</label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    placeholder="Votre email"
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="contact-form-row">
                  <label htmlFor="contact-message" className="contact-label-sr">Message</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={formData.message}
                    placeholder="Parlez-nous du projet..."
                    rows="4"
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="contact-form-actions">
                  <button type="submit" className="contact-submit-btn">Envoyer</button>
                  {status && (
                    <p className={`form-status ${status.startsWith("Votre") ? "form-status--success" : "form-status--error"}`}>
                      {status}
                    </p>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer fade-in-section">
        <div className="container">
          <p>© 2025 Maison Arenah – Inaya Design. Tous droits réservés.</p>
        </div>
      </footer>
    </div>
  );
};

export default InayaDesignLanding;
