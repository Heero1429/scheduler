// // src/app/admin/page.js
// "use client";
// import { useState } from "react";

// export default function AdminUploadPage() {
//   const [file, setFile] = useState(null);
//   const [status, setStatus] = useState("");

//   const handleFileChange = (e) => {
//     setFile(e.target.files[0]);
//   };

//   const handleUpload = async (e) => {
//     e.preventDefault();
//     if (!file) {
//       setStatus("Please select a CSV file.");
//       return;
//     }

//     const formData = new FormData();
//     formData.append("file", file);

//     try {
//       setStatus("Uploading...");
//       const res = await fetch("/api/admin/upload-classes", {
//         method: "POST",
//         body: formData,
//       });

//       const result = await res.json();
//       if (res.ok) {
//         setStatus("✅ " + result.message);
//       } else {
//         setStatus("❌ Error: " + result.error);
//       }
//     } catch (error) {
//       console.error(error);
//       setStatus("❌ Failed to upload.");
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
//       <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">
//         <h1 className="text-2xl font-bold mb-4 text-gray-800">Upload Class Schedule</h1>
//         <form onSubmit={handleUpload} className="space-y-4">
//           <input
//             type="file"
//             accept=".csv"
//             onChange={handleFileChange}
//             className="block w-full text-sm text-gray-600
//                        file:mr-4 file:py-2 file:px-4
//                        file:rounded-lg file:border-0
//                        file:text-sm file:font-semibold
//                        file:bg-blue-50 file:text-blue-700
//                        hover:file:bg-blue-100"
//           />
//           <button
//             type="submit"
//             className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition"
//           >
//             Upload
//           </button>
//         </form>
//         {status && (
//           <p className="mt-4 text-center text-gray-700">{status}</p>
//         )}
//       </div>
//     </div>
//   );
// }
