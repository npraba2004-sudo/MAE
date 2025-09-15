// ===============================
// Booking System - MongoDB Script
// ===============================

// Connect to database (in Mongo shell or Node.js use MongoClient)
// In Node.js, use MongoClient to connect to the database instead of 'use travelBookingDB'.

// Sample collection: bookings
// Document Structure Example:
// {
//   "_id": ObjectId(),
//   "passengerName": "John Doe",
//   "travelDate": "2025-09-20",
//   "destination": "Paris",
//   "bookingStatus": "Pending"
// }

// --------------------
// 1. CREATE operation
// --------------------
db.bookings.insertMany([
  {
    passengerName: "John Doe",
    travelDate: "2025-09-20",
    destination: "Paris",
    bookingStatus: "Pending"
  },
  {
    passengerName: "Alice Smith",
    travelDate: "2025-09-20",
    destination: "London",
    bookingStatus: "Confirmed"
  },
  {
    passengerName: "Michael Brown",
    travelDate: "2025-09-25",
    destination: "New York",
    bookingStatus: "Completed"
  }
]);

// --------------------
// 2. READ operation
// --------------------
print("All Bookings:");
printjson(db.bookings.find().toArray());

// --------------------
// 3. UPDATE operation
// Change bookingStatus of a passenger by name
// --------------------
db.bookings.updateMany(
  { passengerName: "John Doe" },     // condition (filter by passenger name)
  { $set: { bookingStatus: "Confirmed" } }  // new value
);

// Example: Update multiple by travelDate
db.bookings.updateMany(
  { travelDate: "2025-09-20" },
  { $set: { bookingStatus: "Checked-In" } }
);

// --------------------
// 4. DELETE operation
// Remove records where bookingStatus = "Completed"
// --------------------
db.bookings.deleteMany(
  { bookingStatus: "Completed" }
);

print("Remaining Bookings After Deletion:");
printjson(db.bookings.find().toArray());
const { MongoClient } = require("mongodb");

async function main() {
  const uri = "mongodb://localhost:27017";
  const client = new MongoClient(uri);

  try {
    await client.connect();
    const db = client.db("travelBookingDB");
    const bookings = db.collection("bookings");

    // READ (Display)
    const allBookings = await bookings.find().toArray();
    console.log("All Bookings:", allBookings);

    // Show only passengerName + status
    const statusList = await bookings.find({}, { projection: { passengerName: 1, bookingStatus: 1, _id: 0 } }).toArray();
    console.log("Booking Statuses:", statusList);

  } finally {
    await client.close();
  }
}

main().catch(console.error);