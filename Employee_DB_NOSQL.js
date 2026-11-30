use Employee

db.employees.insertMany([
  { EmpId: 1, Name: "Arjun", Age: 28, Dept: "IT", Salary: 60000, "Email-Id": "arjun@co.com" },
  { EmpId: 2, Name: "Meera", Age: 32, Dept: "HR", Salary: 45000, "Email-Id": "meera@co.com" },
  { EmpId: 3, Name: "Rohan", Age: 26, Dept: "IT", Salary: 52000, "Email-Id": "rohan@co.com" },
  { EmpId: 4, Name: "Sneha", Age: 35, Dept: "Finance", Salary: 70000, "Email-Id": "sneha@co.com" },
  { EmpId: 5, Name: "Kiran", Age: 24, Dept: "HR", Salary: 28000, "Email-Id": "kiran@co.com" },
  { EmpId: 6, Name: "Divya", Age: 30, Dept: "IT", Salary: 80000, "Email-Id": "divya@co.com" },
  { EmpId: 10, Name: "Varun", Age: 29, Dept: "Finance", Salary: 55000, "Email-Id": "varun@old.com" },
  { EmpId: 11, Name: "ABC", Age: 33, Dept: "HR", Salary: 25000, "Email-Id": "abc@co.com" }
])

db.employees.find()

db.employees.find({}, { Name: 1, Dept: 1, _id: 0 })

db.employees.find({ Dept: "IT", Salary: { $gt: 50000 } })

db.employees.find({
  Age: { $gte: 25, $lte: 35 },
  Dept: { $in: ["IT", "HR"] }
}).sort({ Salary: -1 })

db.employees.find().sort({ Salary: -1 }).limit(3)

db.employees.updateOne(
  { EmpId: 10 },
  { $set: { "Email-Id": "varun@new.com" } }
)

db.employees.updateMany(
  { Dept: "IT" },
  { $inc: { Salary: 5000 } }
)

db.employees.replaceOne(
  { EmpId: 11 },
  { EmpId: 11, Name: "FEM", Age: 33, Dept: "HR", Salary: 25000, "Email-Id": "abc@co.com" }
)

db.employees.deleteMany({ Salary: { $lt: 30000 } })

db.employees.aggregate([
  { $group: { _id: "$Dept", totalEmployees: { $sum: 1 }, avgSalary: { avg:"Salary" }, maxSalary: { max:"Salary" } } },
  { $match: { avgSalary: { $gt: 50000 } } }
])