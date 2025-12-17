import Hero from '@/components/Hero'
import FeaturedCourses from '@/components/FeaturedCourses'
import Features from '@/components/Features'
import Stats from '@/components/Stats'
import Testimonials from '@/components/Testimonials'
import Newsletter from '@/components/Newsletter'

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <Stats />
      <FeaturedCourses />
      <Testimonials />
      <Newsletter />
    </>
  )
}
