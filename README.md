# Ex05 Image Carousel
## Date:08-12-2026

## AIM
To create a Image Carousel using React 

## ALGORITHM
### STEP 1 Initial Setup:
Input: A list of images to display in the carousel.

Output: A component displaying the images with navigation controls (e.g., next/previous buttons).

### Step 2 State Management:
Use a state variable (currentIndex) to track the index of the current image displayed.

The carousel starts with the first image, so initialize currentIndex to 0.

### Step 3 Navigation Controls:
Next Image: When the "Next" button is clicked, increment currentIndex.

If currentIndex is at the end of the image list (last image), loop back to the first image using modulo:
currentIndex = (currentIndex + 1) % images.length;

Previous Image: When the "Previous" button is clicked, decrement currentIndex.

If currentIndex is at the beginning (first image), loop back to the last image:
currentIndex = (currentIndex - 1 + images.length) % images.length;

### Step 4 Displaying the Image:
The currentIndex determines which image is displayed.

Using the currentIndex, display the corresponding image from the images list.

### Step 5 Auto-Rotation:
Set an interval to automatically change the image after a set amount of time (e.g., 3 seconds).

Use setInterval to call the nextImage() function at regular intervals.

Clean up the interval when the component unmounts using clearInterval to prevent memory leaks.

## PROGRAM

carousel.jsx

```

import { useState, useEffect } from 'react'
import './carousel.css'

function Carousel() {
  const images = [
    'https://picsum.photos/id/1015/900/450',
    'https://picsum.photos/id/1018/900/450',
    'https://picsum.photos/id/1019/900/450',
    'https://picsum.photos/id/1020/900/450',
    'https://picsum.photos/id/1024/900/450'
  ]

  const [currentIndex, setCurrentIndex] = useState(0)

  const nextImage = () => {
    setCurrentIndex((currentIndex + 1) % images.length)
  }

  const prevImage = () => {
    setCurrentIndex((currentIndex - 1 + images.length) % images.length)
  }

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex(index => (index + 1) % images.length)
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="carousel-container">
      <h1>Image Carousel</h1>

      <div className="carousel">
        <img src={images[currentIndex]} alt="Carousel" />

        <button className="prev" onClick={prevImage}>❮</button>
        <button className="next" onClick={nextImage}>❯</button>
      </div>

      <div className="dots">
        {images.map((image, index) => (
          <span
            key={index}
            className={currentIndex === index ? 'active' : ''}
            onClick={() => setCurrentIndex(index)}
          ></span>
        ))}
      </div>

      <p>Image {currentIndex + 1} of {images.length}</p>
    </div>
  )
}

export default Carousel
```
carousel.css

```

* {
  box-sizing: border-box;
}

.carousel-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #141e30, #243b55);
  color: white;
  font-family: Arial, sans-serif;
}

.carousel-container h1 {
  font-size: 32px;
  margin-bottom: 25px;
}

.carousel {
  position: relative;
  width: 80%;
  max-width: 800px;
  height: 400px;
  overflow: hidden;
  border-radius: 15px;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.5);
}

.carousel img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.carousel button {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  border: none;
  background: rgba(0, 0, 0, 0.6);
  color: white;
  padding: 15px;
  font-size: 22px;
  cursor: pointer;
  border-radius: 8px;
}

.carousel button:hover {
  background: #007bff;
}

.prev {
  left: 15px;
}

.next {
  right: 15px;
}

.dots {
  display: flex;
  gap: 12px;
  margin-top: 20px;
}

.dots span {
  width: 12px;
  height: 12px;
  background: #888;
  border-radius: 50%;
  cursor: pointer;
}

.dots span.active {
  background: #00c6ff;
  transform: scale(1.3);
}

.carousel-container p {
  margin-top: 15px;
  font-size: 16px;
}
```
app.jsx
```

import Carousel from './Exp 5/carousel.jsx';

function App() {
  return <Carousel />;
}

export default App;
```
main.jsx
```

import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
```
## OUTPUT
![alt text](<Screenshot 2026-12-08 133134.png>)

![alt text](<Screenshot 2026-12-08 131929.png>) 

![alt text](<Screenshot 2026-12-08 133104.png>)

## RESULT
The program for creating Image Carousel using React is executed successfully.
