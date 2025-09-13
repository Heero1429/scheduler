// import mysql from "mysql2/promise";
// import bcrypt from "bcryptjs";

// const pool = mysql.createPool({
//   host: "localhost",
//   user: "root",
//   password: "",
//   database: "scheduler_db",
// });

// async function seed() {
//   // Faculty accounts to create
//   const facultyAccounts = [
//     { name: "John Doe", email: "john@example.com", password: "faculty123" },
//     { name: "Jane Smith", email: "jane@example.com", password: "faculty123" },
//     { name: "Alice Johnson", email: "alice@example.com", password: "faculty123" },
//   ];

//   for (const faculty of facultyAccounts) {
//     const hashedPassword = await bcrypt.hash(faculty.password, 10);

//     // Insert faculty into database
//     await pool.query(
//       "INSERT INTO faculty (name, email, password) VALUES (?, ?, ?)",
//       [faculty.name, faculty.email, hashedPassword]
//     );

//     console.log(`✅ Faculty account created: ${faculty.name} (${faculty.email})`);
//   }

//   console.log("All test faculty accounts have been created!");
//   process.exit(0);
// }

// seed().catch((err) => {
//   console.error("Error seeding faculty:", err);
//   process.exit(1);
// });
