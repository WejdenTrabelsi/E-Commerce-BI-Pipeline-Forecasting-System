
CREATE TABLE IF NOT EXISTS dim_customer (
    customer_id INTEGER PRIMARY KEY,
    original_customer_id VARCHAR(50),
    country VARCHAR(100),
    first_order_date DATE
);

CREATE TABLE IF NOT EXISTS dim_product (
    product_id INTEGER PRIMARY KEY,
    stock_code VARCHAR(50),
    description TEXT
);

CREATE TABLE IF NOT EXISTS dim_date (
    date_id INTEGER PRIMARY KEY,
    full_date DATE UNIQUE,
    year INT,
    quarter INT,
    month INT,
    day INT,
    day_of_week INT,
    month_name VARCHAR(20)
);

CREATE TABLE IF NOT EXISTS fact_sales (
    sale_id SERIAL PRIMARY KEY,
    invoice_no VARCHAR(50),
    customer_id INT,
    product_id INT,
    date_id INT,
    quantity INT,
    unit_price NUMERIC(10,2),
    total_amount NUMERIC(10,2)
);

CREATE TABLE IF NOT EXISTS forecast_sales (
    forecast_id SERIAL PRIMARY KEY,
    forecast_date DATE,
    predicted_revenue NUMERIC(12,2)
);

-- indexes
CREATE INDEX IF NOT EXISTS idx_fact_customer ON fact_sales(customer_id);
CREATE INDEX IF NOT EXISTS idx_fact_product ON fact_sales(product_id);
CREATE INDEX IF NOT EXISTS idx_fact_date ON fact_sales(date_id);
