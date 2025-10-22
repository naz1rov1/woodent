import React from 'react'
import Header from './component/Header'
import Section1 from './component/Section1'
import InteriorGallerys from './component/InteriorGallerys'
import ProductCard from './component/ProductCard'
import CustomerPhotos from './component/CustomerPhotos'
import Footprint from './component/Footprint'
import Footer from './component/Footer'

const App = () => {
  return (
    <div>
      <Header />
      <Section1/>
      <InteriorGallerys/>
      <ProductCard/>
      <CustomerPhotos/>
      <Footprint/>
      <Footer/>
    </div>
  )
}

export default App