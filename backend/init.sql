CREATE TABLE IF NOT EXISTS products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price NUMERIC(10, 2) NOT NULL,
    stock INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT NOW()
);

INSERT INTO products (name, description, price, stock) VALUES
    ('Wireless Mouse', 'Ergonomic wireless mouse with USB receiver', 19.99, 150),
    ('Mechanical Keyboard', 'RGB backlit mechanical keyboard', 59.99, 80),
    ('USB-C Hub', '7-in-1 USB-C hub with HDMI and SD card slot', 29.99, 120),
    ('Laptop Stand', 'Adjustable aluminum laptop stand', 34.50, 60),
    ('Webcam 1080p', 'Full HD webcam with built-in microphone', 45.00, 40)
ON CONFLICT DO NOTHING;
