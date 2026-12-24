-- Если хотя бы одна продажа не покрыта партиями, блокируем отчёт.
-- Для каждого товара нумеруем поступившие и проданные единицы с начала учёта.
WITH lots AS (
  SELECT *, SUM(qty) OVER (PARTITION BY product_id ORDER BY day,id) AS last_unit
  FROM receipts
), orders AS (
  SELECT s.*, l.product_id, l.market,
         SUM(qty) OVER (PARTITION BY l.product_id ORDER BY s.day,s.id) AS last_unit
  FROM sales s JOIN listings l ON l.id=s.listing_id
), fifo AS (
  SELECT s.id, SUM(r.price * (MIN(s.last_unit,r.last_unit)
                    - MAX(s.last_unit-s.qty,r.last_unit-r.qty))) AS cost
  FROM orders s JOIN lots r ON r.product_id=s.product_id AND r.day<=s.day
    AND r.last_unit>s.last_unit-s.qty AND s.last_unit>r.last_unit-r.qty
  GROUP BY s.id
), deficit AS (
  SELECT s.id FROM orders s
  WHERE s.last_unit > COALESCE((
    SELECT MAX(r.last_unit) FROM lots r WHERE r.product_id=s.product_id AND r.day<=s.day
  ),0)
), fees AS (
  SELECT sale_id,SUM(amount) AS expenses FROM expenses GROUP BY sale_id
), lines AS (
  SELECT s.market, s.price*s.qty AS revenue, f.cost, COALESCE(e.expenses,0) AS expenses
  FROM orders s JOIN fifo f ON f.id=s.id LEFT JOIN fees e ON e.sale_id=s.id
  WHERE s.day BETWEEN '2026-12-01' AND '2026-12-07'
), summary AS (
  SELECT market, SUM(revenue) AS revenue, SUM(cost) AS cost, SUM(expenses) AS expenses FROM lines GROUP BY market
  UNION ALL
  SELECT 'Итого', COALESCE(SUM(revenue),0), COALESCE(SUM(cost),0), COALESCE(SUM(expenses),0) FROM lines
)
SELECT *, revenue-cost-expenses AS profit,
       ROUND(100.0*(revenue-cost-expenses)/NULLIF(revenue,0),2) AS margin_pct
FROM summary WHERE NOT EXISTS (SELECT 1 FROM deficit)
UNION ALL
SELECT 'Дефицит', NULL, NULL, NULL, NULL, NULL WHERE EXISTS (SELECT 1 FROM deficit);
