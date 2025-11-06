cube(`DimDate`, {
  sql: `SELECT * FROM dim_date`,

  dimensions: {
    dateId: { sql: `date_id`, type: `number`, primaryKey: true },
    fullDate: { sql: `full_date`, type: `time` },
    year: { sql: `year`, type: `number` },
    month: { sql: `month`, type: `number` }
  }
});
