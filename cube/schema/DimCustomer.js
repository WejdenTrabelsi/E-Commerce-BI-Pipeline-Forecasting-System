cube(`DimCustomer`, {
  sql: `SELECT * FROM dim_customer`,

  dimensions: {
    customerId: { sql: `customer_id`, type: `number`, primaryKey: true },
    country: { sql: `country`, type: `string` }
  }
});
