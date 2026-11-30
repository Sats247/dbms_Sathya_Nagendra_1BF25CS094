use CustomerDB

db.createCollection("Customers")

db.Customers.insertMany([
  { Cust_id: 1, Acc_Bal: 800, Acc_Type: "Z" },
  { Cust_id: 1, Acc_Bal: 700, Acc_Type: "Z" },
  { Cust_id: 2, Acc_Bal: 1000, Acc_Type: "Y" },
  { Cust_id: 2, Acc_Bal: 500, Acc_Type: "Z" },
  { Cust_id: 3, Acc_Bal: 1500, Acc_Type: "Z" },
  { Cust_id: 4, Acc_Bal: 300, Acc_Type: "X" },
  { Cust_id: 4, Acc_Bal: 900, Acc_Type: "Z" }
])