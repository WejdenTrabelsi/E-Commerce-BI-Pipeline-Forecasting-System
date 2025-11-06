cube(`DimProduct`, {
  sql: `SELECT * FROM dim_product`,

  dimensions: {
    productId: { sql: `product_id`, type: `number`, primaryKey: true },
    stockCode: { sql: `stock_code`, type: `string` },
    description: { sql: `description`, type: `string` }
  }
});
