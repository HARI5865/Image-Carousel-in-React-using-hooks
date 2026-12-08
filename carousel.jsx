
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
