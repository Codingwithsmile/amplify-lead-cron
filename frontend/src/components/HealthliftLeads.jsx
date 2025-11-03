// // import React, { useState, useEffect } from "react";
// // import dataJson from "./data.json"; // adjust path if needed

// // export default function HealthliftLeads() {
// //   const [affiliates, setAffiliates] = useState([]);
// //   const [selectedAffiliateId, setSelectedAffiliateId] = useState("");
// //   const [selectedAffiliateName, setSelectedAffiliateName] = useState("");
// //   const [leads, setLeads] = useState([]);
// //   const [filteredLeads, setFilteredLeads] = useState([]);
// //   const [showTable, setShowTable] = useState(false);

// //   // Load JSON Affiliates
// //   useEffect(() => {
// //     setAffiliates(dataJson);
// //   }, []);

// //   // Fetch all leads from backend
// //   useEffect(() => {
// //     fetch("http://localhost:9000/api/healthlift-leads") // your new backend endpoint
// //       .then((res) => res.json())
// //       .then((data) => setLeads(data))
// //       .catch((err) => console.error("Error fetching leads:", err));
// //   }, []);

// //   // Filter leads by AffiliateID (match pub_id)
// //   useEffect(() => {
// //     if (selectedAffiliateId && leads.length > 0) {
// //       const matched = leads.filter(
// //         (lead) =>
// //           String(lead.s2)?.trim() === String(selectedAffiliateId)?.trim()
// //       );
// //       setFilteredLeads(matched);
// //     } else {
// //       setFilteredLeads([]);
// //     }
// //   }, [selectedAffiliateId, leads]);

// //   const handleSelect = (e) => {
// //     const id = e.target.value;
// //     setSelectedAffiliateId(id);
// //     const selected = affiliates.find((a) => String(a.AffiliateID) === id);
// //     setSelectedAffiliateName(selected ? selected.Name : "");
// //     setShowTable(false);
// //   };

// //   return (
// //     <div className="p-6">
// //       <h2 className="text-2xl mb-6 font-semibold">Healthlift Leads</h2>

// //       {/* Dropdown */}
// //       <select
// //         className="border p-2 rounded w-72"
// //         value={selectedAffiliateId}
// //         onChange={handleSelect}
// //       >
// //         <option value="">Select Affiliate</option>
// //         {affiliates.map((a) => (
// //           <option key={a.AffiliateID} value={a.AffiliateID}>
// //             {a.Name}
// //           </option>
// //         ))}
// //       </select>

// //       {/* Lead Count */}
// //       {selectedAffiliateId && (
// //         <div className="mt-6 text-lg">
// //           <strong>{selectedAffiliateName}</strong> ({selectedAffiliateId}) has{" "}
// //           <span
// //             onClick={() => setShowTable(!showTable)}
// //             className="text-blue-600 font-bold cursor-pointer underline"
// //             title="Click to view details"
// //           >
// //             {filteredLeads.length}
// //           </span>{" "}
// //           leads.
// //         </div>
// //       )}

// //       {/* Table */}
// //       {showTable && filteredLeads.length > 0 && (
// //         <div className="mt-6 overflow-x-auto">
// //           <table className="min-w-full border border-gray-300 bg-white rounded-lg shadow-sm">
// //             <thead className="bg-gray-100 text-gray-700">
// //               <tr>
// //                 <th className="py-2 px-4 border-b text-left">#</th>
// //                 <th className="py-2 px-4 border-b text-left">Pub ID</th>
// //                 <th className="py-2 px-4 border-b text-left">Name</th>
// //                 <th className="py-2 px-4 border-b text-left">Email</th>
// //                 <th className="py-2 px-4 border-b text-left">Phone</th>
// //                 <th className="py-2 px-4 border-b text-left">Created At</th>
// //               </tr>
// //             </thead>
// //             <tbody>
// //               {filteredLeads.map((lead, index) => (
// //                 <tr
// //                   key={lead.id || index}
// //                   className="hover:bg-gray-50 transition"
// //                 >
// //                   <td className="py-2 px-4 border-b">{index + 1}</td>
// //                   <td className="py-2 px-4 border-b">{lead.pub_id}</td>
// //                   <td className="py-2 px-4 border-b">{lead.first_name} {lead.last_name}</td>
// //                   <td className="py-2 px-4 border-b">{lead.email}</td>
// //                   <td className="py-2 px-4 border-b">{lead.phone}</td>
// //                   <td className="py-2 px-4 border-b">
// //                     {new Date(lead.created_at).toLocaleString()}
// //                   </td>
// //                 </tr>
// //               ))}
// //             </tbody>
// //           </table>
// //         </div>
// //       )}

// //       {/* No leads case */}
// //       {selectedAffiliateId && filteredLeads.length === 0 && (
// //         <div className="mt-6 text-gray-600">
// //           No leads found for this affiliate.
// //         </div>
// //       )}
// //     </div>
// //   );
// // }


// import React, { useState, useEffect } from "react";
// import dataJson from "../../public/data.json"; // adjust path if needed

// export default function HealthliftLeads() {
//   const [affiliates, setAffiliates] = useState([]);
//   const [selectedAffiliateId, setSelectedAffiliateId] = useState("");
//   const [selectedAffiliateName, setSelectedAffiliateName] = useState("");
//   const [leads, setLeads] = useState([]);
//   const [filteredLeads, setFilteredLeads] = useState([]);
//   const [showTable, setShowTable] = useState(false);

//   useEffect(() => {
//     setAffiliates(dataJson);
//   }, []);

//   useEffect(() => {
//   fetch("http://localhost:3001/healthlift-leads")
//     .then((res) => res.json())
//     .then((data) => {
//       if (data && data.data) setLeads(data.data); // ✅ store actual leads array
//       else setLeads([]);
//     })
//     .catch((err) => console.error("Error fetching leads:", err));
// }, []);
                                                                                        

//   useEffect(() => {
//     if (selectedAffiliateId && leads.length > 0) {
//         debugger;
//       const matched = leads.filter(
        
//         (lead) => String(lead.s2)?.trim() === String(selectedAffiliateId)?.trim()
//       );
//       setFilteredLeads(matched);
//       debugger;
//     } else {
//       setFilteredLeads([]);
//     }
//   }, [selectedAffiliateId, leads]);

//   const handleSelect = (e) => {
//     const id = e.target.value;
//     setSelectedAffiliateId(id);
//     const selected = affiliates.find((a) => String(a.AffiliateID) === id);
//     setSelectedAffiliateName(selected ? selected.Name : "");
//     setShowTable(false);
//   };

//   return (
//     <div className="p-8 bg-gray-50 min-h-screen">
//       <h2 className="text-3xl font-bold mb-6 text-gray-800 border-b pb-3">
//         Healthlift Leads
//       </h2>

//       {/* Dropdown */}
//       <div className="flex items-center space-x-4 mb-6">
//         <label className="font-semibold text-gray-700">Select Affiliate:</label>
//         <select
//           className="border border-gray-300 rounded-md p-2 shadow-sm focus:ring-2 focus:ring-blue-400 focus:outline-none"
//           value={selectedAffiliateId}
//           onChange={handleSelect}
//         >
//           <option value="">Select</option>
//           {affiliates.map((a) => (
//             <option key={a.AffiliateID} value={a.AffiliateID}>
//               {a.Name}
//             </option>
//           ))}
//         </select>
//       </div>

//       {/* Lead Count */}
//       {selectedAffiliateId && (
//         <div className="mb-6 text-lg">
//           <strong className="text-gray-800">{selectedAffiliateName}</strong>{" "}
//           ({selectedAffiliateId}) has{" "}
//           <span
//             onClick={() => setShowTable(!showTable)}
//             className="text-blue-600 font-bold cursor-pointer hover:underline"
//           >
//             {filteredLeads.length}
//           </span>{" "}
//           leads.
//         </div>
//       )}

//       {/* Table */}
//       {showTable && filteredLeads.length > 0 && (
//         <div className="overflow-x-auto bg-white shadow-lg rounded-lg border border-gray-200">
//           <table className="min-w-full text-sm text-left text-gray-700">
//             <thead className="sticky top-0 bg-blue-100 text-gray-800 uppercase text-xs">
//               <tr>
//                 <th className="px-4 py-3">#</th>
//                 <th className="px-4 py-3">First Name</th>
//                 <th className="px-4 py-3">Last Name</th>
//                 <th className="px-4 py-3">Email</th>
//                 <th className="px-4 py-3">Caller ID</th>
//                 <th className="px-4 py-3">DOB</th>
//                 <th className="px-4 py-3">State</th>
//                 <th className="px-4 py-3">Zip</th>
//                 <th className="px-4 py-3">Coverage Type</th>
//                 <th className="px-4 py-3">Residence Status</th>
//                 <th className="px-4 py-3">Currently Insured</th>
//                 <th className="px-4 py-3">Annual Income</th>
//                 <th className="px-4 py-3">SRC</th>
//                 <th className="px-4 py-3">Traffic Source ID</th>
//                 <th className="px-4 py-3">S1</th>
//                 <th className="px-4 py-3">S2</th>
//                 <th className="px-4 py-3">IP Address</th>
//                 <th className="px-4 py-3">Created At</th>
//               </tr>
//             </thead>

//             <tbody>
//               {filteredLeads.map((lead, index) => (
//                 <tr
//                   key={lead.id || index}
//                   className={`border-b border-gray-200 ${
//                     index % 2 === 0 ? "bg-gray-50" : "bg-white"
//                   } hover:bg-blue-50 transition`}
//                 >
//                   <td className="px-4 py-2">{index + 1}</td>
//                   <td className="px-4 py-2">{lead.first_name}</td>
//                   <td className="px-4 py-2">{lead.last_name}</td>
//                   <td className="px-4 py-2 truncate max-w-[200px]" title={lead.email}>
//                     {lead.email}
//                   </td>
//                   <td className="px-4 py-2">{lead.caller_id}</td>
//                   <td className="px-4 py-2">{lead.dob}</td>
//                   <td className="px-4 py-2">{lead.state}</td>
//                   <td className="px-4 py-2">{lead.zip}</td>
//                   <td className="px-4 py-2">{lead.coverage_type}</td>
//                   <td className="px-4 py-2">{lead.residence_status}</td>
//                   <td className="px-4 py-2">{lead.currently_insured}</td>
//                   <td className="px-4 py-2">{lead.annual_income}</td>
//                   <td className="px-4 py-2">{lead.SRC}</td>
//                   <td className="px-4 py-2 truncate max-w-[150px]" title={lead.traffic_source_id}>
//                     {lead.traffic_source_id}
//                   </td>
//                   <td className="px-4 py-2">{lead.s1}</td>
//                   <td className="px-4 py-2">{lead.s2}</td>
//                   <td className="px-4 py-2">{lead.ip_address}</td>
//                   <td className="px-4 py-2">
//                     {new Date(lead.created_at).toLocaleString()}
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}

//       {/* No leads case */}
//       {selectedAffiliateId && filteredLeads.length === 0 && (
//         <div className="mt-6 text-gray-600">
//           No leads found for this affiliate.
//         </div>
//       )}
//     </div>
//   );
// }

// import React, { useState, useEffect } from "react";
// import dataJson from "../../public/data.json";

// export default function HealthliftLeads() {
//   const [affiliates, setAffiliates] = useState([]);
//   const [selectedAffiliateId, setSelectedAffiliateId] = useState("");
//   const [selectedAffiliateName, setSelectedAffiliateName] = useState("");
//   const [leads, setLeads] = useState([]);
//   const [filteredLeads, setFilteredLeads] = useState([]);
//   const [showTable, setShowTable] = useState(false);
//   const [timezone, setTimezone] = useState("UTC"); // Default timezone

//   useEffect(() => {
//     setAffiliates(dataJson);
    
//     // Try to get user's local timezone
//     const userTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
//     setTimezone(userTimezone);
//   }, []);

//   useEffect(() => {
//     fetch("http://localhost:3001/healthlift-leads")
//       .then((res) => res.json())
//       .then((data) => {
//         if (data && data.data) setLeads(data.data);
//         else setLeads([]);
//       })
//       .catch((err) => console.error("Error fetching leads:", err));
//   }, []);

//   // Function to convert UTC to local time
//   const convertToLocalTime = (utcDateString, targetTimezone = timezone) => {
//     if (!utcDateString) return "N/A";
    
