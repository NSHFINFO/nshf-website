import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import { heroSlides } from '../data/siteData';

const AUTOPLAY_DELAY = 6500;

export default function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const carouselRef = useRef(null);
  const paused = userPaused || hovered;

  const goTo = (index) => {
    const total = heroSlides.length;
    setActiveIndex((index + total) % total);
  };

  useEffect(() => {
    if (paused) return undefined;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return undefined;

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % heroSlides.length);
    }, AUTOPLAY_DELAY);

    return () => window.clearInterval(timer);
  }, [paused]);

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowRight') goTo(activeIndex + 1);
    if (event.key === 'ArrowLeft') goTo(activeIndex - 1);
  };

  return (
    <section
      id="home"
      className="hero"
      ref={carouselRef}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-roledescription="carousel"
      aria-label="Foundation highlights"
      tabIndex="0"
    >
      {heroSlides.map((slide, index) => (
        <article
          className={`hero__slide ${index === activeIndex ? 'hero__slide--active' : ''}`}
          key={slide.title}
          aria-hidden={index !== activeIndex}
        >
          <img src={slide.image} alt="" className="hero__image" />
          <div className="hero__overlay" />
          <div className="container hero__content">
            <div className="hero__copy">
              <p className="eyebrow eyebrow--light">{slide.label}</p>
              {index === 0 ? (
                <h1>{slide.title}</h1>
              ) : (
                <h2 className="hero-title">{slide.title}</h2>
              )}
              <p className="hero__description">{slide.description}</p>
              <div className="hero__actions">
                <a className="button button--primary" href={slide.primary.href} tabIndex={index === activeIndex ? 0 : -1}>
                  {slide.primary.label}
                </a>
                <a className="button button--ghost" href={slide.secondary.href} tabIndex={index === activeIndex ? 0 : -1}>
                  {slide.secondary.label}
                </a>
              </div>
            </div>
          </div>
        </article>
      ))}

      <div className="container hero__controls-wrap">
        <div className="hero__controls" aria-label="Carousel controls">
          <button type="button" onClick={() => goTo(activeIndex - 1)} aria-label="Previous slide">
            <ArrowLeft size={20} />
          </button>
          <div className="hero__dots" role="tablist" aria-label="Choose a slide">
            {heroSlides.map((slide, index) => (
              <button
                type="button"
                role="tab"
                key={slide.title}
                aria-label={`Show slide ${index + 1}: ${slide.title}`}
                aria-selected={index === activeIndex}
                className={index === activeIndex ? 'is-active' : ''}
                onClick={() => goTo(index)}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => setUserPaused((current) => !current)}
            aria-label={userPaused ? 'Play carousel' : 'Pause carousel'}
            aria-pressed={userPaused}
          >
            {userPaused ? <Play size={18} /> : <Pause size={18} />}
          </button>
          <button type="button" onClick={() => goTo(activeIndex + 1)} aria-label="Next slide">
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
