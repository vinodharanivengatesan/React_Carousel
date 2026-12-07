## Ex05 Image Carousel
## Date: 07-12-2026
## AIM
To create a Image Carousel using React

## ALGORITHM
STEP 1 Initial Setup:
Input: A list of images to display in the carousel.

Output: A component displaying the images with navigation controls (e.g., next/previous buttons).

Step 2 State Management:
Use a state variable (currentIndex) to track the index of the current image displayed.

The carousel starts with the first image, so initialize currentIndex to 0.

Step 3 Navigation Controls:
Next Image: When the "Next" button is clicked, increment currentIndex.

If currentIndex is at the end of the image list (last image), loop back to the first image using modulo: currentIndex = (currentIndex + 1) % images.length;

Previous Image: When the "Previous" button is clicked, decrement currentIndex.

If currentIndex is at the beginning (first image), loop back to the last image: currentIndex = (currentIndex - 1 + images.length) % images.length;

Step 4 Displaying the Image:
The currentIndex determines which image is displayed.

Using the currentIndex, display the corresponding image from the images list.

Step 5 Auto-Rotation:
Set an interval to automatically change the image after a set amount of time (e.g., 3 seconds).

Use setInterval to call the nextImage() function at regular intervals.

Clean up the interval when the component unmounts using clearInterval to prevent memory leaks.
## PROGRAM:
App.jsx
```jsx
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
```
```css
body {
  margin: 0;
  font-family: Arial, sans-serif;
  background-color: #e8f5e9;
}

.container {
  text-align: center;
  padding: 30px;
}

h1 {
  color: #1b5e20;
  margin-bottom: 30px;
}

.carousel {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 20px;
}

.image-box {
  background: white;
  padding: 15px;
  border-radius: 15px;
  box-shadow: 0 4px 10px rgba(0,0,0,0.2);
}

.image-box img {
  width: 450px;
  height: 300px;
  object-fit: cover;
  border-radius: 10px;
}

.image-box h2 {
  color: #2e7d32;
}

button {
  padding: 15px;
  font-size: 22px;
  background-color: #2e7d32;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
}

button:hover {
  background-color: #1b5e20;
}

p {
  font-size: 18px;
  font-weight: bold;
}
```
## OUTPUT
<img width="959" height="470" alt="Screenshot 2026-12-07 142317 - Copy" src="https://github.com/user-attachments/assets/44a3cf38-e2df-4b84-871a-fcf7af6acb74" />

<img width="950" height="467" alt="Screenshot 2026-12-07 142257" src="https://github.com/user-attachments/assets/ccfb6c86-c411-49d1-8847-2ee9b4d9f1e1" />


## RESULT
The program for creating Image Carousel using React is executed successfully.