//     try {
//       const date = new Date(utcDateString);
      
//       // If the date is invalid, return original string
//       if (isNaN(date.getTime())) {
//         return utcDateString;
//       }
      
//       return date.toLocaleString('en-US', {
//         timeZone: targetTimezone,
//         year: 'numeric',
//         month: '2-digit',
//         day: '2-digit',
//         hour: '2-digit',
//         minute: '2-digit',
//         second: '2-digit',
//         hour12: false
//       });
//     } catch (error) {
//       console.error('Date conversion error:', error);
//       return utcDateString;
//     }
//   };

//   // Function to get timezone options
//   const getTimezoneOptions = () => {
//     const commonTimezones = [
//       'UTC',
//       'America/New_York',
//       'America/Chicago',
//       'America/Denver',
//       'America/Los_Angeles',
//       'America/Toronto',
//       'America/Winnipeg',
//       'America/Edmonton',
//       'America/Vancouver',
//       'America/St_Johns',
//       'America/Whitehorse',
//       'Europe/London',
//       'Europe/Paris',
//       'Asia/Kolkata',
//       'Asia/Tokyo',
//       'Australia/Sydney'
//     ];
    
//     return commonTimezones.map(tz => ({
//       value: tz,
//       label: tz.replace('_', ' ')
//     }));
//   };

//   useEffect(() => {
//     if (selectedAffiliateId && leads.length > 0) {
//       const matched = leads.filter(
//         (lead) => String(lead.s2)?.trim() === String(selectedAffiliateId)?.trim()
//       );
//       setFilteredLeads(matched);
//     } else {
//       setFilteredLeads([]);
//     }
//   }, [selectedAffiliateId, leads]);

//   const handleSelect = (e) => {
//     const id = e.target.value;
//     setSelectedAffiliateId(id);
//     const selected = affiliates.find((a) => String(a.AffiliateID) === id);
//     setSelectedAffiliateName(selected ? selected.Name : "");
//     setShowTable(false);
//   };

//   const handleTimezoneChange = (e) => {
//     setTimezone(e.target.value);
//   };

//   return (
//     <div className="p-8 bg-gray-50 min-h-screen">
//       <h2 className="text-3xl font-bold mb-6 text-gray-800 border-b pb-3">
//         Healthlift Leads
//       </h2>

//       {/* Timezone Selector */}
//       <div className="mb-6 p-4 bg-white rounded-lg shadow">
//         <label className="block text-sm font-medium text-gray-700 mb-2">
//           Display Timezone:
//         </label>
//         <select
//           value={timezone}
//           onChange={handleTimezoneChange}
//           className="border border-gray-300 rounded-md p-2 shadow-sm focus:ring-2 focus:ring-blue-400 focus:outline-none"
//         >
//           {getTimezoneOptions().map(option => (
//             <option key={option.value} value={option.value}>
//               {option.label}
//             </option>
//           ))}
//         </select>
//         <p className="text-sm text-gray-600 mt-2">
//           Currently displaying times in: <strong>{timezone}</strong>
//         </p>
//       </div>

//       {/* Affiliate Dropdown */}
//       <div className="flex items-center space-x-4 mb-6">
//         <label className="font-semibold text-gray-700">Select Affiliate:</label>
//         <select
//           className="border border-gray-300 rounded-md p-2 shadow-sm focus:ring-2 focus:ring-blue-400 focus:outline-none"
//           value={selectedAffiliateId}
//           onChange={handleSelect}
//         >
//           <option value="">Select</option>
//           {affiliates.map((a) => (
//             <option key={a.AffiliateID} value={a.AffiliateID}>
//               {a.Name}
//             </option>
//           ))}
//         </select>
//       </div>

//       {/* Lead Count */}
//       {selectedAffiliateId && (
//         <div className="mb-6 text-lg">
//           <strong className="text-gray-800">{selectedAffiliateName}</strong>{" "}
//           ({selectedAffiliateId}) has{" "}
//           <span
//             onClick={() => setShowTable(!showTable)}
//             className="text-blue-600 font-bold cursor-pointer hover:underline"
//           >
//             {filteredLeads.length}
//           </span>{" "}
//           leads.
//         </div>
//       )}

//       {/* Table */}
//       {showTable && filteredLeads.length > 0 && (
//         <div className="overflow-x-auto bg-white shadow-lg rounded-lg border border-gray-200">
//           <div className="p-4 bg-blue-50 border-b">
//             <strong>Timezone:</strong> {timezone}
//           </div>
//           <table className="min-w-full text-sm text-left text-gray-700">
//             <thead className="sticky top-0 bg-blue-100 text-gray-800 uppercase text-xs">
//               <tr>
//                 <th className="px-4 py-3">#</th>
//                 <th className="px-4 py-3">First Name</th>
//                 <th className="px-4 py-3">Last Name</th>
//                 <th className="px-4 py-3">Email</th>
//                 <th className="px-4 py-3">Caller ID</th>
//                 <th className="px-4 py-3">Created At ({timezone})</th>
//                 <th className="px-4 py-3">UTC Time</th>
//               </tr>
//             </thead>

//             <tbody>
//               {filteredLeads.map((lead, index) => (
//                 <tr
//                   key={lead.id || index}
//                   className={`border-b border-gray-200 ${
//                     index % 2 === 0 ? "bg-gray-50" : "bg-white"
//                   } hover:bg-blue-50 transition`}
//                 >
//                   <td className="px-4 py-2">{index + 1}</td>
//                   <td className="px-4 py-2">{lead.first_name}</td>
//                   <td className="px-4 py-2">{lead.last_name}</td>
//                   <td className="px-4 py-2 truncate max-w-[200px]" title={lead.email}>
//                     {lead.email}
//                   </td>
//                   <td className="px-4 py-2">{lead.caller_id}</td>
//                   <td className="px-4 py-2 font-medium">
//                     {convertToLocalTime(lead.created_at)}
//                   </td>
//                   <td className="px-4 py-2 text-gray-500 text-xs">
//                     {lead.created_at ? new Date(lead.created_at).toISOString().replace('T', ' ').substring(0, 19) : 'N/A'}
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}

//       {/* No leads case */}
//       {selectedAffiliateId && filteredLeads.length === 0 && (
//         <div className="mt-6 text-gray-600">
//           No leads found for this affiliate.
//         </div>
//       )}
//     </div>
//   );
// }


// import React, { useState, useEffect } from "react";
// import dataJson from "../../public/data.json";

// export default function HealthliftLeads() {
//   const [affiliates, setAffiliates] = useState([]);
//   const [selectedAffiliateId, setSelectedAffiliateId] = useState("");
//   const [selectedAffiliateName, setSelectedAffiliateName] = useState("");
//   const [leads, setLeads] = useState([]);
//   const [filteredLeads, setFilteredLeads] = useState([]);
//   const [showTable, setShowTable] = useState(false);
//   const [timezone, setTimezone] = useState("UTC");
//   const [dateFilter, setDateFilter] = useState({
//     startDate: "",
//     endDate: ""
//   });
//   const [dateCounts, setDateCounts] = useState([]);

//   useEffect(() => {
//     setAffiliates(dataJson);
    
//     // Try to get user's local timezone
//     const userTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
//     setTimezone(userTimezone);
//   }, []);

//   useEffect(() => {
//     fetch("http://localhost:3001/healthlift-leads")
//       .then((res) => res.json())
//       .then((data) => {
//         if (data && data.data) setLeads(data.data);
//         else setLeads([]);
//       })
//       .catch((err) => console.error("Error fetching leads:", err));
//   }, []);

//   // Function to convert UTC to local time
//   const convertToLocalTime = (utcDateString, targetTimezone = timezone) => {
//     if (!utcDateString) return "N/A";
    
//     try {
//       const date = new Date(utcDateString);
      
//       if (isNaN(date.getTime())) {
//         return utcDateString;
//       }
      
//       return date.toLocaleString('en-US', {
//         timeZone: targetTimezone,
//         year: 'numeric',
//         month: '2-digit',
//         day: '2-digit',
//         hour: '2-digit',
//         minute: '2-digit',
//         second: '2-digit',
//         hour12: false
//       });
//     } catch (error) {
//       console.error('Date conversion error:', error);
//       return utcDateString;
//     }
//   };

//   // Function to get just the date part in local timezone
//   const getLocalDate = (utcDateString, targetTimezone = timezone) => {
//     if (!utcDateString) return "N/A";
    
//     try {
//       const date = new Date(utcDateString);
      
//       if (isNaN(date.getTime())) {
//         return utcDateString;
//       }
      
//       return date.toLocaleDateString('en-CA', { // YYYY-MM-DD format
//         timeZone: targetTimezone,
//         year: 'numeric',
//         month: '2-digit',
//         day: '2-digit'
//       });
//     } catch (error) {
//       console.error('Date conversion error:', error);
//       return utcDateString;
//     }
//   };

//   // Calculate date counts for the selected affiliate
//   const calculateDateCounts = (leads) => {
//     const counts = {};
    
//     leads.forEach(lead => {
//       const localDate = getLocalDate(lead.created_at);
//       counts[localDate] = (counts[localDate] || 0) + 1;
//     });
    
//     // Convert to array and sort by date (newest first)
//     return Object.entries(counts)
//       .map(([date, count]) => ({ date, count }))
//       .sort((a, b) => new Date(b.date) - new Date(a.date));
//   };

//   // Filter leads by date range
//   const filterLeadsByDate = (leads, startDate, endDate) => {
//     if (!startDate && !endDate) return leads;
    
//     return leads.filter(lead => {
//       const leadDate = getLocalDate(lead.created_at);
//       const leadDateTime = new Date(leadDate + 'T00:00:00');
      
//       if (startDate && endDate) {
//         const startDateTime = new Date(startDate + 'T00:00:00');
//         const endDateTime = new Date(endDate + 'T23:59:59');
//         return leadDateTime >= startDateTime && leadDateTime <= endDateTime;
//       } else if (startDate) {
//         const startDateTime = new Date(startDate + 'T00:00:00');
//         return leadDateTime >= startDateTime;
//       } else if (endDate) {
//         const endDateTime = new Date(endDate + 'T23:59:59');
//         return leadDateTime <= endDateTime;
//       }
      
//       return true;
//     });
//   };

//   // Function to get timezone options
//   const getTimezoneOptions = () => {
//     const timezones = [
//       // UTC
//       { value: 'UTC', label: 'UTC', group: 'Universal' },
      
//       // United States
//       { value: 'America/New_York', label: 'Eastern Time (US & Canada)', group: 'United States' },
//       { value: 'America/Chicago', label: 'Central Time (US & Canada)', group: 'United States' },
//       { value: 'America/Denver', label: 'Mountain Time (US & Canada)', group: 'United States' },
//       { value: 'America/Phoenix', label: 'Arizona', group: 'United States' },
//       { value: 'America/Los_Angeles', label: 'Pacific Time (US & Canada)', group: 'United States' },
//       { value: 'America/Anchorage', label: 'Alaska', group: 'United States' },
//       { value: 'Pacific/Honolulu', label: 'Hawaii', group: 'United States' },
      
//       // Canada
//       { value: 'America/St_Johns', label: 'Newfoundland Time (Canada)', group: 'Canada' },
//       { value: 'America/Halifax', label: 'Atlantic Time (Canada)', group: 'Canada' },
//       { value: 'America/Toronto', label: 'Eastern Time (Toronto)', group: 'Canada' },
//       { value: 'America/Winnipeg', label: 'Central Time (Winnipeg)', group: 'Canada' },
//       { value: 'America/Edmonton', label: 'Mountain Time (Edmonton)', group: 'Canada' },
//       { value: 'America/Vancouver', label: 'Pacific Time (Vancouver)', group: 'Canada' },
//       { value: 'America/Whitehorse', label: 'Yukon Time', group: 'Canada' },
      
//       // India
//       { value: 'Asia/Kolkata', label: 'India Standard Time', group: 'India' },
      
//       // Europe
//       { value: 'Europe/London', label: 'Greenwich Mean Time (London)', group: 'Europe' },
//       { value: 'Europe/Paris', label: 'Central European Time (Paris)', group: 'Europe' },
//       { value: 'Europe/Berlin', label: 'Central European Time (Berlin)', group: 'Europe' },
      
