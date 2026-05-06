import { Navbar } from '@/components/navbar'
import { Hero3D } from '@/components/hero-3d'
import { Features } from '@/components/features'
import { Products } from '@/components/products'
import { Footer } from '@/components/footer'

export default function Page() {
  return (
    <main className="overflow-x-hidden">
      <Navbar />
      <Hero3D />
      <Features />
      <Products />
      <Footer />
    </main>
  )
}
