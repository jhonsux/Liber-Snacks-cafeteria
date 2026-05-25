import './Body.css';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

import bolis1 from '../assets/images/bolis1.jpg';
import sodas2 from '../assets/images/sodas2.png';
import banderillas1 from '../assets/images/banderillas1.jpeg';
import desayuno1 from '../assets/images/desyuno1.png';
import menuSnacks from '../assets/images/menu snacks.jpeg'

function Body() {

  const slides = [
    {
      title: 'Desayunos',
      image: desayuno1,
      path: '/Desayunos'
    },
    {
      title: 'Soda Italiana',
      image: sodas2,
      path: '/SodaItaliana'
    },
    {
      title: 'Bolis',
      image: bolis1,
      path: '/Bolis'
    },
    {
      title: 'Promo De Banderillas',
      image: banderillas1,
      path: '/ViernesBanderillas'
    }
    
  ];

  const [current, setCurrent] = useState(0);

  // Auto slide
 useEffect(() => {

  const interval = setInterval(() => {

    setCurrent(prev =>
      prev === slides.length - 1 ? 0 : prev + 1
    );

  }, 5000);

  return () => clearInterval(interval);

}, [slides.length]);

  const nextSlide = () => {
    setCurrent(current === slides.length - 1 ? 0 : current + 1);
  };

  const prevSlide = () => {
    setCurrent(current === 0 ? slides.length - 1 : current - 1);
  };

  return (
    <main>

      <section className="carousel">

        <button className="btn prev" onClick={prevSlide}>
          ◀
        </button>

        <div className="slide">

          <img
            src={slides[current].image}
            alt={slides[current].title}
          />

          <h2>{slides[current].title}</h2>
          
          <Link
             to={slides[current].path}
             className="slide-button">
            {slides[current].title}
          </Link>

        </div>

        <button className="btn next" onClick={nextSlide}>
          ▶
        </button>

      </section>

      <h1><dir>Menú Snacks</dir></h1>

      <section className="hero">
        <img
          src={menuSnacks}
          alt="Banner"
        />
      </section>
      <div className='title-snacks'>
        <h2>Contáctanos</h2>
        <Link 
        to="/Contactanos"
        className='snacks-button'>Pedidos</Link>        
      </div>

    </main>
  );
}

export default Body;