//       // Asia
//       { value: 'Asia/Tokyo', label: 'Japan Standard Time', group: 'Asia' },
//       { value: 'Asia/Singapore', label: 'Singapore Time', group: 'Asia' },
//       { value: 'Asia/Hong_Kong', label: 'Hong Kong Time', group: 'Asia' },
//       { value: 'Asia/Shanghai', label: 'China Standard Time', group: 'Asia' },
      
//       // Australia
//       { value: 'Australia/Sydney', label: 'Australian Eastern Time', group: 'Australia' },
//       { value: 'Australia/Perth', label: 'Australian Western Time', group: 'Australia' }
//     ];
    
//     return timezones;
//   };

//   // Group timezones by region
//   const getGroupedTimezoneOptions = () => {
//     const timezones = getTimezoneOptions();
//     const grouped = {};
    
//     timezones.forEach(tz => {
//       if (!grouped[tz.group]) {
//         grouped[tz.group] = [];
//       }
//       grouped[tz.group].push(tz);
//     });
    
//     return grouped;
//   };

//   // Handle affiliate selection
//   const handleSelect = (e) => {
//     const id = e.target.value;
//     setSelectedAffiliateId(id);
//     const selected = affiliates.find((a) => String(a.AffiliateID) === id);
//     setSelectedAffiliateName(selected ? selected.Name : "");
//     setShowTable(false);
//     setDateFilter({ startDate: "", endDate: "" });
//   };

//   // Handle timezone change
//   const handleTimezoneChange = (e) => {
//     setTimezone(e.target.value);
//   };

//   // Handle date filter changes
//   const handleDateFilterChange = (field, value) => {
//     setDateFilter(prev => ({
//       ...prev,
//       [field]: value
//     }));
//   };

//   // Clear date filters
//   const clearDateFilters = () => {
//     setDateFilter({ startDate: "", endDate: "" });
//   };

//   // Apply date filters
//   useEffect(() => {
//     if (selectedAffiliateId && leads.length > 0) {
//       let matched = leads.filter(
//         (lead) => String(lead.s2)?.trim() === String(selectedAffiliateId)?.trim()
//       );
      
//       // Apply date filtering
//       matched = filterLeadsByDate(matched, dateFilter.startDate, dateFilter.endDate);
      
//       setFilteredLeads(matched);
      
//       // Calculate date counts for the filtered results
//       setDateCounts(calculateDateCounts(matched));
//     } else {
//       setFilteredLeads([]);
//       setDateCounts([]);
//     }
//   }, [selectedAffiliateId, leads, dateFilter, timezone]);

//   // Get current time in selected timezone for reference
//   const getCurrentTimeInTimezone = () => {
//     try {
//       return new Date().toLocaleString('en-US', {
//         timeZone: timezone,
//         timeZoneName: 'short',
//         hour12: false
//       });
//     } catch (error) {
//       return "Unable to display current time";
//     }
//   };

//   // Format date for display
//   const formatDisplayDate = (dateString) => {
//     try {
//       const date = new Date(dateString + 'T00:00:00');
//       return date.toLocaleDateString('en-US', {
//         weekday: 'short',
//         year: 'numeric',
//         month: 'short',
//         day: 'numeric'
//       });
//     } catch (error) {
//       return dateString;
//     }
//   };

//   return (
//     <div className="p-8 bg-gray-50 min-h-screen">
//       <h2 className="text-3xl font-bold mb-6 text-gray-800 border-b pb-3">
//         Healthlift Leads
//       </h2>

//       {/* Timezone Selector */}
//       <div className="mb-6 p-4 bg-white rounded-lg shadow">
//         <label className="block text-sm font-medium text-gray-700 mb-2">
//           Display Timezone:
//         </label>
//         <select
//           value={timezone}
//           onChange={handleTimezoneChange}
//           className="border border-gray-300 rounded-md p-2 shadow-sm focus:ring-2 focus:ring-blue-400 focus:outline-none w-full max-w-md"
//         >
//           {Object.entries(getGroupedTimezoneOptions()).map(([group, timezones]) => (
//             <optgroup key={group} label={group}>
//               {timezones.map(option => (
//                 <option key={option.value} value={option.value}>
//                   {option.label}
//                 </option>
//               ))}
//             </optgroup>
//           ))}
//         </select>
//         <div className="mt-2 text-sm text-gray-600">
//           <p>Currently displaying times in: <strong>{timezone}</strong></p>
//           <p className="text-xs mt-1">
//             Current time: {getCurrentTimeInTimezone()}
//           </p>
//         </div>
//       </div>

//       {/* Affiliate Dropdown */}
//       <div className="flex items-center space-x-4 mb-6">
//         <label className="font-semibold text-gray-700">Select Affiliate:</label>
//         <select
//           className="border border-gray-300 rounded-md p-2 shadow-sm focus:ring-2 focus:ring-blue-400 focus:outline-none"
//           value={selectedAffiliateId}
//           onChange={handleSelect}
//         >
//           <option value="">Select</option>
//           {affiliates.map((a) => (
//             <option key={a.AffiliateID} value={a.AffiliateID}>
//               {a.Name}
//             </option>
//           ))}
//         </select>
//       </div>

//       {/* Lead Count and Date Filter */}
//       {selectedAffiliateId && (
//         <div className="mb-6">
//           <div className="flex items-center justify-between mb-4">
//             <div className="text-lg">
//               <strong className="text-gray-800">{selectedAffiliateName}</strong>{" "}
//               ({selectedAffiliateId}) has{" "}
//               <span
//                 onClick={() => setShowTable(!showTable)}
//                 className="text-blue-600 font-bold cursor-pointer hover:underline"
//               >
//                 {filteredLeads.length}
//               </span>{" "}
//               leads.
//               {dateFilter.startDate && dateFilter.endDate && (
//                 <span className="text-sm text-gray-600 ml-2">
//                   (Filtered: {dateFilter.startDate} to {dateFilter.endDate})
//                 </span>
//               )}
//             </div>
            
//             {/* Date Filter Controls */}
//             <div className="flex items-center space-x-4">
//               <div className="flex items-center space-x-2">
//                 <label className="text-sm text-gray-700">From:</label>
//                 <input
//                   type="date"
//                   value={dateFilter.startDate}
//                   onChange={(e) => handleDateFilterChange('startDate', e.target.value)}
//                   className="border border-gray-300 rounded-md p-1 text-sm"
//                 />
//               </div>
//               <div className="flex items-center space-x-2">
//                 <label className="text-sm text-gray-700">To:</label>
//                 <input
//                   type="date"
//                   value={dateFilter.endDate}
//                   onChange={(e) => handleDateFilterChange('endDate', e.target.value)}
//                   className="border border-gray-300 rounded-md p-1 text-sm"
//                 />
//               </div>
//               {(dateFilter.startDate || dateFilter.endDate) && (
//                 <button
//                   onClick={clearDateFilters}
//                   className="text-sm text-red-600 hover:text-red-800 underline"
//                 >
//                   Clear Filters
//                 </button>
//               )}
//             </div>
//           </div>

//           {/* Date-wise Counts */}
//           {dateCounts.length > 0 && (
//             <div className="bg-white rounded-lg shadow p-4 mb-4">
//               <h3 className="font-semibold text-gray-800 mb-3">Leads by Date ({timezone})</h3>
//               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
//                 {dateCounts.map(({ date, count }) => (
//                   <div
//                     key={date}
//                     className="flex justify-between items-center p-3 bg-blue-50 rounded-lg border border-blue-200 hover:bg-blue-100 transition-colors cursor-pointer"
//                     onClick={() => {
//                       setDateFilter({ startDate: date, endDate: date });
//                       setShowTable(true);
//                     }}
//                   >
//                     <span className="font-medium text-gray-700">
//                       {formatDisplayDate(date)}
//                     </span>
//                     <span className="bg-blue-600 text-white px-2 py-1 rounded-full text-sm font-bold min-w-8 text-center">
//                       {count}
//                     </span>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           )}
//         </div>
//       )}

//       {/* Table */}
//       {showTable && filteredLeads.length > 0 && (
//         <div className="overflow-x-auto bg-white shadow-lg rounded-lg border border-gray-200">
//           <div className="p-4 bg-blue-50 border-b flex justify-between items-center">
//             <div>
//               <strong>Timezone:</strong> {timezone}
//               {dateFilter.startDate && dateFilter.endDate && (
//                 <span className="ml-4 text-sm">
//                   Showing: {dateFilter.startDate} to {dateFilter.endDate}
//                 </span>
//               )}
//             </div>
//             <div className="text-sm text-gray-600">
//               Current time: {getCurrentTimeInTimezone()}
//             </div>
//           </div>
//           <table className="min-w-full text-sm text-left text-gray-700">
//             <thead className="sticky top-0 bg-blue-100 text-gray-800 uppercase text-xs">
//               <tr>
//                 <th className="px-4 py-3">#</th>
//                 <th className="px-4 py-3">First Name</th>
//                 <th className="px-4 py-3">Last Name</th>
//                 <th className="px-4 py-3">Email</th>
//                 <th className="px-4 py-3">Caller ID</th>
//                 <th className="px-4 py-3">Date ({timezone})</th>
//                 <th className="px-4 py-3">Time ({timezone})</th>
//                 <th className="px-4 py-3">UTC Time</th>
//               </tr>
//             </thead>

//             <tbody>
//               {filteredLeads.map((lead, index) => (
//                 <tr
//                   key={lead.id || index}
//                   className={`border-b border-gray-200 ${
//                     index % 2 === 0 ? "bg-gray-50" : "bg-white"
//                   } hover:bg-blue-50 transition`}
//                 >
//                   <td className="px-4 py-2">{index + 1}</td>
//                   <td className="px-4 py-2">{lead.first_name}</td>
//                   <td className="px-4 py-2">{lead.last_name}</td>
//                   <td className="px-4 py-2 truncate max-w-[200px]" title={lead.email}>
//                     {lead.email}
//                   </td>
//                   <td className="px-4 py-2">{lead.caller_id}</td>
//                   <td className="px-4 py-2 font-medium">
//                     {getLocalDate(lead.created_at)}
//                   </td>
//                   <td className="px-4 py-2 text-gray-600 text-xs">
//                     {convertToLocalTime(lead.created_at).split(', ')[1]}
//                   </td>
//                   <td className="px-4 py-2 text-gray-500 text-xs">
//                     {lead.created_at ? new Date(lead.created_at).toISOString().replace('T', ' ').substring(0, 19) + ' UTC' : 'N/A'}
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}

//       {/* No leads case */}
//       {selectedAffiliateId && filteredLeads.length === 0 && (
//         <div className="mt-6 text-gray-600">
//           No leads found for this affiliate.
//         </div>
//       )}
//     </div>
//   );
// }

// import React, { useState, useEffect, useMemo } from "react";
// import { 
//   Search, Filter, Calendar, Download, Eye, ChevronDown, ChevronUp, 
//   Users, Clock, BarChart3, PieChart, RefreshCw, X, Zap,
//   Mail, Phone, User, MapPin, ExternalLink, TrendingUp
// } from "lucide-react";
// import dataJson from "../../public/data.json";

// export default function HealthliftLeads() {
//   const [affiliates, setAffiliates] = useState([]);
//   const [selectedAffiliateId, setSelectedAffiliateId] = useState("");
//   const [selectedAffiliateName, setSelectedAffiliateName] = useState("");
//   const [leads, setLeads] = useState([]);
//   const [filteredLeads, setFilteredLeads] = useState([]);
//   const [showTable, setShowTable] = useState(false);
//   const [timezone, setTimezone] = useState("UTC");
//   const [dateFilter, setDateFilter] = useState({
//     startDate: "",
//     endDate: ""
//   });
//   const [dateCounts, setDateCounts] = useState([]);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [selectedLead, setSelectedLead] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [viewMode, setViewMode] = useState("table"); // table, grid, chart
//   const [sortConfig, setSortConfig] = useState({ key: 'created_at', direction: 'desc' });
//   const [expandedDate, setExpandedDate] = useState(null);
//   const [autoRefresh, setAutoRefresh] = useState(false);
//   const [stats, setStats] = useState({
//     total: 0,
//     today: 0,
//     yesterday: 0,
//     trend: 0
//   });

//   // Initialize
//   useEffect(() => {
//     setAffiliates(dataJson);
//     const userTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
//     setTimezone(userTimezone);
//   }, []);

