import React, { useState, useEffect } from "react";
import "./buyproduct.css";
import { assets } from "../../assets/assets";
import Footer from "../Footer/Footer";
import { useTranslation } from "react-i18next";

const ProductPage = () => {
  const { t } = useTranslation();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const productImages = [
    assets.BOTELLAROSAcopy,
    assets.Carrusel2,
    assets.Carrusel3,
  ];

  const product = {
    id: "drakon-destilado",
    name: t("drakonDestilado"),
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % productImages.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [productImages.length]);

  const handleImageClick = (index) => {
    setCurrentImageIndex(index);
  };

  return (
    <div className="Qproduct-page-container">
      <img
        className="background-image2"
        src={assets.SLIDES2copy}
        alt="SLIDES2copy"
      />
      <div className="Qproduct-content">
        <div className="Qproduct-image-section">
          <div className="Qproduct-image-container">
            <div
              className="Qcarousel-slides"
              style={{
                transform: `translateX(-${currentImageIndex * 100}%)`,
                transition: "transform 0.5s ease-in-out",
              }}
            >
              {productImages.map((image, index) => (
                <img
                  key={index}
                  src={image}
                  alt={`Producto ${product.name} ${index + 1}`}
                  className="Qproduct-image"
                />
              ))}
            </div>
          </div>

          <div className="Qimage-carousel">
            {productImages.map((image, index) => (
              <img
                key={index}
                src={image}
                alt={`Producto ${product.name} ${index + 1}`}
                className={`Qcarousel-image ${
                  currentImageIndex === index ? "Qactive" : ""
                }`}
                onClick={() => handleImageClick(index)}
              />
            ))}
          </div>
        </div>

        <div className="Qproduct-details">
          <h2 className="playfair-display-3TituloDrakonh1">{product.name}</h2>
          <p className="product-description-poppins">
            {t("drakonDestiladoDescription")}
          </p>

          <div className="product-featuresP-container">
            <ul className="product-featuresP">
              <li>
                <strong>{t("view")}</strong> {t("drakonDestiladoView")}
              </li>
              <li>
                <strong>{t("taste")}</strong> {t("drakonDestiladoTaste")}
              </li>
              <li>
                <strong>{t("body")}</strong> {t("drakonDestiladoBody")}
              </li>
              <li>
                <strong>{t("aroma")}</strong> {t("drakonDestiladoAroma")}
              </li>
            </ul>
          </div>
        </div>
      </div>

      <section>
        <div className="productos-header" style={{ marginTop: "100px" }}>
          <h3> {t("ourProducts")} </h3>
        </div>
        <div className="productos-carousel">
          <div className="producto-card">
            <img src={assets.BOTELLAROSAcopy} alt="Malke Virgen" />
            <div className="container-descrip">
              <h2 className="product-title">{t("drakonDestilado")}</h2>
            </div>
            <div className="button-container">
              <a href="/DrakonDestilado" className="Qbtn2">
                {t("learnMore")}
              </a>
            </div>
          </div>
          <div className="producto-card">
            <img src={assets.BOTELLAROJAcopy} alt="Malke Triple Destilado" />
            <div className="container-descrip">
              <h2 className="product-title">{t("drakonTripleDestilado")}</h2>
            </div>
            <div className="button-container">
              <a href="/TripleDestilado" className="Qbtn2">
                {t("learnMore")}
              </a>
            </div>
          </div>
          <div className="producto-card">
            <img
              className="proximamente"
              src={assets.BotellaRoja}
              alt="Malke Reposado"
              loading="lazy"
            />
            <div className="text-overlay">{t("comingSoon")}</div>
            <div className="container-descrip">
              <h2 className="product-title">{t("drakonReposado")}</h2>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default ProductPage;
