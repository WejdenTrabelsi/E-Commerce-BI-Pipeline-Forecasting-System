cube(`Sales`, {
  sql: `SELECT * FROM fact_sales`,

  joins: {
    DimCustomer: {
      sql: `${CUBE}.customer_id = ${DimCustomer}.customer_id`,
      relationship: `belongsTo`
    },
    DimProduct: {
      sql: `${CUBE}.product_id = ${DimProduct}.product_id`,
      relationship: `belongsTo`
    },
    DimDate: {
      sql: `${CUBE}.date_id = ${DimDate}.date_id`,
      relationship: `belongsTo`
    }
  },

  measures: {
    totalRevenue: {
      sql: `total_amount`,
      type: `sum`
    },
    avgOrderValue: {
      sql: `total_amount`,
      type: `avg`
    },
    transactionCount: {
      type: `count`
    },
    uniqueCustomers: {
      sql: `customer_id`,
      type: `countDistinct`
    }
  },

  dimensions: {
    invoiceNo: {
      sql: `invoice_no`,
      type: `string`
    }
  }
});