//   // Fetch leads with enhanced error handling
//   useEffect(() => {
//     const fetchLeads = async () => {
//       try {
//         setLoading(true);
//         setError(null);
//         const response = await fetch("http://localhost:3001/healthlift-leads");
        
//         if (!response.ok) throw new Error(`HTTP ${response.status}`);
        
//         const data = await response.json();
//         setLeads(data?.data || []);
//       } catch (err) {
//         console.error("Error fetching leads:", err);
//         setError("Failed to load leads. Please try again.");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchLeads();
//   }, []);

//   // Auto-refresh functionality
//   useEffect(() => {
//     if (!autoRefresh) return;

//     const interval = setInterval(() => {
//       fetch("http://localhost:3001/healthlift-leads")
//         .then(res => res.json())
//         .then(data => {
//           if (data?.data) setLeads(data.data);
//         })
//         .catch(console.error);
//     }, 30000); // Refresh every 30 seconds

//     return () => clearInterval(interval);
//   }, [autoRefresh]);

//   // Enhanced timezone conversion
//   const convertToLocalTime = (utcDateString, targetTimezone = timezone) => {
//     if (!utcDateString) return "N/A";
    
//     try {
//       const date = new Date(utcDateString);
//       if (isNaN(date.getTime())) return utcDateString;
      
//       return date.toLocaleString('en-US', {
//         timeZone: targetTimezone,
//         year: 'numeric',
//         month: '2-digit',
//         day: '2-digit',
//         hour: '2-digit',
//         minute: '2-digit',
//         second: '2-digit',
//         hour12: false
//       });
//     } catch (error) {
//       return utcDateString;
//     }
//   };

//   const getLocalDate = (utcDateString, targetTimezone = timezone) => {
//     if (!utcDateString) return "N/A";
    
//     try {
//       const date = new Date(utcDateString);
//       if (isNaN(date.getTime())) return utcDateString;
      
//       return date.toLocaleDateString('en-CA', {
//         timeZone: targetTimezone,
//         year: 'numeric',
//         month: '2-digit',
//         day: '2-digit'
//       });
//     } catch (error) {
//       return utcDateString;
//     }
//   };

//   // Enhanced date counts with analytics
//   const calculateDateCounts = (leads) => {
//     const counts = {};
//     const today = new Date().toLocaleDateString('en-CA', { timeZone: timezone });
    
//     leads.forEach(lead => {
//       const localDate = getLocalDate(lead.created_at);
//       counts[localDate] = (counts[localDate] || 0) + 1;
//     });
    
//     return Object.entries(counts)
//       .map(([date, count]) => ({ 
//         date, 
//         count,
//         isToday: date === today,
//         isYesterday: date === getLocalDate(new Date(Date.now() - 86400000).toISOString())
//       }))
//       .sort((a, b) => new Date(b.date) - new Date(a.date));
//   };

//   // Enhanced filtering with search
//   const filterLeadsByDate = (leads, startDate, endDate) => {
//     if (!startDate && !endDate) return leads;
    
//     return leads.filter(lead => {
//       const leadDate = getLocalDate(lead.created_at);
//       const leadDateTime = new Date(leadDate + 'T00:00:00');
      
//       if (startDate && endDate) {
//         const startDateTime = new Date(startDate + 'T00:00:00');
//         const endDateTime = new Date(endDate + 'T23:59:59');
//         return leadDateTime >= startDateTime && leadDateTime <= endDateTime;
//       } else if (startDate) {
//         const startDateTime = new Date(startDate + 'T00:00:00');
//         return leadDateTime >= startDateTime;
//       } else if (endDate) {
//         const endDateTime = new Date(endDate + 'T23:59:59');
//         return leadDateTime <= endDateTime;
//       }
      
//       return true;
//     });
//   };

//   // Timezone options with better grouping
//   const getGroupedTimezoneOptions = () => {
//     const timezones = [
//       { value: 'UTC', label: 'UTC', group: 'Universal', offset: 0 },
      
//       // United States
//       { value: 'America/New_York', label: 'Eastern Time', group: 'United States', offset: -5 },
//       { value: 'America/Chicago', label: 'Central Time', group: 'United States', offset: -6 },
//       { value: 'America/Denver', label: 'Mountain Time', group: 'United States', offset: -7 },
//       { value: 'America/Los_Angeles', label: 'Pacific Time', group: 'United States', offset: -8 },
      
//       // India
//       { value: 'Asia/Kolkata', label: 'India Standard Time', group: 'India', offset: 5.5 },
      
//       // Europe
//       { value: 'Europe/London', label: 'London', group: 'Europe', offset: 0 },
//       { value: 'Europe/Paris', label: 'Paris', group: 'Europe', offset: 1 },
      
//       // Asia
//       { value: 'Asia/Tokyo', label: 'Tokyo', group: 'Asia', offset: 9 },
//       { value: 'Asia/Singapore', label: 'Singapore', group: 'Asia', offset: 8 },
      
//       // Australia
//       { value: 'Australia/Sydney', label: 'Sydney', group: 'Australia', offset: 10 },
//     ];
    
//     const grouped = {};
//     timezones.forEach(tz => {
//       if (!grouped[tz.group]) grouped[tz.group] = [];
//       grouped[tz.group].push(tz);
//     });
    
//     return grouped;
//   };

//   // Handle affiliate selection
//   const handleSelect = (e) => {
//     const id = e.target.value;
//     setSelectedAffiliateId(id);
//     const selected = affiliates.find((a) => String(a.AffiliateID) === id);
//     setSelectedAffiliateName(selected ? selected.Name : "");
//     setShowTable(false);
//     setDateFilter({ startDate: "", endDate: "" });
//     setSearchTerm("");
//   };

//   // Enhanced filtering with search
//   useEffect(() => {
//     if (selectedAffiliateId && leads.length > 0) {
//       let matched = leads.filter(
//         (lead) => String(lead.s2)?.trim() === String(selectedAffiliateId)?.trim()
//       );
      
//       // Apply date filtering
//       matched = filterLeadsByDate(matched, dateFilter.startDate, dateFilter.endDate);
      
//       // Apply search filtering
//       if (searchTerm) {
//         matched = matched.filter(lead => 
//           (lead.first_name?.toLowerCase().includes(searchTerm.toLowerCase())) ||
//           (lead.last_name?.toLowerCase().includes(searchTerm.toLowerCase())) ||
//           (lead.email?.toLowerCase().includes(searchTerm.toLowerCase())) ||
//           (lead.caller_id?.includes(searchTerm))
//         );
//       }
      
//       // Apply sorting
//       matched.sort((a, b) => {
//         const aVal = a[sortConfig.key];
//         const bVal = b[sortConfig.key];
        
//         if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
//         if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
//         return 0;
//       });
      
//       setFilteredLeads(matched);
//       setDateCounts(calculateDateCounts(matched));
      
//       // Calculate stats
//       const today = new Date().toLocaleDateString('en-CA', { timeZone: timezone });
//       const yesterday = getLocalDate(new Date(Date.now() - 86400000).toISOString());
      
//       const todayCount = matched.filter(lead => getLocalDate(lead.created_at) === today).length;
//       const yesterdayCount = matched.filter(lead => getLocalDate(lead.created_at) === yesterday).length;
      
//       setStats({
//         total: matched.length,
//         today: todayCount,
//         yesterday: yesterdayCount,
//         trend: yesterdayCount > 0 ? ((todayCount - yesterdayCount) / yesterdayCount * 100) : 0
//       });
//     } else {
//       setFilteredLeads([]);
//       setDateCounts([]);
//       setStats({ total: 0, today: 0, yesterday: 0, trend: 0 });
//     }
//   }, [selectedAffiliateId, leads, dateFilter, timezone, searchTerm, sortConfig]);

//   // Sorting handler
//   const handleSort = (key) => {
//     setSortConfig(prev => ({
//       key,
//       direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc'
//     }));
//   };

//   // Export functionality
//   const exportToCSV = () => {
//     const headers = ['First Name', 'Last Name', 'Email', 'Caller ID', 'Date', 'Time', 'UTC Time'];
//     const csvData = filteredLeads.map(lead => [
//       lead.first_name,
//       lead.last_name,
//       lead.email,
//       lead.caller_id,
//       getLocalDate(lead.created_at),
//       convertToLocalTime(lead.created_at).split(', ')[1],
//       lead.created_at ? new Date(lead.created_at).toISOString() : 'N/A'
//     ]);

//     const csvContent = [
//       headers.join(','),
//       ...csvData.map(row => row.join(','))
//     ].join('\n');

//     const blob = new Blob([csvContent], { type: 'text/csv' });
//     const url = window.URL.createObjectURL(blob);
//     const a = document.createElement('a');
//     a.href = url;
//     a.download = `healthlift-leads-${selectedAffiliateName}-${new Date().toISOString().split('T')[0]}.csv`;
//     a.click();
//     window.URL.revokeObjectURL(url);
//   };

//   // Quick date filters
//   const quickDateFilters = [
//     { label: 'Today', days: 0 },
//     { label: 'Yesterday', days: 1 },
//     { label: 'Last 7 Days', days: 7 },
//     { label: 'Last 30 Days', days: 30 }
//   ];

//   const applyQuickFilter = (days) => {
//     const end = new Date();
//     const start = new Date();
//     start.setDate(start.getDate() - days);
    
//     setDateFilter({
//       startDate: days > 0 ? start.toLocaleDateString('en-CA') : '',
//       endDate: end.toLocaleDateString('en-CA')
//     });
//   };

//   // Loading component
//   const LoadingSpinner = () => (
//     <div className="flex justify-center items-center py-12">
//       <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
//     </div>
//   );

//   // Error component
//   const ErrorMessage = () => (
//     <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-center">
//       <div className="text-red-600 text-lg font-semibold mb-2">Error Loading Data</div>
//       <div className="text-red-500 mb-4">{error}</div>
//       <button
//         onClick={() => window.location.reload()}
//         className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
//       >
//         Retry
//       </button>
//     </div>
//   );

//   // Lead Detail Modal
//   const LeadDetailModal = () => {
//     if (!selectedLead) return null;

//     return (
//       <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
//         <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
//           <div className="px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white flex justify-between items-center">
//             <h3 className="text-xl font-bold">Lead Details</h3>
//             <button
//               onClick={() => setSelectedLead(null)}
//               className="text-white hover:text-gray-200 text-2xl"
//             >
//               ×
//             </button>
//           </div>
          
//           <div className="p-6">
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               <div className="space-y-4">
//                 <div className="flex items-center space-x-3">
//                   <User className="w-5 h-5 text-blue-600" />
//                   <div>
//                     <div className="font-semibold text-gray-800">
//                       {selectedLead.first_name} {selectedLead.last_name}
//                     </div>
//                     <div className="text-sm text-gray-600">Contact</div>
//                   </div>
//                 </div>
                
//                 <div className="flex items-center space-x-3">
//                   <Mail className="w-5 h-5 text-green-600" />
//                   <div>
//                     <div className="font-medium text-gray-800">{selectedLead.email}</div>
//                     <div className="text-sm text-gray-600">Email</div>
//                   </div>
//                 </div>
                
//                 <div className="flex items-center space-x-3">
//                   <Phone className="w-5 h-5 text-purple-600" />
//                   <div>
//                     <div className="font-medium text-gray-800">{selectedLead.caller_id || 'N/A'}</div>
//                     <div className="text-sm text-gray-600">Caller ID</div>
//                   </div>
//                 </div>
//               </div>
              
//               <div className="space-y-4">
//                 <div className="bg-blue-50 rounded-lg p-4">
//                   <div className="text-sm text-blue-600 font-semibold">Submission Time</div>
//                   <div className="text-lg font-bold text-gray-800">
//                     {convertToLocalTime(selectedLead.created_at)}
//                   </div>
//                   <div className="text-xs text-gray-500 mt-1">{timezone}</div>
//                 </div>
                
//                 <div className="bg-gray-50 rounded-lg p-4">
//                   <div className="text-sm text-gray-600 font-semibold">UTC Time</div>
//                   <div className="text-sm font-mono text-gray-800">
//                     {selectedLead.created_at ? new Date(selectedLead.created_at).toISOString() : 'N/A'}
//                   </div>
//                 </div>
//               </div>
//             </div>
            
