import React from 'react'
import Hero from './Hero'
import About from './About'
import DoctorProfile from './DoctorProfile'
import Service from './Service'
import WhyChoose from './WhyChoose'
import InfiniteSlider from './InfiniteSlider'
import Contact from './Contact'

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <WhyChoose />
      <InfiniteSlider />
      <DoctorProfile />
      <Service />
      <Contact/>
    </>
  )
}
