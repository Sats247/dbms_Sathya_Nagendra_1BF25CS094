use("Student")

db.createCollection("Student")

db.Student.insert({RollNo:1, Age:21, Cont:9876, email:"antara.de9@gmail.com"});
db.Student.insert({RollNo:2, Age:22, Cont:9976, email:"anushka.de9@gmail.com"});
db.Student.insert({RollNo:3, Age:21, Cont:4476, email:"anubhav.de9@gmail.com"});
db.Student.insert({RollNo:4, Age:20, Cont:4476})

db.Student.insert({RollNo:10, Age:23, Cont:2276, email:"rekha.de9@gmail.com"});
db.Student.find()

db.Student.update({RollNo:10}, {set:{email:"Abhinav@gmail.com"}})

db.Student.update({RollNo:10}, {$set:{email:"Abhinav@gmail.com"}})

db.Student.insert({RollNo:11, Age:22, Name:"ABC", Cont:2276, email:"rea.de9@gmail.com"})

db.Student.update({RollNo:11, Name:"ABC"}, {$set:{Name:"FEM"}})
db.Student.update({RollNo:11, Name:"ABC"}, {$set:{Name:"FEM"}})

db.Student.drop();

db.student.insertMany([
  { Rollno: 10, Age: 20, ContactNo: "9876543210", EmailId: "abc10@gmail.com", Name: "ABC" },
  { Rollno: 11, Age: 21, ContactNo: "9123456780", EmailId: "abc11@gmail.com", Name: "ABC" },
  { Rollno: 12, Age: 22, ContactNo: "9988776655", EmailId: "abc12@gmail.com", Name: "XYZ" }
])

db.student.updateOne(
  { Rollno: 10 },
  { $set: { EmailId: "newemail10@gmail.com" } }
)

db.student.updateOne(
  { Rollno: 11, Name: "ABC" },
  { $set: { Name: "FEM" } }
)

db.student.updateOne(
  { Rollno: 11, Name: "ABC" },
  { $set: { Name: "FEM" } }
)