//             <div className="mt-6 flex justify-end space-x-3">
//               <button
//                 onClick={() => setSelectedLead(null)}
//                 className="px-4 py-2 text-gray-600 hover:text-gray-800 font-medium"
//               >
//                 Close
//               </button>
//               {selectedLead.email && (
//                 <button 
//                   onClick={() => window.open(`mailto:${selectedLead.email}`, '_blank')}
//                   className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium flex items-center space-x-2"
//                 >
//                   <Mail className="w-4 h-4" />
//                   <span>Email Lead</span>
//                 </button>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   };

//   // Stats Cards Component
//   const StatsCards = () => (
//     <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
//       <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200 hover:shadow-xl transition-all duration-300">
//         <div className="flex items-center justify-between">
//           <div>
//             <div className="text-2xl font-bold text-gray-800">{stats.total}</div>
//             <div className="text-sm text-gray-600">Total Leads</div>
//           </div>
//           <Users className="w-8 h-8 text-blue-600" />
//         </div>
//       </div>
      
//       <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200 hover:shadow-xl transition-all duration-300">
//         <div className="flex items-center justify-between">
//           <div>
//             <div className="text-2xl font-bold text-gray-800">{stats.today}</div>
//             <div className="text-sm text-gray-600">Today</div>
//           </div>
//           <Zap className="w-8 h-8 text-green-600" />
//         </div>
//         {stats.trend !== 0 && (
//           <div className={`text-xs mt-2 ${stats.trend > 0 ? 'text-green-600' : 'text-red-600'}`}>
//             {stats.trend > 0 ? '↑' : '↓'} {Math.abs(stats.trend).toFixed(1)}% from yesterday
//           </div>
//         )}
//       </div>
      
//       <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200 hover:shadow-xl transition-all duration-300">
//         <div className="flex items-center justify-between">
//           <div>
//             <div className="text-2xl font-bold text-gray-800">{dateCounts.length}</div>
//             <div className="text-sm text-gray-600">Active Days</div>
//           </div>
//           <Calendar className="w-8 h-8 text-purple-600" />
//         </div>
//       </div>
      
//       <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200 hover:shadow-xl transition-all duration-300">
//         <div className="flex items-center justify-between">
//           <div>
//             <div className="text-2xl font-bold text-gray-800">
//               {dateCounts[0]?.count || 0}
//             </div>
//             <div className="text-sm text-gray-600">Latest Day</div>
//           </div>
//           <TrendingUp className="w-8 h-8 text-orange-600" />
//         </div>
//       </div>
//     </div>
//   );

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-6">
//       <div className="max-w-7xl mx-auto">
//         {/* Header */}
//         <div className="text-center mb-8">
//           <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
//             Healthlift Leads Analytics
//           </h1>
//           <p className="text-gray-600 text-lg">
//             Real-time lead tracking and performance insights
//           </p>
//         </div>

//         {error && <ErrorMessage />}

//         {/* Controls Section */}
//         <div className="bg-white rounded-2xl shadow-xl p-6 mb-8 border border-gray-200">
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//             {/* Timezone & Affiliate Selection */}
//             <div className="space-y-4">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Display Timezone
//                 </label>
//                 <select
//                   value={timezone}
//                   onChange={(e) => setTimezone(e.target.value)}
//                   className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                 >
//                   {Object.entries(getGroupedTimezoneOptions()).map(([group, timezones]) => (
//                     <optgroup key={group} label={group}>
//                       {timezones.map(option => (
//                         <option key={option.value} value={option.value}>
//                           {option.label} (UTC{option.offset >= 0 ? '+' : ''}{option.offset})
//                         </option>
//                       ))}
//                     </optgroup>
//                   ))}
//                 </select>
//                 <div className="mt-2 text-sm text-gray-600 flex items-center space-x-2">
//                   <Clock className="w-4 h-4" />
//                   <span>Current time: {new Date().toLocaleString('en-US', { timeZone: timezone, hour12: false })}</span>
//                 </div>
//               </div>

//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Select Affiliate
//                 </label>
//                 <select
//                   value={selectedAffiliateId}
//                   onChange={handleSelect}
//                   className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                 >
//                   <option value="">Choose an affiliate...</option>
//                   {affiliates.map((a) => (
//                     <option key={a.AffiliateID} value={a.AffiliateID}>
//                       {a.Name} ({a.AffiliateID})
//                     </option>
//                   ))}
//                 </select>
//               </div>
//             </div>

//             {/* Quick Actions & Search */}
//             <div className="space-y-4">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Search Leads
//                 </label>
//                 <div className="relative">
//                   <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
//                   <input
//                     type="text"
//                     placeholder="Search by name, email, or caller ID..."
//                     value={searchTerm}
//                     onChange={(e) => setSearchTerm(e.target.value)}
//                     className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                   />
//                 </div>
//               </div>

//               <div className="flex space-x-3">
//                 <button
//                   onClick={exportToCSV}
//                   disabled={!filteredLeads.length}
//                   className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
//                 >
//                   <Download className="w-4 h-4" />
//                   <span>Export CSV</span>
//                 </button>
                
//                 <button
//                   onClick={() => setAutoRefresh(!autoRefresh)}
//                   className={`px-4 py-2 rounded-lg transition-colors ${
//                     autoRefresh 
//                       ? 'bg-blue-600 text-white' 
//                       : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
//                   }`}
//                 >
//                   <RefreshCw className={`w-4 h-4 ${autoRefresh ? 'animate-spin' : ''}`} />
//                 </button>
//               </div>
//             </div>
//           </div>

//           {/* Quick Date Filters */}
//           {selectedAffiliateId && (
//             <div className="mt-6 pt-6 border-t border-gray-200">
//               <label className="block text-sm font-medium text-gray-700 mb-3">
//                 Quick Date Filters
//               </label>
//               <div className="flex flex-wrap gap-2">
//                 {quickDateFilters.map((filter) => (
//                   <button
//                     key={filter.label}
//                     onClick={() => applyQuickFilter(filter.days)}
//                     className="px-3 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors text-sm font-medium"
//                   >
//                     {filter.label}
//                   </button>
//                 ))}
//                 {(dateFilter.startDate || dateFilter.endDate) && (
//                   <button
//                     onClick={() => setDateFilter({ startDate: "", endDate: "" })}
//                     className="px-3 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors text-sm font-medium flex items-center space-x-1"
//                   >
//                     <X className="w-4 h-4" />
//                     <span>Clear Filters</span>
//                   </button>
//                 )}
//               </div>
//             </div>
//           )}
//         </div>

//         {/* Main Content */}
//         {selectedAffiliateId && (
//           <>
//             {/* Stats Cards */}
//             <StatsCards />

//             {/* Date-wise Counts with Enhanced UI */}
//             {dateCounts.length > 0 && (
//               <div className="bg-white rounded-2xl shadow-xl p-6 mb-8 border border-gray-200">
//                 <div className="flex items-center justify-between mb-6">
//                   <h3 className="text-xl font-bold text-gray-800 flex items-center space-x-2">
//                     <BarChart3 className="w-6 h-6 text-blue-600" />
//                     <span>Leads by Date ({timezone})</span>
//                   </h3>
//                   <div className="text-sm text-gray-600">
//                     {filteredLeads.length} total leads
//                   </div>
//                 </div>
                
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
//                   {dateCounts.map(({ date, count, isToday, isYesterday }) => (
//                     <div
//                       key={date}
//                       className={`p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 hover:scale-105 ${
//                         isToday 
//                           ? 'bg-green-50 border-green-200 hover:bg-green-100' 
//                           : isYesterday
//                           ? 'bg-blue-50 border-blue-200 hover:bg-blue-100'
//                           : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
//                       }`}
//                       onClick={() => {
//                         setDateFilter({ startDate: date, endDate: date });
//                         setShowTable(true);
//                       }}
//                     >
//                       <div className="flex justify-between items-center mb-2">
//                         <span className={`font-semibold ${
//                           isToday ? 'text-green-800' : 
//                           isYesterday ? 'text-blue-800' : 'text-gray-700'
//                         }`}>
//                           {new Date(date + 'T00:00:00').toLocaleDateString('en-US', {
//                             weekday: 'short',
//                             month: 'short',
//                             day: 'numeric'
//                           })}
//                         </span>
//                         {isToday && (
//                           <span className="bg-green-600 text-white px-2 py-1 rounded-full text-xs font-bold">
//                             Today
//                           </span>
//                         )}
//                         {isYesterday && (
//                           <span className="bg-blue-600 text-white px-2 py-1 rounded-full text-xs font-bold">
//                             Yesterday
//                           </span>
//                         )}
//                       </div>
//                       <div className="flex justify-between items-center">
//                         <span className="text-sm text-gray-600">
//                           {date}
//                         </span>
//                         <span className="text-2xl font-bold text-gray-800">
//                           {count}
//                         </span>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             )}

//             {/* View Mode Toggle */}
//             <div className="flex justify-between items-center mb-4">
//               <div className="flex items-center space-x-4">
//                 <button
//                   onClick={() => setShowTable(!showTable)}
//                   className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
//                 >
//                   {showTable ? 'Hide Table' : 'Show Table'} ({filteredLeads.length})
//                 </button>
                
//                 {showTable && (
//                   <div className="flex space-x-2">
//                     <button
//                       onClick={() => setViewMode('table')}
//                       className={`px-3 py-2 rounded-lg transition-colors ${
//                         viewMode === 'table' 
//                           ? 'bg-blue-600 text-white' 
//                           : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
//                       }`}
//                     >
//                       Table
//                     </button>
//                     <button
//                       onClick={() => setViewMode('grid')}
//                       className={`px-3 py-2 rounded-lg transition-colors ${
//                         viewMode === 'grid' 
//                           ? 'bg-blue-600 text-white' 
//                           : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
//                       }`}
//                     >
//                       Grid
//                     </button>
//                   </div>
//                 )}
//               </div>
              
//               {showTable && filteredLeads.length > 0 && (
//                 <div className="text-sm text-gray-600">
//                   Sorted by: {sortConfig.key} ({sortConfig.direction})
//                 </div>
//               )}
//             </div>

//             {/* Table View */}
//             {showTable && viewMode === 'table' && filteredLeads.length > 0 && (
//               <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200">
//                 <div className="p-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white flex justify-between items-center">
//                   <div className="flex items-center space-x-4">
//                     <div>
//                       <strong>{selectedAffiliateName}</strong> • {filteredLeads.length} leads
//                     </div>
//                     {dateFilter.startDate && dateFilter.endDate && (
//                       <div className="text-sm bg-white bg-opacity-20 px-3 py-1 rounded-full">
//                         {dateFilter.startDate} to {dateFilter.endDate}
//                       </div>
//                     )}
//                   </div>
//                   <div className="text-sm opacity-90">
//                     Timezone: {timezone}
//                   </div>
//                 </div>
                
