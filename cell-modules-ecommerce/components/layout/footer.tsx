import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-muted/50 border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="h-8 w-8 rounded bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">CP</span>
              </div>
              <span className="font-bold text-lg font-sans">CellParts Pro</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Tu proveedor confiable de módulos y repuestos para teléfonos celulares. Calidad garantizada y envíos a
              todo el país.
            </p>
          </div>

          {/* Products */}
          <div className="space-y-4">
            <h3 className="font-semibold">Productos</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/catalog?category=pantalla" className="text-muted-foreground hover:text-foreground">
                  Pantallas
                </Link>
              </li>
              <li>
                <Link href="/catalog?category=bateria" className="text-muted-foreground hover:text-foreground">
                  Baterías
                </Link>
              </li>
              <li>
                <Link href="/catalog?category=camara" className="text-muted-foreground hover:text-foreground">
                  Cámaras
                </Link>
              </li>
              <li>
                <Link href="/catalog?category=flex" className="text-muted-foreground hover:text-foreground">
                  Flex
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div className="space-y-4">
            <h3 className="font-semibold">Soporte</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/help" className="text-muted-foreground hover:text-foreground">
                  Centro de Ayuda
                </Link>
              </li>
              <li>
                <Link href="/shipping" className="text-muted-foreground hover:text-foreground">
                  Envíos
                </Link>
              </li>
              <li>
                <Link href="/returns" className="text-muted-foreground hover:text-foreground">
                  Devoluciones
                </Link>
              </li>
              <li>
                <Link href="/warranty" className="text-muted-foreground hover:text-foreground">
                  Garantías
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="font-semibold">Contacto</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>📧 info@cellpartspro.com</li>
              <li>📱 +54 11 1234-5678</li>
              <li>📍 Buenos Aires, Argentina</li>
              <li>🕒 Lun-Vie 9:00-18:00</li>
            </ul>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2024 CellParts Pro. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
