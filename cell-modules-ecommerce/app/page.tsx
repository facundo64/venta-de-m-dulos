import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { HeroSection } from "@/components/home/hero-section"
import { FeaturedProducts } from "@/components/home/featured-products"
import { CategoriesGrid } from "@/components/home/categories-grid"
import { PromotionsSection } from "@/components/home/promotions-section"
import { StatsSection } from "@/components/home/stats-section"
import { getProducts, getCategories } from "@/lib/database"

export default async function HomePage() {
  const [featuredProducts, categories] = await Promise.all([getProducts({ featured: true }), getCategories()])

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <CategoriesGrid categories={categories} />
        <FeaturedProducts products={featuredProducts} />
        <PromotionsSection />
        <StatsSection />
      </main>
      <Footer />
    </div>
  )
}
