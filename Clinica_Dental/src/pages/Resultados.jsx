import { useEffect, useMemo, useState } from 'react';
import api from '../services/api';
import { TREATMENTS_CATALOG, normalizeTreatmentKey } from '../constants/treatments';

const Resultados = () => {
  const [uploadedImages, setUploadedImages] = useState([]);
  const [loadingImages, setLoadingImages] = useState(true);
  const [imagesError, setImagesError] = useState('');
  const [carouselIndexes, setCarouselIndexes] = useState({});

  useEffect(() => {
    let isMounted = true;

    const loadImages = async () => {
      try {
        setLoadingImages(true);
        const response = await api.media.getTreatmentImages({ limit: 160 });

        if (!isMounted) {
          return;
        }

        setUploadedImages(Array.isArray(response?.images) ? response.images : []);
        setImagesError('');
      } catch {
        if (!isMounted) {
          return;
        }

        setUploadedImages([]);
        setImagesError('No fue posible cargar las fotos de tratamientos por ahora.');
      } finally {
        if (isMounted) {
          setLoadingImages(false);
        }
      }
    };

    loadImages();

    return () => {
      isMounted = false;
    };
  }, []);

  const allowedTreatmentsByKey = useMemo(() => {
    return TREATMENTS_CATALOG.reduce((accumulator, treatment) => {
      accumulator.set(normalizeTreatmentKey(treatment.nombre), treatment.nombre);
      return accumulator;
    }, new Map());
  }, []);

  const imagesByTreatment = useMemo(() => {
    const grouped = new Map();

    uploadedImages.forEach((image) => {
      const treatmentValue = String(image?.treatment || '').trim();
      const treatmentKey = normalizeTreatmentKey(treatmentValue);
      const canonicalTreatment = allowedTreatmentsByKey.get(treatmentKey);
      const imageUrl = String(image?.url || '').trim();

      if (!canonicalTreatment || !imageUrl) {
        return;
      }

      if (!grouped.has(treatmentKey)) {
        grouped.set(treatmentKey, []);
      }

      grouped.get(treatmentKey).push({
        publicId: String(image?.publicId || `${treatmentKey}-${grouped.get(treatmentKey).length}`),
        url: imageUrl
      });
    });

    return grouped;
  }, [uploadedImages, allowedTreatmentsByKey]);

  useEffect(() => {
    if (imagesByTreatment.size === 0) {
      return undefined;
    }

    const intervalId = window.setInterval(() => {
      setCarouselIndexes((current) => {
        const next = { ...current };

        imagesByTreatment.forEach((images, key) => {
          if (images.length <= 1) {
            next[key] = 0;
            return;
          }

          const previousIndex = Number(next[key] || 0);
          next[key] = (previousIndex + 1) % images.length;
        });

        return next;
      });
    }, 3000);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [imagesByTreatment]);

  const casos = useMemo(() => {
    return TREATMENTS_CATALOG.map((treatment) => ({
      id: treatment.id,
      tipo: treatment.nombre,
      descripcion: treatment.descripcion
    }));
  }, []);

  return (
    <div className="resultados-page">
      <div className="page-header">
        <h1>Nuestros Resultados</h1>
        <p>Resultados reales que reflejan nuestro compromiso con la calidad</p>
      </div>

      <div className="resultados-container">
        <div className="intro-text">
          <h2>Transformaciones que cambian vidas</h2>
          <p>
            Cada sonrisa es única y merece un tratamiento personalizado. Aquí podrás ver 
            algunos de los casos de éxito de nuestros pacientes que confiaron en nosotros 
            para mejorar su salud dental y recuperar su confianza.
          </p>

          {loadingImages && <p className="resultados-gallery-message">Cargando fotos reales de tratamientos...</p>}
          {!loadingImages && imagesError && (
            <p className="resultados-gallery-message resultados-gallery-message-error">{imagesError}</p>
          )}
          {!loadingImages && !imagesError && uploadedImages.length === 0 && (
            <p className="resultados-gallery-message">Aún no hay fotos subidas desde el panel del dentista.</p>
          )}
        </div>

        <div className="casos-grid">
          {casos.map((caso) => {
            const treatmentKey = normalizeTreatmentKey(caso.tipo);
            const treatmentImages = imagesByTreatment.get(treatmentKey) || [];
            const currentIndex = treatmentImages.length > 0
              ? Number(carouselIndexes[treatmentKey] || 0) % treatmentImages.length
              : 0;
            const currentImage = treatmentImages[currentIndex];

            return (
            <div key={caso.id} className="caso-card">
              <div className="caso-images">
                <div className="caso-carousel-frame">
                  {currentImage ? (
                    <img
                      key={currentImage.publicId}
                      src={currentImage.url}
                      alt={`Resultado de ${caso.tipo}`}
                      className="resultado-real-image"
                      loading="lazy"
                    />
                  ) : (
                    <div className="image-placeholder"></div>
                  )}
                </div>

                {treatmentImages.length > 1 && (
                  <div className="caso-carousel-dots" aria-label={`Carrusel de ${caso.tipo}`}>
                    {treatmentImages.map((image, imageIndex) => (
                      <button
                        key={image.publicId}
                        type="button"
                        className={`caso-carousel-dot ${imageIndex === currentIndex ? 'is-active' : ''}`}
                        aria-label={`Ver imagen ${imageIndex + 1} de ${treatmentImages.length}`}
                        onClick={() => setCarouselIndexes((current) => ({
                          ...current,
                          [treatmentKey]: imageIndex
                        }))}
                      />
                    ))}
                  </div>
                )}
              </div>
              <div className="caso-info">
                <h3>{caso.tipo}</h3>
                <p className="caso-descripcion">{caso.descripcion}</p>
              </div>
            </div>
          );
          })}
        </div>

        <div className="stats-section">
          <h2>Nuestros Números</h2>
          <div className="stats-grid">
            <div className="stat-box">
              <span className="stat-number">98%</span>
              <span className="stat-label">Satisfacción</span>
            </div>
            <div className="stat-box">
              <span className="stat-number">+10,000</span>
              <span className="stat-label">Pacientes tratados</span>
            </div>
            <div className="stat-box">
              <span className="stat-number">+20</span>
              <span className="stat-label">Años de experiencia</span>
            </div>
            <div className="stat-box">
              <span className="stat-number">100%</span>
              <span className="stat-label">Compromiso</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Resultados;
