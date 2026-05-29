import React from 'react'
import ReactDOM from 'react-dom/client'
import Slider from './components/Slider'
import './index.css'

const images = [
  '/imgs/img1.png',
  '/imgs/img2.png',
  '/imgs/img3.png',
  '/imgs/img4.png',
  '/imgs/img5.png'
]

const links = ['#', '#', '#', '#', '#']

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Slider 
      images={images}
      links={links}
      height="400px"
      width="100%"
      autoPlayInterval={2000}
    />
  </React.StrictMode>,
)
