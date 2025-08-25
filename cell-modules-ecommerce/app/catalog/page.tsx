import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { CatalogContent } from "@/components/catalog/catalog-content"

export default function CatalogPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <CatalogContent />
      </main>
      <Footer />
    </div>
  )
}
