cube(`ForecastSales`, {
  sql: `SELECT * FROM public.forecast_sales`,

  measures: {
    totalPredictedRevenue: {
      sql: `predicted_revenue`,
      type: `sum`,
      title: `Total Predicted Revenue`
    },
    averagePredictedRevenue: {
      sql: `predicted_revenue`,
      type: `avg`,
      title: `Average Predicted Revenue`
    }
  },

  dimensions: {
    forecastDate: {
      sql: `forecast_date`,
      type: `time`,
      title: `Forecast Date`
    }
  }
});
