-- Función para decrementar stock de productos
CREATE OR REPLACE FUNCTION decrement_stock(product_id UUID, quantity INTEGER)
RETURNS VOID AS $$
BEGIN
  UPDATE products 
  SET stock = stock - quantity 
  WHERE id = product_id AND stock >= quantity;
  
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Insufficient stock for product %', product_id;
  END IF;
END;
$$ LANGUAGE plpgsql;

-- Función para obtener estadísticas del dashboard
CREATE OR REPLACE FUNCTION get_dashboard_stats()
RETURNS JSON AS $$
DECLARE
  total_products INTEGER;
  low_stock_products INTEGER;
  total_orders INTEGER;
  pending_orders INTEGER;
  total_revenue DECIMAL(10,2);
  monthly_revenue DECIMAL(10,2);
BEGIN
  -- Total de productos activos
  SELECT COUNT(*) INTO total_products FROM products WHERE is_active = true;
  
  -- Productos con stock bajo (menos de 5)
  SELECT COUNT(*) INTO low_stock_products FROM products WHERE is_active = true AND stock < 5;
  
  -- Total de pedidos
  SELECT COUNT(*) INTO total_orders FROM orders;
  
  -- Pedidos pendientes
  SELECT COUNT(*) INTO pending_orders FROM orders WHERE status = 'pending';
  
  -- Revenue total
  SELECT COALESCE(SUM(total), 0) INTO total_revenue FROM orders WHERE status != 'cancelled';
  
  -- Revenue del mes actual
  SELECT COALESCE(SUM(total), 0) INTO monthly_revenue 
  FROM orders 
  WHERE status != 'cancelled' 
    AND EXTRACT(MONTH FROM created_at) = EXTRACT(MONTH FROM NOW())
    AND EXTRACT(YEAR FROM created_at) = EXTRACT(YEAR FROM NOW());
  
  RETURN json_build_object(
    'total_products', total_products,
    'low_stock_products', low_stock_products,
    'total_orders', total_orders,
    'pending_orders', pending_orders,
    'total_revenue', total_revenue,
    'monthly_revenue', monthly_revenue
  );
END;
$$ LANGUAGE plpgsql;
