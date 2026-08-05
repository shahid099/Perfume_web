import HeroSection from '../components/HeroSection'
import ProductsPage from '../components/ProductsPage'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <>
      <main className="bg-gray-600">
        <HeroSection />
        <ProductsPage />
      </main>
      <footer className="bg-gray-600">
        <Footer />
      </footer>
    </>
  );
}
