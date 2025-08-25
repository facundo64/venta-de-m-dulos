-- Insertar categorías
INSERT INTO categories (name, description, image_url) VALUES
('Pantallas', 'Pantallas LCD, OLED y módulos de display para smartphones', '/placeholder.svg?height=200&width=200'),
('Baterías', 'Baterías de litio y módulos de carga para dispositivos móviles', '/placeholder.svg?height=200&width=200'),
('Cámaras', 'Módulos de cámara frontal y trasera para smartphones', '/placeholder.svg?height=200&width=200'),
('Flex', 'Cables flex, conectores y circuitos flexibles', '/placeholder.svg?height=200&width=200'),
('Audio', 'Altavoces, micrófonos y módulos de audio', '/placeholder.svg?height=200&width=200'),
('Sensores', 'Sensores de proximidad, huella digital y otros componentes', '/placeholder.svg?height=200&width=200')
ON CONFLICT (name) DO NOTHING;

-- Insertar marcas
INSERT INTO brands (name, logo_url) VALUES
('Apple', '/placeholder.svg?height=100&width=100'),
('Samsung', '/placeholder.svg?height=100&width=100'),
('Xiaomi', '/placeholder.svg?height=100&width=100'),
('Huawei', '/placeholder.svg?height=100&width=100'),
('OnePlus', '/placeholder.svg?height=100&width=100'),
('Google', '/placeholder.svg?height=100&width=100'),
('Motorola', '/placeholder.svg?height=100&width=100'),
('LG', '/placeholder.svg?height=100&width=100')
ON CONFLICT (name) DO NOTHING;

-- Insertar productos de ejemplo
WITH category_ids AS (
  SELECT id, name FROM categories
), brand_ids AS (
  SELECT id, name FROM brands
)
INSERT INTO products (name, description, technical_specs, price, original_price, stock, condition, category_id, brand_id, images, is_featured, is_active) 
SELECT 
  p.name,
  p.description,
  p.technical_specs::jsonb,
  p.price,
  p.original_price,
  p.stock,
  p.condition,
  c.id as category_id,
  b.id as brand_id,
  p.images,
  p.is_featured,
  p.is_active
FROM (VALUES
  ('iPhone 14 Pro Pantalla LCD Negra', 'Pantalla LCD de alta calidad para iPhone 14 Pro, incluye touch y marco', '{"resolution": "2556x1179", "size": "6.1 inch", "technology": "Super Retina XDR", "brightness": "1000 nits"}', 299.99, 349.99, 15, 'new', 'Pantallas', 'Apple', ARRAY['/iphone-14-pro-lcd-screen-replacement-black.png', '/iphone-14-pro-lcd-screen-side-view.png'], true, true),
  ('Samsung Galaxy S23 Batería Original', 'Batería original Samsung para Galaxy S23 con 3900mAh', '{"capacity": "3900mAh", "voltage": "3.85V", "technology": "Li-ion", "cycles": "500+"}', 45.99, 59.99, 25, 'new', 'Baterías', 'Samsung', ARRAY['/samsung-galaxy-s23-battery-replacement.png', '/samsung-galaxy-s23-battery-with-connector.png'], true, true),
  ('iPhone 13 Cámara Trasera Principal', 'Módulo de cámara trasera principal para iPhone 13, 12MP', '{"resolution": "12MP", "aperture": "f/1.6", "stabilization": "OIS", "features": "Night mode, 4K video"}', 89.99, 109.99, 8, 'new', 'Cámaras', 'Apple', ARRAY['/placeholder.svg?height=300&width=300'], false, true),
  ('Xiaomi Mi 11 Flex de Carga', 'Cable flex del puerto de carga para Xiaomi Mi 11', '{"connector": "USB-C", "compatibility": "Mi 11", "length": "15cm", "material": "Flexible PCB"}', 19.99, 24.99, 30, 'new', 'Flex', 'Xiaomi', ARRAY['/placeholder.svg?height=300&width=300'], false, true),
  ('Samsung Galaxy A54 Pantalla AMOLED', 'Pantalla AMOLED original para Galaxy A54 5G', '{"resolution": "2340x1080", "size": "6.4 inch", "technology": "Super AMOLED", "refresh_rate": "120Hz"}', 159.99, 189.99, 12, 'new', 'Pantallas', 'Samsung', ARRAY['/placeholder.svg?height=300&width=300'], true, true),
  ('iPhone 12 Altavoz Inferior', 'Altavoz inferior original para iPhone 12', '{"type": "Speaker", "position": "Bottom", "compatibility": "iPhone 12", "impedance": "8 ohms"}', 29.99, 39.99, 20, 'new', 'Audio', 'Apple', ARRAY['/placeholder.svg?height=300&width=300'], false, true)
) AS p(name, description, technical_specs, price, original_price, stock, condition, category_name, brand_name, images, is_featured, is_active)
JOIN category_ids c ON c.name = p.category_name
JOIN brand_ids b ON b.name = p.brand_name;
