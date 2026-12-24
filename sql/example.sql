-- Запуск в новой SQLite БД. Суммы в копейках, день включительно.
PRAGMA foreign_keys = ON;
CREATE TABLE products (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL
);
CREATE TABLE listings (
  id INTEGER PRIMARY KEY,
  product_id INTEGER NOT NULL REFERENCES products,
  market TEXT NOT NULL,
  external_id TEXT NOT NULL,
  UNIQUE (market, external_id)
);
CREATE TABLE receipts (
  id INTEGER PRIMARY KEY,
  product_id INTEGER NOT NULL REFERENCES products,
  day TEXT NOT NULL,
  qty INTEGER NOT NULL CHECK(qty > 0),
  price INTEGER NOT NULL CHECK(price > 0)
);
CREATE TABLE sales (
  id INTEGER PRIMARY KEY,
  listing_id INTEGER NOT NULL REFERENCES listings,
  day TEXT NOT NULL,
  qty INTEGER NOT NULL CHECK(qty > 0),
  price INTEGER NOT NULL CHECK(price > 0)
);
CREATE TABLE expenses (
  sale_id INTEGER NOT NULL REFERENCES sales,
  category TEXT NOT NULL,
  amount INTEGER NOT NULL CHECK(amount >= 0),
  PRIMARY KEY (sale_id, category)
);
INSERT INTO products VALUES (1,'Товар А'),(2,'Товар Б');
INSERT INTO listings VALUES (1,1,'Ozon','oa'),(2,1,'WB','wa'),(3,2,'Ozon','ob');
INSERT INTO receipts VALUES
 (1,1,'2026-12-01',1,80000),(2,1,'2026-12-03',3,100000),(3,2,'2026-12-04',5,60000);
INSERT INTO sales VALUES
 (1,1,'2026-12-05',2,150000),(2,2,'2026-12-06',1,150000),(3,3,'2026-12-07',2,120000);
INSERT INTO expenses VALUES
 (1,'commission',30000),(1,'delivery',10000),(1,'ads',15000),
 (2,'commission',15000),(2,'delivery',5000),(2,'ads',10000),
 (3,'commission',24000),(3,'delivery',12000),(3,'ads',8000);
