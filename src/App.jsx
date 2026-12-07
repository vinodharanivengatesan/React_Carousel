import React, { useState } from 'react';
import './App.css';

function App() {

  const animals = [
    {
      name: 'Dog',
      image: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=600'
    },
    {
      name: 'Cat',
      image: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=600'
    },
    {
      name: 'Lion',
      image: 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=600'
    },
    {
      name: 'Elephant',
      image: 'https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?w=600'
    },
    {
      name: 'Panda',
      image: 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=600'
    }
  ];

  const [index, setIndex] = useState(0);

  const nextImage = () => {
    setIndex((index + 1) % animals.length);
  };

  const prevImage = () => {
    setIndex((index - 1 + animals.length) % animals.length);
  };

  return (
    <div className="container">

      <h1>🐾 Animal Image Carousel</h1>

      <div className="carousel">

        <button onClick={prevImage}>❮</button>

        <div className="image-box">

          <img
            src={animals[index].image}
            alt={animals[index].name}
          />

          <h2>{animals[index].name}</h2>

        </div>

        <button onClick={nextImage}>❯</button>

      </div>

      <p>
        {index + 1} / {animals.length}
      </p>

    </div>
  );
}

export default App;