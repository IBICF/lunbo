import { useState, useEffect, useCallback } from 'react'
import styles from './Slider.module.css'

export default function Slider({ 
  images = [], 
  links = [], 
  height = '450px', 
  width = '100%', 
  autoPlayInterval = 2000 
}) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % images.length)
  }, [images.length])

  const goToPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length)
  }, [images.length])

  const goToSlide = useCallback((index) => {
    setCurrentIndex(index)
  }, [])

  const stopPlay = useCallback(() => {
    setIsPlaying(false)
  }, [])

  const startPlay = useCallback(() => {
    setIsPlaying(true)
  }, [])

  useEffect(() => {
    if (!isPlaying || images.length === 0) return

    const timer = setInterval(goToNext, autoPlayInterval)
    return () => clearInterval(timer)
  }, [isPlaying, autoPlayInterval, goToNext, images.length])

  if (images.length === 0) return null

  return (
    <div 
      className={styles.slider}
      style={{ height, width }}
      onMouseEnter={stopPlay}
      onMouseLeave={startPlay}
    >
      <ul className={styles.sliderUl}>
        {images.map((img, index) => (
          <li
            key={index}
            className={styles.sliderLi}
            style={{ opacity: index === currentIndex ? 1 : 0 }}
          >
            <a
              href={links[index] || '#'}
              style={{ backgroundImage: `url(${img})` }}
            />
          </li>
        ))}
      </ul>

      <span className={styles.sliderBtn} onClick={goToPrev}>&lt;</span>
      <span className={styles.sliderBtn} onClick={goToNext}>&gt;</span>

      <ul className={`${styles.sliderNav} ${styles.clearfix}`}>
        {images.map((_, index) => (
          <li
            key={index}
            className={index === currentIndex ? styles.active : ''}
            onClick={() => goToSlide(index)}
          >
            {index}
          </li>
        ))}
      </ul>
    </div>
  )
}