//                 <div className="overflow-x-auto">
//                   <table className="w-full text-sm">
//                     <thead className="bg-gray-50 border-b border-gray-200">
//                       <tr>
//                         {[
//                           { key: 'first_name', label: 'First Name' },
//                           { key: 'last_name', label: 'Last Name' },
//                           { key: 'email', label: 'Email' },
//                           { key: 'caller_id', label: 'Caller ID' },
//                           { key: 'created_at', label: 'Date & Time' }
//                         ].map(({ key, label }) => (
//                           <th 
//                             key={key}
//                             className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase cursor-pointer hover:bg-gray-100 transition-colors"
//                             onClick={() => handleSort(key)}
//                           >
//                             <div className="flex items-center space-x-1">
//                               <span>{label}</span>
//                               {sortConfig.key === key && (
//                                 <ChevronDown className={`w-4 h-4 transition-transform ${
//                                   sortConfig.direction === 'asc' ? 'rotate-180' : ''
//                                 }`} />
//                               )}
//                             </div>
//                           </th>
//                         ))}
//                         <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
//                           Actions
//                         </th>
//                       </tr>
//                     </thead>
//                     <tbody className="divide-y divide-gray-200">
//                       {filteredLeads.map((lead, index) => (
//                         <tr
//                           key={lead.id || index}
//                           className="hover:bg-blue-50 transition-colors duration-150 cursor-pointer"
//                           onClick={() => setSelectedLead(lead)}
//                         >
//                           <td className="px-4 py-3 font-medium text-gray-900">
//                             {lead.first_name}
//                           </td>
//                           <td className="px-4 py-3 text-gray-700">
//                             {lead.last_name}
//                           </td>
//                           <td className="px-4 py-3">
//                             <div className="flex items-center space-x-2">
//                               <span className="text-gray-700 truncate max-w-[200px]">
//                                 {lead.email}
//                               </span>
//                               {lead.email && (
//                                 <Mail className="w-4 h-4 text-gray-400 hover:text-blue-600" />
//                               )}
//                             </div>
//                           </td>
//                           <td className="px-4 py-3 font-mono text-sm text-gray-600">
//                             {lead.caller_id || 'N/A'}
//                           </td>
//                           <td className="px-4 py-3">
//                             <div className="text-gray-700">
//                               {getLocalDate(lead.created_at)}
//                             </div>
//                             <div className="text-xs text-gray-500">
//                               {convertToLocalTime(lead.created_at).split(', ')[1]}
//                             </div>
//                           </td>
//                           <td className="px-4 py-3">
//                             <button
//                               onClick={(e) => {
//                                 e.stopPropagation();
//                                 setSelectedLead(lead);
//                               }}
//                               className="flex items-center space-x-1 text-blue-600 hover:text-blue-800 font-medium"
//                             >
//                               <Eye className="w-4 h-4" />
//                               <span>View</span>
//                             </button>
//                           </td>
//                         </tr>
//                       ))}
//                     </tbody>
//                   </table>
//                 </div>
//               </div>
//             )}

//             {/* Grid View */}
//             {showTable && viewMode === 'grid' && filteredLeads.length > 0 && (
//               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                 {filteredLeads.map((lead, index) => (
//                   <div
//                     key={lead.id || index}
//                     className="bg-white rounded-xl shadow-lg border border-gray-200 p-6 hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer"
//                     onClick={() => setSelectedLead(lead)}
//                   >
//                     <div className="flex items-center space-x-3 mb-4">
//                       <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
//                         {lead.first_name?.[0]}{lead.last_name?.[0]}
//                       </div>
//                       <div>
//                         <div className="font-bold text-gray-800">
//                           {lead.first_name} {lead.last_name}
//                         </div>
//                         <div className="text-sm text-gray-600">
//                           {lead.caller_id || 'No Caller ID'}
//                         </div>
//                       </div>
//                     </div>
                    
//                     <div className="space-y-2 mb-4">
//                       <div className="flex items-center space-x-2 text-sm">
//                         <Mail className="w-4 h-4 text-gray-400" />
//                         <span className="text-gray-700 truncate">{lead.email}</span>
//                       </div>
//                       <div className="flex items-center space-x-2 text-sm">
//                         <Clock className="w-4 h-4 text-gray-400" />
//                         <span className="text-gray-700">
//                           {getLocalDate(lead.created_at)}
//                         </span>
//                       </div>
//                     </div>
                    
//                     <div className="flex justify-between items-center">
//                       <span className="text-xs text-gray-500">
//                         {convertToLocalTime(lead.created_at).split(', ')[1]}
//                       </span>
//                       <button
//                         onClick={(e) => {
//                           e.stopPropagation();
//                           setSelectedLead(lead);
//                         }}
//                         className="text-blue-600 hover:text-blue-800 font-medium text-sm flex items-center space-x-1"
//                       >
//                         <Eye className="w-4 h-4" />
//                         <span>Details</span>
//                       </button>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             )}

//             {/* Empty State */}
//             {selectedAffiliateId && filteredLeads.length === 0 && !loading && (
//               <div className="text-center py-12 bg-white rounded-2xl shadow-xl border border-gray-200">
//                 <div className="text-gray-400 text-6xl mb-4">📊</div>
//                 <div className="text-xl font-medium text-gray-600 mb-2">No leads found</div>
//                 <div className="text-gray-500">
//                   {searchTerm || dateFilter.startDate || dateFilter.endDate 
//                     ? "Try adjusting your search or filters"
//                     : "No leads available for the selected affiliate"
//                   }
//                 </div>
//               </div>
//             )}
//           </>
//         )}

//         {/* Initial State */}
//         {!selectedAffiliateId && !loading && (
//           <div className="text-center py-12 bg-white rounded-2xl shadow-xl border border-gray-200">
//             <div className="text-gray-400 text-6xl mb-4">👥</div>
//             <div className="text-xl font-medium text-gray-600 mb-2">Select an Affiliate</div>
//             <div className="text-gray-500">
//               Choose an affiliate from the dropdown to view lead analytics
//             </div>
//           </div>
//         )}

//         {loading && <LoadingSpinner />}
//         <LeadDetailModal />
//       </div>
//     </div>
//   );
// }

import React, { useState, useEffect, useMemo } from "react";
import { 
  Search, Filter, Calendar, Download, Eye, ChevronDown, ChevronUp, 
  Users, Clock, BarChart3, PieChart, RefreshCw, X, Zap,
  Mail, Phone, User, MapPin, ExternalLink, TrendingUp,
  LineChart, BarChart
} from "lucide-react";
import dataJson from "../../public/data.json";

