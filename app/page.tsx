import FeaturesSection from '@/components/Home/FeaturesSection'
import HomeHero from '@/components/Home/HomeHero'
import HomeProduct from '@/components/Home/HomeProduct'
import StorySection from '@/components/Home/StorySection'
import ProductsPage from '@/components/products/ProductsPage'
import React from 'react'

function page() {
  return (
    <div className='bg-gray-50'>
      <HomeHero/>
      {/* <ProductsPage/> */}
      <HomeProduct/>
      <StorySection/>
      <FeaturesSection/>
    </div>
  )
}

export default page
