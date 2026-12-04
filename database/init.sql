
CREATE TABLE IF NOT EXISTS products (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    price NUMERIC(10, 2) NOT NULL
        CHECK (price >= 0)
);

INSERT INTO products (name, price)
SELECT 'Smartphone', 15000
WHERE NOT EXISTS (
    SELECT 1 FROM products WHERE name = 'Smartphone'
);

INSERT INTO products (name, price)
SELECT 'Laptop', 45000
WHERE NOT EXISTS (
    SELECT 1 FROM products WHERE name = 'Laptop'
);

INSERT INTO products (name, price)
SELECT 'Headphones', 2000
WHERE NOT EXISTS (
    SELECT 1 FROM products WHERE name = 'Headphones'
);