import { Bar, Line, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export default function HealthliftLeads() {
  const [affiliates, setAffiliates] = useState([]);
  const [selectedAffiliateId, setSelectedAffiliateId] = useState("");
  const [selectedAffiliateName, setSelectedAffiliateName] = useState("");
  const [leads, setLeads] = useState([]);
  const [filteredLeads, setFilteredLeads] = useState([]);
  const [showTable, setShowTable] = useState(false);
  const [timezone, setTimezone] = useState("UTC");
  const [dateFilter, setDateFilter] = useState({
    startDate: "",
    endDate: ""
  });
  const [dateCounts, setDateCounts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedLead, setSelectedLead] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [viewMode, setViewMode] = useState("table");
  const [sortConfig, setSortConfig] = useState({ key: 'created_at', direction: 'desc' });
  const [expandedDate, setExpandedDate] = useState(null);
  const [autoRefresh, setAutoRefresh] = useState(false);
  const [stats, setStats] = useState({
    total: 0,
    today: 0,
    yesterday: 0,
    trend: 0
  });
  const [timeFrame, setTimeFrame] = useState("daily"); // daily, weekly, monthly
  const [affiliateChartData, setAffiliateChartData] = useState(null);
  const API_BASE = "https://v13606bqil.execute-api.us-west-2.amazonaws.com/dev"

  // Initialize
  useEffect(() => {
    setAffiliates(dataJson);
    const userTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    setTimezone(userTimezone);
  }, []);

  // Fetch leads
  useEffect(() => {
    const fetchLeads = async () => {
      try {
        setLoading(true);
        setError(null);
        // const response = await fetch("http://localhost:3001/healthlift-leads");
        const response = await fetch(`${API_BASE}/healthlift-leads`);
        
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        
        const data = await response.json();
        setLeads(data?.data || []);
      } catch (err) {
        console.error("Error fetching leads:", err);
        setError("Failed to load leads. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchLeads();
  }, []);

  // Auto-refresh functionality
  useEffect(() => {
    if (!autoRefresh) return;

    const interval = setInterval(() => {
      fetch(`${API_BASE}/healthlift-leads`)
        .then(res => res.json())
        .then(data => {
          if (data?.data) setLeads(data.data);
        })
        .catch(console.error);
    }, 30000);

    return () => clearInterval(interval);
  }, [autoRefresh]);

  // Enhanced timezone conversion
  const convertToLocalTime = (utcDateString, targetTimezone = timezone) => {
    if (!utcDateString) return "N/A";
    
    try {
      const date = new Date(utcDateString);
      if (isNaN(date.getTime())) return utcDateString;
      
      return date.toLocaleString('en-US', {
        timeZone: targetTimezone,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      });
    } catch (error) {
      return utcDateString;
    }
  };

  const getLocalDate = (utcDateString, targetTimezone = timezone) => {
    if (!utcDateString) return "N/A";
    
    try {
      const date = new Date(utcDateString);
      if (isNaN(date.getTime())) return utcDateString;
      
      return date.toLocaleDateString('en-CA', {
        timeZone: targetTimezone,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
      });
    } catch (error) {
      return utcDateString;
    }
  };

  // Enhanced date counts with analytics
  const calculateDateCounts = (leads) => {
    const counts = {};
    const today = new Date().toLocaleDateString('en-CA', { timeZone: timezone });
    
    leads.forEach(lead => {
      const localDate = getLocalDate(lead.created_at);
      counts[localDate] = (counts[localDate] || 0) + 1;
    });
    
    return Object.entries(counts)
      .map(([date, count]) => ({ 
        date, 
        count,
        isToday: date === today,
        isYesterday: date === getLocalDate(new Date(Date.now() - 86400000).toISOString())
      }))
      .sort((a, b) => new Date(b.date) - new Date(a.date));
  };

  // Enhanced filtering with search
  const filterLeadsByDate = (leads, startDate, endDate) => {
    if (!startDate && !endDate) return leads;
    
    return leads.filter(lead => {
      const leadDate = getLocalDate(lead.created_at);
      const leadDateTime = new Date(leadDate + 'T00:00:00');
      
      if (startDate && endDate) {
        const startDateTime = new Date(startDate + 'T00:00:00');
        const endDateTime = new Date(endDate + 'T23:59:59');
        return leadDateTime >= startDateTime && leadDateTime <= endDateTime;
      } else if (startDate) {
        const startDateTime = new Date(startDate + 'T00:00:00');
        return leadDateTime >= startDateTime;
      } else if (endDate) {
        const endDateTime = new Date(endDate + 'T23:59:59');
        return leadDateTime <= endDateTime;
      }
      
      return true;
    });
  };

  // Calculate affiliate performance data for charts
  const calculateAffiliatePerformance = useMemo(() => {
    if (!leads.length || !selectedAffiliateId) return null;

    const affiliateLeads = leads.filter(lead => 
      String(lead.s2)?.trim() === String(selectedAffiliateId)?.trim()
    );

    if (!affiliateLeads.length) return null;

    // Helper function to get ISO week number
    const getISOWeek = (date) => {
      const target = new Date(date.valueOf());
      const dayNumber = (date.getDay() + 6) % 7;
      target.setDate(target.getDate() - dayNumber + 3);
      const firstThursday = target.valueOf();
      target.setMonth(0, 1);
      if (target.getDay() !== 4) {
        target.setMonth(0, 1 + ((4 - target.getDay()) + 7) % 7);
      }
      return 1 + Math.ceil((firstThursday - target) / 604800000);
    };

    const dailyData = {};
    const weeklyData = {};
    const monthlyData = {};

    affiliateLeads.forEach(lead => {
      const date = new Date(lead.created_at);
      const dateString = getLocalDate(lead.created_at);
      
      // Daily counts
      dailyData[dateString] = (dailyData[dateString] || 0) + 1;
      
      // Weekly counts - using ISO week format
      const year = date.getFullYear();
      const weekNumber = getISOWeek(date);
      const weekKey = `${year}-W${String(weekNumber).padStart(2, '0')}`;
      weeklyData[weekKey] = (weeklyData[weekKey] || 0) + 1;
      
      // Monthly counts
      const monthKey = `${year}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      monthlyData[monthKey] = (monthlyData[monthKey] || 0) + 1;
    });

    // Format data for charts
    const formatChartData = (data, type = 'daily') => {
      const sortedEntries = Object.entries(data)
        .sort(([a], [b]) => a.localeCompare(b))
        .slice(-8); // Last 8 entries for better visibility

      return {
        labels: sortedEntries.map(([key]) => {
          if (type === 'daily') {
            return new Date(key + 'T00:00:00').toLocaleDateString('en-US', { 
              month: 'short', 
              day: 'numeric' 
            });
          }
          if (type === 'weekly') {
            const [year, week] = key.split('-W');
            const weekNum = parseInt(week);
            return `W${weekNum} (${year})`;
          }
          if (type === 'monthly') {
            const [year, month] = key.split('-');
            return new Date(year, month - 1).toLocaleDateString('en-US', { 
              month: 'short', 
              year: 'numeric' 
            });
          }
          return key;
        }),
        datasets: [
          {
            label: `${selectedAffiliateName} Leads`,
            data: sortedEntries.map(([, count]) => count),
            backgroundColor: type === 'daily' ? 'rgba(59, 130, 246, 0.8)' : 
                           type === 'weekly' ? 'rgba(16, 185, 129, 0.8)' : 'rgba(139, 92, 246, 0.8)',
            borderColor: type === 'daily' ? 'rgb(59, 130, 246)' : 
                        type === 'weekly' ? 'rgb(16, 185, 129)' : 'rgb(139, 92, 246)',
            borderWidth: 2,
            borderRadius: type === 'daily' ? 0 : 4,
            tension: type === 'daily' ? 0.4 : 0,
            fill: type === 'daily'
          }
        ]
      };
    };

    return {
      daily: formatChartData(dailyData, 'daily'),
      weekly: formatChartData(weeklyData, 'weekly'),
      monthly: formatChartData(monthlyData, 'monthly')
    };
  }, [leads, selectedAffiliateId, selectedAffiliateName, timezone]);

  // Timezone options
  const getGroupedTimezoneOptions = () => {
    const timezones = [
      { value: 'UTC', label: 'UTC', group: 'Universal', offset: 0 },
      { value: 'America/New_York', label: 'Eastern Time', group: 'United States', offset: -5 },
      { value: 'America/Chicago', label: 'Central Time', group: 'United States', offset: -6 },
      { value: 'America/Denver', label: 'Mountain Time', group: 'United States', offset: -7 },
      { value: 'America/Los_Angeles', label: 'Pacific Time', group: 'United States', offset: -8 },
      { value: 'Asia/Kolkata', label: 'India Standard Time', group: 'India', offset: 5.5 },
      { value: 'Europe/London', label: 'London', group: 'Europe', offset: 0 },
      { value: 'Europe/Paris', label: 'Paris', group: 'Europe', offset: 1 },
      { value: 'Asia/Tokyo', label: 'Tokyo', group: 'Asia', offset: 9 },
      { value: 'Asia/Singapore', label: 'Singapore', group: 'Asia', offset: 8 },
      { value: 'Australia/Sydney', label: 'Sydney', group: 'Australia', offset: 10 },
    ];
    
    const grouped = {};
    timezones.forEach(tz => {
      if (!grouped[tz.group]) grouped[tz.group] = [];
      grouped[tz.group].push(tz);
    });
    
    return grouped;
  };

  // Handle affiliate selection
  const handleSelect = (e) => {
    const id = e.target.value;
    setSelectedAffiliateId(id);
    const selected = affiliates.find((a) => String(a.AffiliateID) === id);
    setSelectedAffiliateName(selected ? selected.Name : "");
    setShowTable(false);
    setDateFilter({ startDate: "", endDate: "" });
    setSearchTerm("");
  };

  // Enhanced filtering with search
  useEffect(() => {
    if (selectedAffiliateId && leads.length > 0) {
      let matched = leads.filter(
        (lead) => String(lead.s2)?.trim() === String(selectedAffiliateId)?.trim()
      );
      
      // Apply date filtering
      matched = filterLeadsByDate(matched, dateFilter.startDate, dateFilter.endDate);
      
      // Apply search filtering
      if (searchTerm) {
        matched = matched.filter(lead => 
          (lead.first_name?.toLowerCase().includes(searchTerm.toLowerCase())) ||
          (lead.last_name?.toLowerCase().includes(searchTerm.toLowerCase())) ||
          (lead.email?.toLowerCase().includes(searchTerm.toLowerCase())) ||
          (lead.caller_id?.includes(searchTerm))
        );
      }
      
      // Apply sorting
      matched.sort((a, b) => {
        const aVal = a[sortConfig.key];
        const bVal = b[sortConfig.key];
        
        if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
        if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
      
      setFilteredLeads(matched);
      setDateCounts(calculateDateCounts(matched));
      
      // Calculate stats
      const today = new Date().toLocaleDateString('en-CA', { timeZone: timezone });
      const yesterday = getLocalDate(new Date(Date.now() - 86400000).toISOString());
      
      const todayCount = matched.filter(lead => getLocalDate(lead.created_at) === today).length;
      const yesterdayCount = matched.filter(lead => getLocalDate(lead.created_at) === yesterday).length;
      
      setStats({
        total: matched.length,
        today: todayCount,
        yesterday: yesterdayCount,
        trend: yesterdayCount > 0 ? ((todayCount - yesterdayCount) / yesterdayCount * 100) : 0
      });
    } else {
      setFilteredLeads([]);
      setDateCounts([]);
      setStats({ total: 0, today: 0, yesterday: 0, trend: 0 });
    }
  }, [selectedAffiliateId, leads, dateFilter, timezone, searchTerm, sortConfig]);

  // Sorting handler
  const handleSort = (key) => {
    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  // Export functionality
  const exportToCSV = () => {
    const headers = ['First Name', 'Last Name', 'Email', 'Caller ID', 'Date', 'Time', 'UTC Time'];
    const csvData = filteredLeads.map(lead => [
      lead.first_name,
      lead.last_name,
      lead.email,
      lead.caller_id,
      getLocalDate(lead.created_at),
      convertToLocalTime(lead.created_at).split(', ')[1],
      lead.created_at ? new Date(lead.created_at).toISOString() : 'N/A'
    ]);

    const csvContent = [
      headers.join(','),
      ...csvData.map(row => row.join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `healthlift-leads-${selectedAffiliateName}-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  // Quick date filters
  const quickDateFilters = [
    { label: 'Today', days: 0 },
    { label: 'Yesterday', days: 1 },
    { label: 'Last 7 Days', days: 7 },
    { label: 'Last 30 Days', days: 30 }
  ];

  const applyQuickFilter = (days) => {
    const end = new Date();
    const start = new Date();
    start.setDate(start.getDate() - days);
    
    setDateFilter({
      startDate: days > 0 ? start.toLocaleDateString('en-CA') : '',
      endDate: end.toLocaleDateString('en-CA')
    });
  };

  // Chart options
  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
      },
      tooltip: {
        mode: 'index',
        intersect: false,
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
      },
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(0, 0, 0, 0.1)',
        },
      },
    },
  };

  // Loading component
  const LoadingSpinner = () => (
    <div className="flex justify-center items-center py-12">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
    </div>
  );

  // Error component
  const ErrorMessage = () => (
    <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-center">
      <div className="text-red-600 text-lg font-semibold mb-2">Error Loading Data</div>
      <div className="text-red-500 mb-4">{error}</div>
      <button
        onClick={() => window.location.reload()}
        className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
      >
        Retry
      </button>
    </div>
  );

  // Lead Detail Modal
  const LeadDetailModal = () => {
    if (!selectedLead) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          <div className="px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white flex justify-between items-center">
            <h3 className="text-xl font-bold">Lead Details</h3>
            <button
              onClick={() => setSelectedLead(null)}
              className="text-white hover:text-gray-200 text-2xl"
            >
              ×
            </button>
          </div>
          
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <User className="w-5 h-5 text-blue-600" />
                  <div>
                    <div className="font-semibold text-gray-800">
                      {selectedLead.first_name} {selectedLead.last_name}
                    </div>
                    <div className="text-sm text-gray-600">Contact</div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-green-600" />
                  <div>
                    <div className="font-medium text-gray-800">{selectedLead.email}</div>
                    <div className="text-sm text-gray-600">Email</div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-purple-600" />
                  <div>
                    <div className="font-medium text-gray-800">{selectedLead.caller_id || 'N/A'}</div>
                    <div className="text-sm text-gray-600">Caller ID</div>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="text-sm text-blue-600 font-semibold">Submission Time</div>
                  <div className="text-lg font-bold text-gray-800">
                    {convertToLocalTime(selectedLead.created_at)}
                  </div>
                  <div className="text-xs text-gray-500 mt-1">{timezone}</div>
                </div>
                
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="text-sm text-gray-600 font-semibold">UTC Time</div>
                  <div className="text-sm font-mono text-gray-800">
                    {selectedLead.created_at ? new Date(selectedLead.created_at).toISOString() : 'N/A'}
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-6 flex justify-end space-x-3">
              <button
                onClick={() => setSelectedLead(null)}
                className="px-4 py-2 text-gray-600 hover:text-gray-800 font-medium"
              >
                Close
              </button>
              {selectedLead.email && (
                <button 
                  onClick={() => window.open(`mailto:${selectedLead.email}`, '_blank')}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium flex items-center space-x-2"
                >
                  <Mail className="w-4 h-4" />
                  <span>Email Lead</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Stats Cards Component with Enhanced Explanations
  const StatsCards = () => (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
      {/* Total Leads Card */}
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200 hover:shadow-xl transition-all duration-300">
        <div className="flex items-center justify-between mb-3">
          <div>
            <div className="text-2xl font-bold text-gray-800">{stats.total}</div>
            <div className="text-sm text-gray-600">Total Leads</div>
          </div>
          <Users className="w-8 h-8 text-blue-600" />
        </div>
        <div className="text-xs text-gray-500 bg-blue-50 px-2 py-1 rounded">
          All-time count for selected affiliate
        </div>
      </div>
      
      {/* Today's Leads Card */}
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200 hover:shadow-xl transition-all duration-300">
        <div className="flex items-center justify-between mb-3">
          <div>
            <div className="text-2xl font-bold text-gray-800">{stats.today}</div>
            <div className="text-sm text-gray-600">Today</div>
          </div>
          <Zap className="w-8 h-8 text-green-600" />
        </div>
        {stats.trend !== 0 && (
          <div className={`text-xs font-semibold mb-1 ${stats.trend > 0 ? 'text-green-600' : 'text-red-600'}`}>
            {stats.trend > 0 ? '↑' : '↓'} {Math.abs(stats.trend).toFixed(1)}% from yesterday
          </div>
        )}
        <div className="text-xs text-gray-500 bg-green-50 px-2 py-1 rounded">
          Leads submitted today in {timezone}
        </div>
      </div>
      
      {/* Active Days Card */}
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200 hover:shadow-xl transition-all duration-300">
        <div className="flex items-center justify-between mb-3">
          <div>
            <div className="text-2xl font-bold text-gray-800">{dateCounts.length}</div>
            <div className="text-sm text-gray-600">Active Days</div>
          </div>
          <Calendar className="w-8 h-8 text-purple-600" />
        </div>
        <div className="text-xs text-gray-500 bg-purple-50 px-2 py-1 rounded">
          Days with at least 1 lead submission
        </div>
      </div>
      
      {/* Latest Day Card */}
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200 hover:shadow-xl transition-all duration-300">
        <div className="flex items-center justify-between mb-3">
          <div>
            <div className="text-2xl font-bold text-gray-800">
              {dateCounts[0]?.count || 0}
            </div>
            <div className="text-sm text-gray-600">Latest Day</div>
          </div>
          <TrendingUp className="w-8 h-8 text-orange-600" />
        </div>
        <div className="text-xs text-gray-500 bg-orange-50 px-2 py-1 rounded">
          Most recent day: {dateCounts[0]?.date || 'No data'}
        </div>
      </div>
    </div>
  );

  // Performance Chart Component
  const PerformanceChart = () => {
    if (!calculateAffiliatePerformance) return null;

    const currentData = calculateAffiliatePerformance[timeFrame.toLowerCase()];
    const timeFrameLabels = {
      daily: 'Daily',
      weekly: 'Weekly', 
      monthly: 'Monthly'
    };

    // Enhanced chart options with better tooltips
    const enhancedChartOptions = {
      ...chartOptions,
      plugins: {
        ...chartOptions.plugins,
        tooltip: {
          callbacks: {
            title: (context) => {
              const label = context[0].label;
              if (timeFrame === 'weekly') {
                const match = label.match(/W(\d+)\s+\((\d+)\)/);
                if (match) {
                  return `Week ${parseInt(match[1])}, ${match[2]}`;
                }
              }
              return label;
            }
          }
        }
      }
    };

    return (
      <div className="bg-white rounded-2xl shadow-xl p-6 mb-8 border border-gray-200">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-gray-800 flex items-center space-x-2">
            <LineChart className="w-6 h-6 text-blue-600" />
            <span>Performance Trends - {selectedAffiliateName}</span>
          </h3>
          <div className="flex space-x-2">
            {['daily', 'weekly', 'monthly'].map((frame) => (
              <button
                key={frame}
                onClick={() => setTimeFrame(frame)}
                className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                  timeFrame === frame
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {frame.charAt(0).toUpperCase() + frame.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="h-80">
          {timeFrame === 'daily' ? (
            <Line data={currentData} options={enhancedChartOptions} />
          ) : (
            <Bar data={currentData} options={enhancedChartOptions} />
          )}
        </div>

        <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
          <div className="text-center p-3 bg-blue-50 rounded-lg">
            <div className="font-semibold text-blue-800">
              {currentData?.datasets[0]?.data?.reduce((a, b) => a + b, 0) || 0}
            </div>
            <div>
              {timeFrame === 'daily' ? 'Total Leads' : 
               timeFrame === 'weekly' ? 'Total Weekly Leads' : 'Total Monthly Leads'}
            </div>
          </div>
          <div className="text-center p-3 bg-green-50 rounded-lg">
            <div className="font-semibold text-green-800">
              {Math.max(...(currentData?.datasets[0]?.data || [0]))}
            </div>
            <div>
              {timeFrame === 'daily' ? 'Peak Day' : 
               timeFrame === 'weekly' ? 'Peak Week' : 'Peak Month'}
            </div>
          </div>
          <div className="text-center p-3 bg-purple-50 rounded-lg">
            <div className="font-semibold text-purple-800">
              {Math.round((currentData?.datasets[0]?.data?.reduce((a, b) => a + b, 0) || 0) / (currentData?.labels?.length || 1))}
            </div>
            <div>
              {timeFrame === 'daily' ? 'Avg per Day' : 
               timeFrame === 'weekly' ? 'Avg per Week' : 'Avg per Month'}
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
            Healthlift Leads Analytics
          </h1>
          <p className="text-gray-600 text-lg">
            Real-time lead tracking and performance insights
          </p>
        </div>

        {error && <ErrorMessage />}

        {/* Controls Section */}
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-8 border border-gray-200">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Timezone & Affiliate Selection */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Display Timezone
                </label>
                <select
                  value={timezone}
                  onChange={(e) => setTimezone(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  {Object.entries(getGroupedTimezoneOptions()).map(([group, timezones]) => (
                    <optgroup key={group} label={group}>
                      {timezones.map(option => (
                        <option key={option.value} value={option.value}>
                          {option.label} (UTC{option.offset >= 0 ? '+' : ''}{option.offset})
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
                <div className="mt-2 text-sm text-gray-600 flex items-center space-x-2">
                  <Clock className="w-4 h-4" />
                  <span>Current time: {new Date().toLocaleString('en-US', { timeZone: timezone, hour12: false })}</span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Select Affiliate
                </label>
                <select
                  value={selectedAffiliateId}
                  onChange={handleSelect}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Choose an affiliate...</option>
                  {affiliates.map((a) => (
                    <option key={a.AffiliateID} value={a.AffiliateID}>
                      {a.Name} ({a.AffiliateID})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Quick Actions & Search */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Search Leads
                </label>
                <div className="relative">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search by name, email, or caller ID..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div className="flex space-x-3">
                <button
                  onClick={exportToCSV}
                  disabled={!filteredLeads.length}
                  className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <Download className="w-4 h-4" />
                  <span>Export CSV</span>
                </button>
                
                <button
                  onClick={() => setAutoRefresh(!autoRefresh)}
                  className={`px-4 py-2 rounded-lg transition-colors ${
                    autoRefresh 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  <RefreshCw className={`w-4 h-4 ${autoRefresh ? 'animate-spin' : ''}`} />
                </button>
              </div>
            </div>
          </div>

          {/* Quick Date Filters */}
          {selectedAffiliateId && (
            <div className="mt-6 pt-6 border-t border-gray-200">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Quick Date Filters
              </label>
              <div className="flex flex-wrap gap-2">
                {quickDateFilters.map((filter) => (
                  <button
                    key={filter.label}
                    onClick={() => applyQuickFilter(filter.days)}
                    className="px-3 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors text-sm font-medium"
                  >
                    {filter.label}
                  </button>
                ))}
                {(dateFilter.startDate || dateFilter.endDate) && (
                  <button
                    onClick={() => setDateFilter({ startDate: "", endDate: "" })}
                    className="px-3 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors text-sm font-medium flex items-center space-x-1"
                  >
                    <X className="w-4 h-4" />
                    <span>Clear Filters</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Main Content */}
        {selectedAffiliateId && (
          <>
            {/* Stats Cards */}
            <StatsCards />

            {/* Performance Chart */}
            <PerformanceChart />

            {/* Date-wise Counts */}
            {dateCounts.length > 0 && (
              <div className="bg-white rounded-2xl shadow-xl p-6 mb-8 border border-gray-200">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold text-gray-800 flex items-center space-x-2">
                    <BarChart3 className="w-6 h-6 text-blue-600" />
                    <span>Leads by Date ({timezone})</span>
                  </h3>
                  <div className="text-sm text-gray-600">
                    {filteredLeads.length} total leads
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {dateCounts.map(({ date, count, isToday, isYesterday }) => (
                    <div
                      key={date}
                      className={`p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 hover:scale-105 ${
                        isToday 
                          ? 'bg-green-50 border-green-200 hover:bg-green-100' 
                          : isYesterday
                          ? 'bg-blue-50 border-blue-200 hover:bg-blue-100'
                          : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
                      }`}
                      onClick={() => {
                        setDateFilter({ startDate: date, endDate: date });
                        setShowTable(true);
                      }}
                    >
                      <div className="flex justify-between items-center mb-2">
                        <span className={`font-semibold ${
                          isToday ? 'text-green-800' : 
                          isYesterday ? 'text-blue-800' : 'text-gray-700'
                        }`}>
                          {new Date(date + 'T00:00:00').toLocaleDateString('en-US', {
                            weekday: 'short',
                            month: 'short',
                            day: 'numeric'
                          })}
                        </span>
                        {isToday && (
                          <span className="bg-green-600 text-white px-2 py-1 rounded-full text-xs font-bold">
                            Today
                          </span>
                        )}
                        {isYesterday && (
                          <span className="bg-blue-600 text-white px-2 py-1 rounded-full text-xs font-bold">
                            Yesterday
                          </span>
                        )}
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">
                          {date}
                        </span>
                        <span className="text-2xl font-bold text-gray-800">
                          {count}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* View Mode Toggle */}
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setShowTable(!showTable)}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  {showTable ? 'Hide Table' : 'Show Table'} ({filteredLeads.length})
                </button>
                
                {showTable && (
                  <div className="flex space-x-2">
                    <button
                      onClick={() => setViewMode('table')}
                      className={`px-3 py-2 rounded-lg transition-colors ${
                        viewMode === 'table' 
                          ? 'bg-blue-600 text-white' 
                          : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      }`}
                    >
                      Table
                    </button>
                    <button
                      onClick={() => setViewMode('grid')}
                      className={`px-3 py-2 rounded-lg transition-colors ${
                        viewMode === 'grid' 
                          ? 'bg-blue-600 text-white' 
                          : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      }`}
                    >
                      Grid
                    </button>
                  </div>
                )}
              </div>
              
              {showTable && filteredLeads.length > 0 && (
                <div className="text-sm text-gray-600">
                  Sorted by: {sortConfig.key} ({sortConfig.direction})
                </div>
              )}
            </div>

            {/* Table View */}
            {showTable && viewMode === 'table' && filteredLeads.length > 0 && (
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200">
                <div className="p-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white flex justify-between items-center">
                  <div className="flex items-center space-x-4">
                    <div>
                      <strong>{selectedAffiliateName}</strong> • {filteredLeads.length} leads
                    </div>
                    {dateFilter.startDate && dateFilter.endDate && (
                      <div className="text-sm bg-white bg-opacity-20 px-3 py-1 rounded-full">
                        {dateFilter.startDate} to {dateFilter.endDate}
                      </div>
                    )}
                  </div>
                  <div className="text-sm opacity-90">
                    Timezone: {timezone}
                  </div>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-50 border-b border-gray-200">
                      <tr>
                        {[
                          { key: 'first_name', label: 'First Name' },
                          { key: 'last_name', label: 'Last Name' },
                          { key: 'email', label: 'Email' },
                          { key: 'caller_id', label: 'Caller ID' },
                          { key: 'created_at', label: 'Date & Time' }
                        ].map(({ key, label }) => (
                          <th 
                            key={key}
                            className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase cursor-pointer hover:bg-gray-100 transition-colors"
                            onClick={() => handleSort(key)}
                          >
                            <div className="flex items-center space-x-1">
                              <span>{label}</span>
                              {sortConfig.key === key && (
                                <ChevronDown className={`w-4 h-4 transition-transform ${
                                  sortConfig.direction === 'asc' ? 'rotate-180' : ''
                                }`} />
                              )}
                            </div>
                          </th>
                        ))}
                        <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {filteredLeads.map((lead, index) => (
                        <tr
                          key={lead.id || index}
                          className="hover:bg-blue-50 transition-colors duration-150 cursor-pointer"
                          onClick={() => setSelectedLead(lead)}
                        >
                          <td className="px-4 py-3 font-medium text-gray-900">
                            {lead.first_name}
                          </td>
                          <td className="px-4 py-3 text-gray-700">
                            {lead.last_name}
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center space-x-2">
                              <span className="text-gray-700 truncate max-w-[200px]">
                                {lead.email}
                              </span>
                              {lead.email && (
                                <Mail className="w-4 h-4 text-gray-400 hover:text-blue-600" />
                              )}
                            </div>
                          </td>
                          <td className="px-4 py-3 font-mono text-sm text-gray-600">
                            {lead.caller_id || 'N/A'}
                          </td>
                          <td className="px-4 py-3">
                            <div className="text-gray-700">
                              {getLocalDate(lead.created_at)}
                            </div>
                            <div className="text-xs text-gray-500">
                              {convertToLocalTime(lead.created_at).split(', ')[1]}
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedLead(lead);
                              }}
                              className="flex items-center space-x-1 text-blue-600 hover:text-blue-800 font-medium"
                            >
                              <Eye className="w-4 h-4" />
                              <span>View</span>
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Grid View */}
            {showTable && viewMode === 'grid' && filteredLeads.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredLeads.map((lead, index) => (
                  <div
                    key={lead.id || index}
                    className="bg-white rounded-xl shadow-lg border border-gray-200 p-6 hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer"
                    onClick={() => setSelectedLead(lead)}
                  >
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                        {lead.first_name?.[0]}{lead.last_name?.[0]}
                      </div>
                      <div>
                        <div className="font-bold text-gray-800">
                          {lead.first_name} {lead.last_name}
                        </div>
                        <div className="text-sm text-gray-600">
                          {lead.caller_id || 'No Caller ID'}
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center space-x-2 text-sm">
                        <Mail className="w-4 h-4 text-gray-400" />
                        <span className="text-gray-700 truncate">{lead.email}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm">
                        <Clock className="w-4 h-4 text-gray-400" />
                        <span className="text-gray-700">
                          {getLocalDate(lead.created_at)}
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-gray-500">
                        {convertToLocalTime(lead.created_at).split(', ')[1]}
                      </span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedLead(lead);
                        }}
                        className="text-blue-600 hover:text-blue-800 font-medium text-sm flex items-center space-x-1"
                      >
                        <Eye className="w-4 h-4" />
                        <span>Details</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Empty State */}
            {selectedAffiliateId && filteredLeads.length === 0 && !loading && (
              <div className="text-center py-12 bg-white rounded-2xl shadow-xl border border-gray-200">
                <div className="text-gray-400 text-6xl mb-4">📊</div>
                <div className="text-xl font-medium text-gray-600 mb-2">No leads found</div>
                <div className="text-gray-500">
                  {searchTerm || dateFilter.startDate || dateFilter.endDate 
                    ? "Try adjusting your search or filters"
                    : "No leads available for the selected affiliate"
                  }
                </div>
              </div>
            )}
          </>
        )}

        {/* Initial State */}
        {!selectedAffiliateId && !loading && (
          <div className="text-center py-12 bg-white rounded-2xl shadow-xl border border-gray-200">
            <div className="text-gray-400 text-6xl mb-4">👥</div>
            <div className="text-xl font-medium text-gray-600 mb-2">Select an Affiliate</div>
            <div className="text-gray-500">
              Choose an affiliate from the dropdown to view lead analytics
            </div>
          </div>
        )}

        {loading && <LoadingSpinner />}
        <LeadDetailModal />
      </div>
    </div>
  );
}