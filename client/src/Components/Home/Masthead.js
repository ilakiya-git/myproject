import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import hero from '../../Assets/hero.png';

function Masthead() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: "Welcome to HearAid!",
      subtitle: "AI-Powered Sign Language Platform",
      description: "Learn, convert, and communicate through Indian Sign Language with our advanced AI technology."
    },
    {
      title: "Learn Sign Language",
      subtitle: "Interactive Learning Experience",
      description: "Master Indian Sign Language with our step-by-step interactive lessons and real-time feedback."
    },
    {
      title: "Convert Text to Sign",
      subtitle: "Instant Translation",
      description: "Convert any text into sign language animations instantly with our AI-powered converter."
    },
    {
      title: "Join Our Community",
      subtitle: "Connect & Share",
      description: "Connect with other learners and native signers in our supportive community platform."
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <div className="container-fluid d-flex justify-content-center align-items-center" style={{ minHeight: 'calc(100vh - 70px)', background: 'transparent', padding: '40px 15px' }}>
      <div className="row w-100 d-flex justify-content-center align-items-center">
        {/* Sliding Content Side */}
        <div className="col-12 col-lg-6 text-center order-2 order-lg-1 mt-4 mt-lg-0" style={{ position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'relative', height: '400px' }}>
            {slides.map((slide, index) => (
              <div
                key={index}
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  alignItems: 'center',
                  transform: `translateX(${(index - currentSlide) * 100}%)`,
                  transition: 'transform 0.5s ease-in-out',
                  opacity: index === currentSlide ? 1 : 0.3
                }}
              >
                <div className="font-weight-bold display-2 mb-3" style={{ color: 'var(--text-primary)' }}>
                  {slide.title}
                </div>
                <div className="h4 mb-3" style={{ color: 'var(--accent-primary)' }}>
                  {slide.subtitle}
                </div>
                <div className="lead mb-4 px-3" style={{ color: 'var(--text-secondary)' }}>
                  {slide.description}
                </div>
              </div>
            ))}
          </div>

          {/* Slide Indicators */}
          <div className="d-flex justify-content-center mb-4">
            {slides.map((_, index) => (
              <button
                key={index}
                className={`btn btn-sm mx-1 ${index === currentSlide ? 'btn-info' : 'btn-outline-info'}`}
                style={{ width: '12px', height: '12px', borderRadius: '50%', padding: 0 }}
                onClick={() => setCurrentSlide(index)}
              />
            ))}
          </div>

          <Link className="btn btn-info btn-lg px-4" to="/sign-kit/login">
            Get Started <i className="fa fa-angle-right" />
          </Link>
        </div>

        {/* Avatar Doing Sign Language Actions */}
        <div className="col-12 col-lg-6 text-center order-1 order-lg-2 mb-4 mb-lg-0">
          <img
            src={hero}
            alt="People communicating in sign language"
            style={{
              width: '100%',
              maxWidth: '350px',
              height: 'auto',
              aspectRatio: '1/1',
              borderRadius: '20px',
              objectFit: 'cover',
              border: '3px solid #17a2b8',
              boxShadow: '0 10px 30px rgba(23, 162, 184, 0.3)'
            }}
          />
        </div>
      </div>
    </div>
  );
}

export default Masthead;
