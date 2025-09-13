// import { PrismaClient } from "@prisma/client";

// const prisma = new PrismaClient();

// export default async function FacultySchedule({ params }) {
//   const { id } = params;

//   // Fetch faculty with their assigned classes + rooms
//   const faculty = await prisma.faculty.findUnique({
//     where: { id: parseInt(id) },
//     include: {
//       classes: {
//         include: { room: true },
//         orderBy: { day: "asc" },
//       },
//     },
//   });

//   if (!faculty) {
//     return <div className="p-6 text-red-600">Faculty not found.</div>;
//   }

//   return (
//     <div className="p-6">
//       <h1 className="text-2xl font-bold mb-4">
//         {faculty.name} — Schedule
//       </h1>
//       <table className="min-w-full border border-gray-300 bg-white shadow-lg rounded-lg overflow-hidden">
//         <thead className="bg-blue-600 text-white">
//           <tr>
//             <th className="px-4 py-2">Class Code</th>
//             <th className="px-4 py-2">Course</th>
//             <th className="px-4 py-2">Day</th>
//             <th className="px-4 py-2">Time</th>
//             <th className="px-4 py-2">Block</th>
//             <th className="px-4 py-2">Room</th>
//           </tr>
//         </thead>
//         <tbody>
//           {faculty.classes.map((cls) => (
//             <tr key={cls.id} className="border-t text-center">
//               <td className="px-4 py-2">{cls.classCode}</td>
//               <td className="px-4 py-2">{cls.courseDesc}</td>
//               <td className="px-4 py-2">{cls.day}</td>
//               <td className="px-4 py-2">{cls.time}</td>
//               <td className="px-4 py-2">{cls.block}</td>
//               <td className="px-4 py-2">{cls.room?.name ?? "-"}</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }
