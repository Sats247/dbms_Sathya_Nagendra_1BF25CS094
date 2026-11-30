use RestaurantDB

db.restaurants.insertMany([
{ address: { building: "1007", coord: [-73.85, 40.84], street: "Morris Park Ave", zipcode: "10462" }, borough: "Bronx", cuisine: "Bakery", grades: [{ date: new Date(), grade: "A", score: 2 }, { date: new Date(), grade: "A", score: 6 }], name: "Morris Park Bake Shop", restaurant_id: "30075445" },
{ address: { building: "469", coord: [-73.96, 40.66], street: "Flatbush Ave", zipcode: "11225" }, borough: "Brooklyn", cuisine: "Hamburgers", grades: [{ date: new Date(), grade: "A", score: 8 }], name: "Wendy's", restaurant_id: "30112340" },
{ address: { building: "351", coord: [-73.98, 40.76], street: "West 57 St", zipcode: "10019" }, borough: "Manhattan", cuisine: "Irish", grades: [{ date: new Date(), grade: "A", score: 4 }], name: "Dj Reynolds", restaurant_id: "30191841" },
{ address: { building: "2780", coord: [-73.98, 40.57], street: "Stillwell Ave", zipcode: "11224" }, borough: "Brooklyn", cuisine: "American", grades: [{ date: new Date(), grade: "B", score: 15 }], name: "Riviera Caterer", restaurant_id: "40356018" },
{ address: { building: "97-22", coord: [-73.86, 40.73], street: "63 Road", zipcode: "11374" }, borough: "Queens", cuisine: "Kosher", grades: [{ date: new Date(), grade: "A", score: 9 }], name: "Tov Kosher", restaurant_id: "40356068" },
{ address: { building: "8825", coord: [-73.88, 40.76], street: "Astoria Blvd", zipcode: "11369" }, borough: "Queens", cuisine: "American", grades: [{ date: new Date(), grade: "Z", score: 25 }], name: "Brunos", restaurant_id: "40356151" },
{ address: { building: "2206", coord: [-74.13, 40.61], street: "Victory Blvd", zipcode: "10314" }, borough: "Staten Island", cuisine: "Kosher", grades: [{ date: new Date(), grade: "A", score: 7 }], name: "Kosher Island", restaurant_id: "40356442" },
{ address: { building: "7114", coord: [-73.90, 40.61], street: "Avenue U", zipcode: "11234" }, borough: "Brooklyn", cuisine: "Deli", grades: [{ date: new Date(), grade: "A", score: 10 }], name: "Wilken's Fine Food", restaurant_id: "40356483" },
{ address: { building: "6409", coord: [-74.00, 40.62], street: "11 Ave", zipcode: "11219" }, borough: "Brooklyn", cuisine: "American", grades: [{ date: new Date(), grade: "B", score: 12 }], name: "Regina Caterers", restaurant_id: "40356649" },
{ address: { building: "1839", coord: [-73.94, 40.64], street: "Nostrand Ave", zipcode: "11226" }, borough: "Brooklyn", cuisine: "Ice Cream", grades: [{ date: new Date(), grade: "A", score: 5 }], name: "Taste The Tropics", restaurant_id: "40356731" }
])

db.restaurants.find()
db.restaurants.find().sort({ name: -1 })
db.restaurants.find({ "grades.score": { $not: { $gt: 10 } } }, { restaurant_id: 1, name: 1, borough: 1, cuisine: 1, _id: 0 })

db.restaurants.aggregate([{ unwind : "grades" }, { $group: { _id: "$name", avgScore: { avg : "grades.score" } } }])

db.restaurants.find({ "address.zipcode": /^10/ }, { name: 1, address: 1, _id: 0 })