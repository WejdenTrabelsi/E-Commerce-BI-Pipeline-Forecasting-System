# 🛒 E-Commerce BI Data Pipeline

## Overview
This project demonstrates a **data pipeline and forecasting system** for an e-commerce company using **PostgreSQL, Python, and Cube.js**.

The goal is to simulate a **Business Intelligence workflow** — from data extraction and transformation to visualization.

---

## ⚙️ Technologies Used
- **PostgreSQL** – Data warehouse
- **Python (Pandas, SQLAlchemy, Scikit-learn)** – ETL & Forecasting
- **Cube.js** – Analytical API layer
- **dotenv** – Secure credentials management

---

## 🧩 Data Pipeline
1. **Extract** sales data from PostgreSQL
2. **Transform** using Pandas
3. **Load** into a star-schema (dimensions & facts)
4. **Forecast** future sales using Linear Regression
5. **Visualize** via Cube.js Playground or Superset (optional)

---

## 📊 Database Schema
![schema](docs/schema.png)

Tables:
- `dim_customer`
- `dim_product`
- `dim_date`
- `fact_sales`
- `forecast_sales`

---

## 📈 Example Forecast Output

| forecast_date | predicted_revenue |
|----------------|------------------:|
| 2011-12-10     | 48784.46 |
| 2011-12-11     | 48875.26 |
| ... | ... |

---

## 🚀 Quick Start
```bash
# Create the database
psql -U postgres -p 5433 -f sql/schema.sql

# Run the main pipeline
python main_pipeline.py
