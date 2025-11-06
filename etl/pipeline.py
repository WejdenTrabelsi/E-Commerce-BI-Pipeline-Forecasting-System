import pandas as pd
import numpy as np
from sqlalchemy import create_engine
from dotenv import load_dotenv
import os
from datetime import datetime
from sklearn.linear_model import LinearRegression
import joblib

# Load environment variables
load_dotenv()

DB_PASSWORD = os.getenv("DB_PASSWORD")
DB_PORT = os.getenv("DB_PORT", "5433")

engine = create_engine(
    f"postgresql+psycopg2://postgres:{DB_PASSWORD}@localhost:{DB_PORT}/ecommerce_bi?client_encoding=utf8"
)


print("✅ Connected to database successfully!")

sales_data = pd.read_sql("SELECT * FROM fact_sales;", engine)
print(sales_data.head())


model = LinearRegression()
X = np.arange(len(sales_data)).reshape(-1, 1)
y = sales_data["revenue"].values
model.fit(X, y)

joblib.dump(model, "forecast_model.pkl")
print("📈 Forecast model saved successfully!")
