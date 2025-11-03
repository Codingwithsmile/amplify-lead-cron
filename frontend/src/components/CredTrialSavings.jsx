// import React, { useState, useEffect } from "react";

// export default function LeadAnalyticsDashboard() {
//   const [leads, setLeads] = useState([]);
//   const [filteredLeads, setFilteredLeads] = useState([]);
//   const [selectedLead, setSelectedLead] = useState(null);
//   const [timezone, setTimezone] = useState("UTC");
//   const [dateFilter, setDateFilter] = useState({
//     startDate: "",
//     endDate: ""
//   });
//   const [categoryFilter, setCategoryFilter] = useState({
//     credique: true,
//     clinicalTrials: true,
//     wiseSavings: true
//   });

//   // Chart data states
//   const [chartData, setChartData] = useState({
//     daily: [],
//     weekly: [],
//     monthly: []
//   });

//   useEffect(() => {
//     fetch("http://localhost:3001/cred-leads")
//       .then((res) => res.json())
//       .then((data) => {
//         if (data && data.data) {

//           setLeads(data.data);
//           setFilteredLeads(data.data);
//         }
//         else setLeads([]);
//       })
//       .catch((err) => console.error("Error fetching leads:", err));
//   }, []);
//   // setLeads(mockLeads);
//   // setFilteredLeads(mockLeads);

//   // Categorize leads based on source
//   const categorizeLead = (lead) => {
//     const source = lead.source || "";
//     if (source.includes("crdtrack.com")) return "credique";
//     if (source.includes("2CTPL/")) return "clinicalTrials";
//     if (source.includes("2CTPL1/")) return "wiseSavings";
//     return "other";
//   };

//   // Filter leads based on selected categories and date range
//   useEffect(() => {
//     let filtered = leads.filter(lead => {
//       const category = categorizeLead(lead);
//       return categoryFilter[category] || (category === "other" && 
//              (categoryFilter.credique || categoryFilter.clinicalTrials || categoryFilter.wiseSavings));
//     });

//     // Apply date filtering
//     if (dateFilter.startDate || dateFilter.endDate) {
//       filtered = filterLeadsByDate(filtered, dateFilter.startDate, dateFilter.endDate);
//     }

//     setFilteredLeads(filtered);
//     updateChartData(filtered);
//   }, [leads, categoryFilter, dateFilter]);

//   // Update chart data
//   const updateChartData = (leads) => {
//     const dailyData = calculateDailyCounts(leads);
//     const weeklyData = calculateWeeklyCounts(leads);
//     const monthlyData = calculateMonthlyCounts(leads);
    
//     setChartData({
//       daily: dailyData,
//       weekly: weeklyData,
//       monthly: monthlyData
//     });
//   };

//   // Date calculation functions
//   const calculateDailyCounts = (leads) => {
//     const counts = {};
//     leads.forEach(lead => {
//       const date = getLocalDate(lead.created_at);
//       counts[date] = (counts[date] || 0) + 1;
//     });
    
//     return Object.entries(counts)
//       .map(([date, count]) => ({ date, count }))
//       .sort((a, b) => new Date(a.date) - new Date(b.date));
//   };

//   const calculateWeeklyCounts = (leads) => {
//     const counts = {};
//     leads.forEach(lead => {
//       const date = new Date(getLocalDate(lead.created_at));
//       const weekStart = new Date(date);
//       weekStart.setDate(date.getDate() - date.getDay());
//       const weekKey = weekStart.toISOString().split('T')[0];
      
//       counts[weekKey] = (counts[weekKey] || 0) + 1;
//     });
    
//     return Object.entries(counts)
//       .map(([week, count]) => ({ period: `Week of ${formatDisplayDate(week)}`, count }))
//       .sort((a, b) => new Date(a.week) - new Date(b.week));
//   };

//   const calculateMonthlyCounts = (leads) => {
//     const counts = {};
//     leads.forEach(lead => {
//       const date = new Date(getLocalDate(lead.created_at));
//       const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      
//       counts[monthKey] = (counts[monthKey] || 0) + 1;
//     });
    
//     return Object.entries(counts)
//       .map(([month, count]) => ({ 
//         period: new Date(month + '-01').toLocaleDateString('en-US', { year: 'numeric', month: 'long' }),
//         count 
//       }))
//       .sort((a, b) => new Date(a.month) - new Date(b.month));
//   };

//   // Utility functions (same as before)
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

//   // Chart components
//   const BarChart = ({ data, title, color = "blue" }) => {
//     const maxCount = Math.max(...data.map(item => item.count), 1);
    
//     return (
//       <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-200">
//         <h3 className="text-lg font-semibold text-gray-800 mb-4">{title}</h3>
//         <div className="space-y-3">
//           {data.map((item, index) => (
//             <div key={index} className="flex items-center space-x-3">
//               <div className="w-32 text-sm text-gray-600 truncate">
//                 {item.date || item.period}
//               </div>
//               <div className="flex-1">
//                 <div 
//                   className={`h-6 rounded-full bg-${color}-500 transition-all duration-300`}
//                   style={{ 
//                     width: `${(item.count / maxCount) * 100}%`,
//                     backgroundColor: `var(--${color}-500)`
//                   }}
//                 ></div>
//               </div>
//               <div className="w-8 text-right text-sm font-semibold text-gray-700">
//                 {item.count}
//               </div>
//             </div>
//           ))}
//         </div>
//         {data.length === 0 && (
//           <div className="text-center text-gray-500 py-4">
//             No data available
//           </div>
//         )}
//       </div>
//     );
//   };

//   const LineChart = ({ data, title }) => {
//     if (data.length === 0) {
//       return (
//         <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-200">
//           <h3 className="text-lg font-semibold text-gray-800 mb-4">{title}</h3>
//           <div className="text-center text-gray-500 py-8">
//             No data available
//           </div>
//         </div>
//       );
//     }

//     const maxCount = Math.max(...data.map(item => item.count), 1);
//     const points = data.map((item, index) => ({
//       x: (index / (data.length - 1)) * 100,
//       y: 100 - (item.count / maxCount) * 100
//     }));

//     return (
//       <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-200">
//         <h3 className="text-lg font-semibold text-gray-800 mb-4">{title}</h3>
//         <div className="relative h-48">
//           <svg viewBox="0 0 100 100" className="w-full h-full">
//             {/* Grid lines */}
//             {[0, 25, 50, 75, 100].map((y) => (
//               <line
//                 key={y}
//                 x1="0"
//                 y1={y}
//                 x2="100"
//                 y2={y}
//                 stroke="#e5e7eb"
//                 strokeWidth="0.5"
//               />
//             ))}
//             {/* Line */}
//             <polyline
//               points={points.map(p => `${p.x},${p.y}`).join(' ')}
//               fill="none"
//               stroke="#3b82f6"
//               strokeWidth="2"
//             />
//             {/* Points */}
//             {points.map((point, index) => (
//               <circle
//                 key={index}
//                 cx={point.x}
//                 cy={point.y}
//                 r="2"
//                 fill="#3b82f6"
//               />
//             ))}
//           </svg>
//           {/* X-axis labels */}
//           <div className="flex justify-between text-xs text-gray-500 mt-2">
//             {data.map((item, index) => (
//               <div key={index} className="text-center truncate" style={{ width: `${100 / data.length}%` }}>
//                 {item.date ? new Date(item.date).getDate() : index + 1}
//               </div>
//             ))}
//           </div>
//         </div>
//         <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
//           <div className="text-center">
//             <div className="font-semibold text-gray-700">Peak</div>
//             <div className="text-blue-600 font-bold">{maxCount}</div>
//           </div>
//           <div className="text-center">
//             <div className="font-semibold text-gray-700">Total</div>
//             <div className="text-green-600 font-bold">
//               {data.reduce((sum, item) => sum + item.count, 0)}
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   };

//   // Category statistics
//   const getCategoryStats = () => {
//     const stats = {
//       credique: 0,
//       clinicalTrials: 0,
//       wiseSavings: 0,
//       other: 0
//     };

//     filteredLeads.forEach(lead => {
//       const category = categorizeLead(lead);
//       stats[category]++;
//     });

//     return stats;
//   };

//   const categoryStats = getCategoryStats();

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
//       <div className="max-w-7xl mx-auto">
//         {/* Header */}
//         <div className="text-center mb-8">
//           <h1 className="text-4xl font-bold text-gray-800 mb-2">
//             Lead Analytics Dashboard
//           </h1>
//           <p className="text-gray-600">
//             Track and analyze your lead performance across different categories
//           </p>
//         </div>

//         {/* Filters Section */}
//         <div className="bg-white rounded-2xl shadow-xl p-6 mb-8 border border-gray-200">
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//             {/* Category Filters */}
//             <div>
//               <h3 className="text-lg font-semibold text-gray-800 mb-4">
//                 Category Filters
//               </h3>
//               <div className="space-y-3">
//                 {[
//                   { key: 'credique', label: 'Credique', color: 'blue' },
//                   { key: 'clinicalTrials', label: 'Clinical Trials', color: 'green' },
//                   { key: 'wiseSavings', label: 'Wise Savings', color: 'purple' }
//                 ].map(({ key, label, color }) => (
//                   <label key={key} className="flex items-center space-x-3 cursor-pointer group">
//                     <input
//                       type="checkbox"
//                       checked={categoryFilter[key]}
//                       onChange={(e) => setCategoryFilter(prev => ({
//                         ...prev,
//                         [key]: e.target.checked
//                       }))}
//                       className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
//                     />
//                     <div className={`w-3 h-3 rounded-full bg-${color}-500`}></div>
//                     <span className="text-gray-700 group-hover:text-gray-900 font-medium">
//                       {label} ({categoryStats[key]})
//                     </span>
//                   </label>
//                 ))}
//               </div>
//             </div>

//             {/* Date Filters */}
//             <div>
//               <h3 className="text-lg font-semibold text-gray-800 mb-4">
//                 Date Range Filter
//               </h3>
//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-2">
//                     Start Date
//                   </label>
//                   <input
//                     type="date"
//                     value={dateFilter.startDate}
//                     onChange={(e) => setDateFilter(prev => ({
//                       ...prev,
//                       startDate: e.target.value
//                     }))}
//                     className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-2">
//                     End Date
//                   </label>
//                   <input
//                     type="date"
//                     value={dateFilter.endDate}
//                     onChange={(e) => setDateFilter(prev => ({
//                       ...prev,
//                       endDate: e.target.value
//                     }))}
//                     className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                   />
//                 </div>
//               </div>
//               {(dateFilter.startDate || dateFilter.endDate) && (
//                 <button
//                   onClick={() => setDateFilter({ startDate: "", endDate: "" })}
//                   className="mt-4 text-sm text-red-600 hover:text-red-800 font-medium"
//                 >
//                   Clear Date Filters
//                 </button>
//               )}
//             </div>
//           </div>
//         </div>

//         {/* Stats Overview */}
//         <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
//           <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-blue-500">
//             <div className="text-sm text-gray-600 font-medium">Total Leads</div>
//             <div className="text-3xl font-bold text-gray-800">{filteredLeads.length}</div>
//           </div>
//           <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-green-500">
//             <div className="text-sm text-gray-600 font-medium">Credique</div>
//             <div className="text-3xl font-bold text-gray-800">{categoryStats.credique}</div>
//           </div>
//           <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-purple-500">
//             <div className="text-sm text-gray-600 font-medium">Clinical Trials</div>
//             <div className="text-3xl font-bold text-gray-800">{categoryStats.clinicalTrials}</div>
//           </div>
//           <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-orange-500">
//             <div className="text-sm text-gray-600 font-medium">Wise Savings</div>
//             <div className="text-3xl font-bold text-gray-800">{categoryStats.wiseSavings}</div>
//           </div>
//         </div>

//         {/* Charts Section */}
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
//           <LineChart 
//             data={chartData.daily.slice(-7)} 
//             title="Last 7 Days Trend"
//           />
//           <BarChart 
//             data={chartData.daily.slice(-14)} 
//             title="Last 14 Days Performance"
//             color="green"
//           />
//         </div>

//         {/* Leads Table */}
//         <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200">
//           <div className="px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600">
//             <h2 className="text-xl font-bold text-white">
//               Leads Overview ({filteredLeads.length} records)
//             </h2>
//           </div>
          
//           <div className="overflow-x-auto">
//             <table className="w-full text-sm text-left text-gray-700">
//               <thead className="bg-gray-50 text-gray-700 uppercase text-xs">
//                 <tr>
//                   <th className="px-6 py-4 font-semibold">ID</th>
//                   <th className="px-6 py-4 font-semibold">Name</th>
//                   <th className="px-6 py-4 font-semibold">Email</th>
//                   <th className="px-6 py-4 font-semibold">Category</th>
//                   <th className="px-6 py-4 font-semibold">Date</th>
//                   <th className="px-6 py-4 font-semibold">Status</th>
//                   <th className="px-6 py-4 font-semibold">Actions</th>
//                 </tr>
//               </thead>
//               <tbody className="divide-y divide-gray-200">
//                 {filteredLeads.map((lead, index) => (
//                   <tr 
//                     key={lead.id} 
//                     className="hover:bg-blue-50 transition-colors duration-200 cursor-pointer"
//                     onClick={() => setSelectedLead(lead)}
//                   >
//                     <td className="px-6 py-4 font-mono text-xs text-gray-500">
//                       {lead.id}
//                     </td>
//                     <td className="px-6 py-4">
//                       <div className="font-medium text-gray-900">
//                         {lead.first_name} {lead.last_name}
//                       </div>
//                     </td>
//                     <td className="px-6 py-4">
//                       <div className="text-blue-600 hover:text-blue-800 truncate max-w-[200px]">
//                         {lead.email}
//                       </div>
//                     </td>
//                     <td className="px-6 py-4">
//                       <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium
//                         ${categorizeLead(lead) === 'credique' ? 'bg-blue-100 text-blue-800' :
//                           categorizeLead(lead) === 'clinicalTrials' ? 'bg-green-100 text-green-800' :
//                           categorizeLead(lead) === 'wiseSavings' ? 'bg-purple-100 text-purple-800' :
//                           'bg-gray-100 text-gray-800'
//                         }`}>
//                         {categorizeLead(lead)}
//                       </span>
//                     </td>
//                     <td className="px-6 py-4 text-gray-600">
//                       {getLocalDate(lead.created_at)}
//                     </td>
//                     <td className="px-6 py-4">
//                       <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
//                         New
//                       </span>
//                     </td>
//                     <td className="px-6 py-4">
//                       <button
//                         onClick={(e) => {
//                           e.stopPropagation();
//                           setSelectedLead(lead);
//                         }}
//                         className="text-blue-600 hover:text-blue-800 font-medium text-sm"
//                       >
//                         View Details
//                       </button>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>

//           {filteredLeads.length === 0 && (
//             <div className="text-center py-12 text-gray-500">
//               <div className="text-6xl mb-4">📊</div>
//               <div className="text-lg font-medium">No leads found</div>
//               <div className="text-sm">Try adjusting your filters</div>
//             </div>
//           )}
//         </div>
//       </div>

//       {/* Lead Detail Modal */}
//       {selectedLead && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
//           <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
//             <div className="px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
//               <div className="flex justify-between items-center">
//                 <h3 className="text-xl font-bold">Lead Details</h3>
//                 <button
//                   onClick={() => setSelectedLead(null)}
//                   className="text-white hover:text-gray-200 text-2xl"
//                 >
//                   ×
//                 </button>
//               </div>
//             </div>
            
//             <div className="p-6">
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                 <div>
//                   <h4 className="font-semibold text-gray-800 mb-3">Personal Information</h4>
//                   <div className="space-y-2">
//                     <div><strong>Name:</strong> {selectedLead.first_name} {selectedLead.last_name}</div>
//                     <div><strong>Email:</strong> {selectedLead.email}</div>
//                     <div><strong>Phone:</strong> {selectedLead.phone}</div>
//                     <div><strong>Gender:</strong> {selectedLead.gender}</div>
//                     <div><strong>DOB:</strong> {selectedLead.date_of_birth}</div>
//                   </div>
//                 </div>
                
//                 <div>
//                   <h4 className="font-semibold text-gray-800 mb-3">Location</h4>
//                   <div className="space-y-2">
//                     <div><strong>Address:</strong> {selectedLead.address}</div>
//                     <div><strong>City:</strong> {selectedLead.city}</div>
//                     <div><strong>State:</strong> {selectedLead.state}</div>
//                     <div><strong>ZIP:</strong> {selectedLead.zip_code}</div>
//                   </div>
//                 </div>
                
//                 <div>
//                   <h4 className="font-semibold text-gray-800 mb-3">Financial Information</h4>
//                   <div className="space-y-2">
//                     <div><strong>Credit Rating:</strong> {selectedLead.credit_rating}</div>
//                     <div><strong>Property:</strong> {selectedLead.own_property}</div>
//                     <div><strong>Employment:</strong> {selectedLead.employment_status}</div>
//                     <div><strong>Annual Income:</strong> ${selectedLead.annual_income}</div>
//                     <div><strong>Debt Amount:</strong> ${selectedLead.debt_amount}</div>
//                   </div>
//                 </div>
                
//                 <div>
//                   <h4 className="font-semibold text-gray-800 mb-3">Lead Details</h4>
//                   <div className="space-y-2">
//                     <div><strong>Category:</strong> 
//                       <span className={`ml-2 inline-flex items-center px-2 py-1 rounded-full text-xs font-medium
//                         ${categorizeLead(selectedLead) === 'credique' ? 'bg-blue-100 text-blue-800' :
//                           categorizeLead(selectedLead) === 'clinicalTrials' ? 'bg-green-100 text-green-800' :
//                           categorizeLead(selectedLead) === 'wiseSavings' ? 'bg-purple-100 text-purple-800' :
//                           'bg-gray-100 text-gray-800'
//                         }`}>
//                         {categorizeLead(selectedLead)}
//                       </span>
//                     </div>
//                     <div><strong>Best Call Time:</strong> {selectedLead.best_call_time}</div>
//                     <div><strong>Timeframe:</strong> {selectedLead.timeframe}</div>
//                     <div><strong>Created:</strong> {convertToLocalTime(selectedLead.created_at)}</div>
//                     <div><strong>IP Address:</strong> {selectedLead.ip_address}</div>
//                   </div>
//                 </div>
//               </div>
              
//               <div className="mt-6 pt-6 border-t border-gray-200">
//                 <h4 className="font-semibold text-gray-800 mb-3">Technical Details</h4>
//                 <div className="bg-gray-50 rounded-lg p-4 text-xs font-mono">
//                   <div><strong>Source:</strong> {selectedLead.source}</div>
//                   <div><strong>User Agent:</strong> {selectedLead.user_agent}</div>
//                   <div><strong>Form UUID:</strong> {selectedLead.form_uuid}</div>
//                   <div><strong>Unique ID:</strong> {selectedLead.unique_identifier}</div>
//                 </div>
//               </div>
              
//               <div className="mt-6 flex justify-end space-x-3">
//                 <button
//                   onClick={() => setSelectedLead(null)}
//                   className="px-4 py-2 text-gray-600 hover:text-gray-800 font-medium"
//                 >
//                   Close
//                 </button>
//                 <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">
//                   Export Details
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// import React, { useState, useEffect } from "react";

// export default function LeadAnalyticsDashboard() {
//   const [leads, setLeads] = useState([]);
//   const [filteredLeads, setFilteredLeads] = useState([]);
//   const [selectedLead, setSelectedLead] = useState(null);
//   const [timezone, setTimezone] = useState("UTC");
//   const [dateFilter, setDateFilter] = useState({
//     startDate: "",
//     endDate: ""
//   });
//   const [categoryFilter, setCategoryFilter] = useState({
//     credique: true,
//     clinicalTrials: true,
//     wiseSavings: true
//   });

//   // Enhanced chart data states
//   const [chartData, setChartData] = useState({
//     daily: { credique: [], clinicalTrials: [], wiseSavings: [], total: [] },
//     weekly: { credique: [], clinicalTrials: [], wiseSavings: [], total: [] },
//     monthly: { credique: [], clinicalTrials: [], wiseSavings: [], total: [] }
//   });

//   useEffect(() => {
//     // Your API call here
//     fetch("http://localhost:3001/cred-leads")
//       .then((res) => res.json())
//       .then((data) => {
//         if (data && data.data) {
//           setLeads(data.data);
//           setFilteredLeads(data.data);
//         } else {
//           setLeads([]);
//           setFilteredLeads([]);
//         }
//       })
//       .catch((err) => console.error("Error fetching leads:", err));
//   }, []);

//   // Categorize leads based on source
//   const categorizeLead = (lead) => {
//     const source = lead.source || "";
//     if (source.includes("crdtrack.com")) return "credique";
//     if (source.includes("2CTPL/")) return "clinicalTrials";
//     if (source.includes("2CTPL1/")) return "wiseSavings";
//     return "other";
//   };

//   // Get statistics for each category
//   const getCategoryStats = () => {
//     const stats = {
//       credique: 0,
//       clinicalTrials: 0,
//       wiseSavings: 0,
//       other: 0,
//       total: filteredLeads.length
//     };

//     filteredLeads.forEach(lead => {
//       const category = categorizeLead(lead);
//       stats[category]++;
//     });

//     return stats;
//   };

//   // Filter leads based on selected categories and date range
//   useEffect(() => {
//     let filtered = leads.filter(lead => {
//       const category = categorizeLead(lead);
//       return categoryFilter[category] || (category === "other" && 
//              (categoryFilter.credique || categoryFilter.clinicalTrials || categoryFilter.wiseSavings));
//     });

//     // Apply date filtering
//     if (dateFilter.startDate || dateFilter.endDate) {
//       filtered = filterLeadsByDate(filtered, dateFilter.startDate, dateFilter.endDate);
//     }

//     setFilteredLeads(filtered);
//     updateChartData(filtered);
//   }, [leads, categoryFilter, dateFilter]);

//   // Enhanced chart data calculation
//   const updateChartData = (leads) => {
//     const dailyData = calculateCategoryDailyCounts(leads);
//     const weeklyData = calculateCategoryWeeklyCounts(leads);
//     const monthlyData = calculateCategoryMonthlyCounts(leads);
    
//     setChartData({
//       daily: dailyData,
//       weekly: weeklyData,
//       monthly: monthlyData
//     });
//   };

//   // Category-wise daily counts for last 14 days
//   const calculateCategoryDailyCounts = (leads) => {
//     const categories = ['credique', 'clinicalTrials', 'wiseSavings', 'total'];
//     const result = { credique: [], clinicalTrials: [], wiseSavings: [], total: [] };
    
//     // Get last 14 days
//     const last14Days = Array.from({ length: 14 }, (_, i) => {
//       const date = new Date();
//       date.setDate(date.getDate() - (13 - i));
//       return date.toISOString().split('T')[0];
//     });

//     last14Days.forEach(date => {
//       const dayLeads = leads.filter(lead => getLocalDate(lead.created_at) === date);
      
//       categories.forEach(category => {
//         let count;
//         if (category === 'total') {
//           count = dayLeads.length;
//         } else {
//           count = dayLeads.filter(lead => categorizeLead(lead) === category).length;
//         }
        
//         result[category].push({ 
//           date, 
//           count,
//           displayDate: formatChartDate(date)
//         });
//       });
//     });

//     return result;
//   };

//   // Category-wise weekly counts
//   const calculateCategoryWeeklyCounts = (leads) => {
//     const categories = ['credique', 'clinicalTrials', 'wiseSavings', 'total'];
//     const result = { credique: [], clinicalTrials: [], wiseSavings: [], total: [] };
    
//     // Get last 8 weeks
//     const last8Weeks = Array.from({ length: 8 }, (_, i) => {
//       const date = new Date();
//       date.setDate(date.getDate() - (7 - i) * 7);
//       const weekStart = new Date(date);
//       weekStart.setDate(date.getDate() - date.getDay());
//       return weekStart.toISOString().split('T')[0];
//     });

//     last8Weeks.forEach(weekStart => {
//       const weekEnd = new Date(weekStart);
//       weekEnd.setDate(weekEnd.getDate() + 6);
      
//       const weekLeads = leads.filter(lead => {
//         const leadDate = getLocalDate(lead.created_at);
//         return leadDate >= weekStart && leadDate <= weekEnd.toISOString().split('T')[0];
//       });

//       categories.forEach(category => {
//         let count;
//         if (category === 'total') {
//           count = weekLeads.length;
//         } else {
//           count = weekLeads.filter(lead => categorizeLead(lead) === category).length;
//         }
        
//         result[category].push({ 
//           period: `Week ${new Date(weekStart).getWeek()}`,
//           count,
//           weekStart,
//           weekEnd: weekEnd.toISOString().split('T')[0]
//         });
//       });
//     });

//     return result;
//   };

//   // Category-wise monthly counts
//   const calculateCategoryMonthlyCounts = (leads) => {
//     const categories = ['credique', 'clinicalTrials', 'wiseSavings', 'total'];
//     const result = { credique: [], clinicalTrials: [], wiseSavings: [], total: [] };
    
//     // Get last 6 months
//     const last6Months = Array.from({ length: 6 }, (_, i) => {
//       const date = new Date();
//       date.setMonth(date.getMonth() - (5 - i));
//       return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
//     });

//     last6Months.forEach(month => {
//       const monthLeads = leads.filter(lead => {
//         const leadDate = new Date(getLocalDate(lead.created_at));
//         const leadMonth = `${leadDate.getFullYear()}-${String(leadDate.getMonth() + 1).padStart(2, '0')}`;
//         return leadMonth === month;
//       });

//       categories.forEach(category => {
//         let count;
//         if (category === 'total') {
//           count = monthLeads.length;
//         } else {
//           count = monthLeads.filter(lead => categorizeLead(lead) === category).length;
//         }
        
//         result[category].push({ 
//           period: new Date(month + '-01').toLocaleDateString('en-US', { year: 'numeric', month: 'short' }),
//           count
//         });
//       });
//     });

//     return result;
//   };

//   // Add week number method to Date prototype
//   Date.prototype.getWeek = function() {
//     const date = new Date(this.getTime());
//     date.setHours(0, 0, 0, 0);
//     date.setDate(date.getDate() + 3 - (date.getDay() + 6) % 7);
//     const week1 = new Date(date.getFullYear(), 0, 4);
//     return 1 + Math.round(((date.getTime() - week1.getTime()) / 86400000 - 3 + (week1.getDay() + 6) % 7) / 7);
//   };

//   const formatChartDate = (dateString) => {
//     const date = new Date(dateString + 'T00:00:00');
//     return date.toLocaleDateString('en-US', { 
//       month: 'short', 
//       day: 'numeric' 
//     });
//   };

//   // Utility functions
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

//   // Enhanced Trend Line Chart (Category-wise)
//   const TrendLineChart = ({ data, title, timeFrame = "7 Days" }) => {
//     const categories = [
//       { key: 'credique', label: 'Credique', color: '#3b82f6' },
//       { key: 'clinicalTrials', label: 'Clinical Trials', color: '#10b981' },
//       { key: 'wiseSavings', label: 'Wise Savings', color: '#8b5cf6' },
//       { key: 'total', label: 'Total', color: '#6b7280' }
//     ];

//     const chartData = data.daily || data;
//     const maxCount = Math.max(...categories.map(cat => 
//       Math.max(...chartData[cat.key].map(item => item.count), 0)
//     ), 1);

//     return (
//       <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200">
//         <div className="flex justify-between items-center mb-6">
//           <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
//           <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">
//             {timeFrame}
//           </span>
//         </div>

//         <div className="relative h-64">
//           <svg viewBox="0 0 100 100" className="w-full h-full">
//             {/* Grid lines */}
//             {[0, 25, 50, 75, 100].map((y) => (
//               <line
//                 key={y}
//                 x1="0"
//                 y1={y}
//                 x2="100"
//                 y2={y}
//                 stroke="#f3f4f6"
//                 strokeWidth="0.5"
//               />
//             ))}

//             {/* Lines for each category */}
//             {categories.filter(cat => categoryFilter[cat.key] || cat.key === 'total').map(category => {
//               const categoryData = chartData[category.key];
//               const points = categoryData.map((item, index) => ({
//                 x: (index / (categoryData.length - 1)) * 100,
//                 y: 100 - (item.count / maxCount) * 100
//               }));

//               return (
//                 <g key={category.key}>
//                   <polyline
//                     points={points.map(p => `${p.x},${p.y}`).join(' ')}
//                     fill="none"
//                     stroke={category.color}
//                     strokeWidth={category.key === 'total' ? '3' : '2'}
//                     strokeDasharray={category.key === 'total' ? 'none' : '4,2'}
//                   />
//                   {/* Points */}
//                   {points.map((point, index) => (
//                     <circle
//                       key={index}
//                       cx={point.x}
//                       cy={point.y}
//                       r={category.key === 'total' ? '3' : '2'}
//                       fill={category.color}
//                     />
//                   ))}
//                 </g>
//               );
//             })}
//           </svg>

//           {/* X-axis labels */}
//           <div className="flex justify-between text-xs text-gray-500 mt-2 px-2">
//             {chartData.total.map((item, index) => (
//               <div key={index} className="text-center truncate" style={{ width: `${100 / chartData.total.length}%` }}>
//                 {item.displayDate}
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Legend */}
//         <div className="flex flex-wrap gap-4 mt-4 justify-center">
//           {categories.filter(cat => categoryFilter[cat.key] || cat.key === 'total').map(category => (
//             <div key={category.key} className="flex items-center space-x-2">
//               <div 
//                 className="w-3 h-3 rounded-full"
//                 style={{ backgroundColor: category.color }}
//               ></div>
//               <span className="text-xs text-gray-600 font-medium">
//                 {category.label} ({chartData[category.key].reduce((sum, item) => sum + item.count, 0)})
//               </span>
//             </div>
//           ))}
//         </div>
//       </div>
//     );
//   };

//   // Enhanced Performance Bar Chart (Category-wise for 14 days)
//   const PerformanceBarChart = ({ data, title }) => {
//     const categories = [
//       { key: 'credique', label: 'Credique', color: '#3b82f6' },
//       { key: 'clinicalTrials', label: 'Clinical Trials', color: '#10b981' },
//       { key: 'wiseSavings', label: 'Wise Savings', color: '#8b5cf6' }
//     ];

//     const chartData = data.daily || data;
//     const maxCount = Math.max(...categories.map(cat => 
//       Math.max(...chartData[cat.key].map(item => item.count), 0)
//     ), 1);

//     return (
//       <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200">
//         <div className="flex justify-between items-center mb-6">
//           <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
//           <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">
//             Last 14 Days
//           </span>
//         </div>

//         <div className="space-y-4">
//           {chartData.total.map((day, dayIndex) => (
//             <div key={day.date} className="flex items-center space-x-4">
//               <div className="w-20 text-xs text-gray-600 font-medium">
//                 {day.displayDate}
//               </div>
              
//               <div className="flex-1 flex space-x-1">
//                 {categories.filter(cat => categoryFilter[cat.key]).map(category => {
//                   const count = chartData[category.key][dayIndex].count;
//                   const width = (count / maxCount) * 100;
                  
//                   return (
//                     <div
//                       key={category.key}
//                       className="group relative"
//                       style={{ width: `${width}%` }}
//                     >
//                       <div
//                         className="h-6 rounded-lg transition-all duration-300 hover:opacity-80"
//                         style={{ backgroundColor: category.color }}
//                       ></div>
//                       {count > 0 && (
//                         <div className="absolute inset-0 flex items-center justify-center">
//                           <span className="text-xs font-semibold text-white">
//                             {count}
//                           </span>
//                         </div>
//                       )}
//                       <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-1 hidden group-hover:block z-10">
//                         <div className="bg-gray-800 text-white text-xs rounded py-1 px-2 whitespace-nowrap">
//                           {category.label}: {count}
//                         </div>
//                       </div>
//                     </div>
//                   );
//                 })}
//               </div>
              
//               <div className="w-12 text-right">
//                 <span className="text-sm font-semibold text-gray-700">
//                   {day.count}
//                 </span>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Legend */}
//         <div className="flex flex-wrap gap-4 mt-6 justify-center">
//           {categories.filter(cat => categoryFilter[cat.key]).map(category => (
//             <div key={category.key} className="flex items-center space-x-2">
//               <div 
//                 className="w-3 h-3 rounded"
//                 style={{ backgroundColor: category.color }}
//               ></div>
//               <span className="text-xs text-gray-600 font-medium">
//                 {category.label}
//               </span>
//             </div>
//           ))}
//         </div>
//       </div>
//     );
//   };

//   // Get lead status for table
//   const getLeadStatus = (lead) => {
//     const created = new Date(lead.created_at);
//     const now = new Date();
//     const hoursDiff = (now - created) / (1000 * 60 * 60);
    
//     if (hoursDiff < 24) {
//       return { status: "New", color: "green" };
//     } else if (hoursDiff < 72) {
//       return { status: "Recent", color: "blue" };
//     } else if (hoursDiff < 168) {
//       return { status: "Active", color: "yellow" };
//     } else {
//       return { status: "Stale", color: "red" };
//     }
//   };

//   const categoryStats = getCategoryStats();

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
//       <div className="max-w-7xl mx-auto">
//         {/* Header */}
//         <div className="text-center mb-8">
//           <h1 className="text-4xl font-bold text-gray-800 mb-2">
//             Lead Analytics Dashboard
//           </h1>
//           <p className="text-gray-600">
//             Track and analyze your lead performance across different categories
//           </p>
//         </div>

//         {/* Filters Section */}
//         <div className="bg-white rounded-2xl shadow-xl p-6 mb-8 border border-gray-200">
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//             {/* Category Filters */}
//             <div>
//               <h3 className="text-lg font-semibold text-gray-800 mb-4">
//                 Category Filters
//               </h3>
//               <div className="space-y-3">
//                 {[
//                   { key: 'credique', label: 'Credique', color: 'blue' },
//                   { key: 'clinicalTrials', label: 'Clinical Trials', color: 'green' },
//                   { key: 'wiseSavings', label: 'Wise Savings', color: 'purple' }
//                 ].map(({ key, label, color }) => (
//                   <label key={key} className="flex items-center space-x-3 cursor-pointer group">
//                     <input
//                       type="checkbox"
//                       checked={categoryFilter[key]}
//                       onChange={(e) => setCategoryFilter(prev => ({
//                         ...prev,
//                         [key]: e.target.checked
//                       }))}
//                       className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
//                     />
//                     <div className={`w-3 h-3 rounded-full bg-${color}-500`}></div>
//                     <span className="text-gray-700 group-hover:text-gray-900 font-medium">
//                       {label} ({categoryStats[key]})
//                     </span>
//                   </label>
//                 ))}
//               </div>
//             </div>

//             {/* Date Filters */}
//             <div>
//               <h3 className="text-lg font-semibold text-gray-800 mb-4">
//                 Date Range Filter
//               </h3>
//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-2">
//                     Start Date
//                   </label>
//                   <input
//                     type="date"
//                     value={dateFilter.startDate}
//                     onChange={(e) => setDateFilter(prev => ({
//                       ...prev,
//                       startDate: e.target.value
//                     }))}
//                     className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-2">
//                     End Date
//                   </label>
//                   <input
//                     type="date"
//                     value={dateFilter.endDate}
//                     onChange={(e) => setDateFilter(prev => ({
//                       ...prev,
//                       endDate: e.target.value
//                     }))}
//                     className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                   />
//                 </div>
//               </div>
//               {(dateFilter.startDate || dateFilter.endDate) && (
//                 <button
//                   onClick={() => setDateFilter({ startDate: "", endDate: "" })}
//                   className="mt-4 text-sm text-red-600 hover:text-red-800 font-medium"
//                 >
//                   Clear Date Filters
//                 </button>
//               )}
//             </div>
//           </div>
//         </div>

//         {/* Stats Overview */}
//         <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
//           <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-blue-500">
//             <div className="text-sm text-gray-600 font-medium">Total Leads</div>
//             <div className="text-3xl font-bold text-gray-800">{filteredLeads.length}</div>
//           </div>
//           <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-green-500">
//             <div className="text-sm text-gray-600 font-medium">Credique</div>
//             <div className="text-3xl font-bold text-gray-800">{categoryStats.credique}</div>
//           </div>
//           <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-purple-500">
//             <div className="text-sm text-gray-600 font-medium">Clinical Trials</div>
//             <div className="text-3xl font-bold text-gray-800">{categoryStats.clinicalTrials}</div>
//           </div>
//           <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-orange-500">
//             <div className="text-sm text-gray-600 font-medium">Wise Savings</div>
//             <div className="text-3xl font-bold text-gray-800">{categoryStats.wiseSavings}</div>
//           </div>
//         </div>

//         {/* Enhanced Charts Section */}
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
//           <TrendLineChart 
//             data={chartData}
//             title="Category-wise Lead Trends"
//             timeFrame="Last 14 Days"
//           />
//           <PerformanceBarChart 
//             data={chartData}
//             title="Daily Performance by Category"
//           />
//         </div>

//         {/* Additional Mini Charts */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
//           {/* Category Distribution Pie Chart */}
//           <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200">
//             <h3 className="text-lg font-semibold text-gray-800 mb-4">Category Distribution</h3>
//             <div className="flex justify-center items-center h-40">
//               <div className="relative">
//                 {/* Simple pie chart visualization */}
//                 <div className="w-32 h-32 rounded-full relative overflow-hidden">
//                   {(() => {
//                     const stats = getCategoryStats();
//                     const categories = ['credique', 'clinicalTrials', 'wiseSavings'].filter(cat => categoryFilter[cat]);
//                     const total = categories.reduce((sum, cat) => sum + stats[cat], 0);
                    
//                     if (total === 0) {
//                       return (
//                         <div className="w-full h-full bg-gray-200 rounded-full flex items-center justify-center">
//                           <span className="text-gray-500 text-sm">No data</span>
//                         </div>
//                       );
//                     }

//                     let currentRotation = 0;
//                     return categories.map((category, index) => {
//                       const percentage = (stats[category] / total) * 100;
//                       const rotation = currentRotation;
//                       currentRotation += percentage * 3.6; // Convert percentage to degrees
                      
//                       return (
//                         <div
//                           key={category}
//                           className="absolute inset-0 rounded-full"
//                           style={{
//                             background: `conic-gradient(
//                               ${category === 'credique' ? '#3b82f6' : category === 'clinicalTrials' ? '#10b981' : '#8b5cf6'} 
//                               ${rotation}deg ${rotation + (percentage * 3.6)}deg, 
//                               transparent ${rotation + (percentage * 3.6)}deg 360deg
//                             )`
//                           }}
//                         ></div>
//                       );
//                     });
//                   })()}
//                 </div>
//               </div>
//             </div>
//             <div className="mt-4 space-y-2">
//               {['credique', 'clinicalTrials', 'wiseSavings'].filter(cat => categoryFilter[cat]).map(category => {
//                 const stats = getCategoryStats();
//                 const total = Object.values(stats).reduce((sum, val) => sum + val, 0) - stats.other; // Exclude 'other' from total
//                 const percentage = total > 0 ? ((stats[category] / total) * 100).toFixed(1) : 0;
                
//                 return (
//                   <div key={category} className="flex justify-between items-center text-sm">
//                     <div className="flex items-center space-x-2">
//                       <div 
//                         className="w-3 h-3 rounded"
//                         style={{ 
//                           backgroundColor: category === 'credique' ? '#3b82f6' : 
//                                         category === 'clinicalTrials' ? '#10b981' : '#8b5cf6' 
//                         }}
//                       ></div>
//                       <span className="text-gray-600 capitalize">{category.replace(/([A-Z])/g, ' $1').trim()}</span>
//                     </div>
//                     <div className="text-gray-800 font-semibold">
//                       {stats[category]} ({percentage}%)
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>
//           </div>

//           {/* Weekly Performance */}
//           <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200">
//             <h3 className="text-lg font-semibold text-gray-800 mb-4">Weekly Performance</h3>
//             <div className="space-y-3">
//               {chartData.weekly.total.slice(-4).map((week, index) => {
//                 const weekIndex = chartData.weekly.total.length - 4 + index;
//                 return (
//                   <div key={index} className="flex justify-between items-center p-2 hover:bg-gray-50 rounded">
//                     <span className="text-sm text-gray-600">{week.period}</span>
//                     <div className="flex space-x-2">
//                       {['credique', 'clinicalTrials', 'wiseSavings'].filter(cat => categoryFilter[cat]).map(category => (
//                         <span 
//                           key={category}
//                           className="text-xs font-semibold px-2 py-1 rounded"
//                           style={{ 
//                             backgroundColor: category === 'credique' ? '#dbeafe' : 
//                                           category === 'clinicalTrials' ? '#d1fae5' : '#f3e8ff',
//                             color: category === 'credique' ? '#1e40af' : 
//                                   category === 'clinicalTrials' ? '#065f46' : '#6b21a8'
//                           }}
//                         >
//                           {chartData.weekly[category][weekIndex]?.count || 0}
//                         </span>
//                       ))}
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>
//           </div>

//           {/* Performance Metrics */}
//           <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200">
//             <h3 className="text-lg font-semibold text-gray-800 mb-4">Performance Metrics</h3>
//             <div className="space-y-4">
//               {['credique', 'clinicalTrials', 'wiseSavings'].filter(cat => categoryFilter[cat]).map(category => {
//                 const dailyData = chartData.daily[category];
//                 const today = dailyData[dailyData.length - 1]?.count || 0;
//                 const yesterday = dailyData[dailyData.length - 2]?.count || 0;
//                 const change = yesterday > 0 ? ((today - yesterday) / yesterday) * 100 : today > 0 ? 100 : 0;
                
//                 return (
//                   <div key={category} className="flex justify-between items-center">
//                     <span className="text-gray-600 capitalize">{category.replace(/([A-Z])/g, ' $1').trim()}</span>
//                     <div className="text-right">
//                       <div className="font-semibold text-gray-800">{today}</div>
//                       <div className={`text-xs ${change > 0 ? 'text-green-600' : change < 0 ? 'text-red-600' : 'text-gray-500'}`}>
//                         {change > 0 ? '↗' : change < 0 ? '↘' : '→'} {Math.abs(change).toFixed(1)}%
//                       </div>
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>
//           </div>
//         </div>

//         {/* Leads Table */}
//         <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200">
//           <div className="px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600">
//             <h2 className="text-xl font-bold text-white">
//               Leads Overview ({filteredLeads.length} records)
//             </h2>
//           </div>
          
//           <div className="overflow-x-auto">
//             <table className="w-full text-sm text-left text-gray-700">
//               <thead className="bg-gray-50 text-gray-700 uppercase text-xs">
//                 <tr>
//                   <th className="px-6 py-4 font-semibold">ID</th>
//                   <th className="px-6 py-4 font-semibold">Name</th>
//                   <th className="px-6 py-4 font-semibold">Email</th>
//                   <th className="px-6 py-4 font-semibold">Category</th>
//                   <th className="px-6 py-4 font-semibold">Date</th>
//                   <th className="px-6 py-4 font-semibold">Status</th>
//                   <th className="px-6 py-4 font-semibold">Actions</th>
//                 </tr>
//               </thead>
//               <tbody className="divide-y divide-gray-200">
//                 {filteredLeads.map((lead, index) => {
//                   const statusInfo = getLeadStatus(lead);
                  
//                   return (
//                     <tr 
//                       key={lead.id} 
//                       className="hover:bg-blue-50 transition-colors duration-200 cursor-pointer"
//                       onClick={() => setSelectedLead(lead)}
//                     >
//                       <td className="px-6 py-4 font-mono text-xs text-gray-500">
//                         {lead.id}
//                       </td>
//                       <td className="px-6 py-4">
//                         <div className="font-medium text-gray-900">
//                           {lead.first_name} {lead.last_name}
//                         </div>
//                       </td>
//                       <td className="px-6 py-4">
//                         <div className="text-blue-600 hover:text-blue-800 truncate max-w-[200px]">
//                           {lead.email}
//                         </div>
//                       </td>
//                       <td className="px-6 py-4">
//                         <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium
//                           ${categorizeLead(lead) === 'credique' ? 'bg-blue-100 text-blue-800' :
//                             categorizeLead(lead) === 'clinicalTrials' ? 'bg-green-100 text-green-800' :
//                             categorizeLead(lead) === 'wiseSavings' ? 'bg-purple-100 text-purple-800' :
//                             'bg-gray-100 text-gray-800'
//                           }`}>
//                           {categorizeLead(lead)}
//                         </span>
//                       </td>
//                       <td className="px-6 py-4 text-gray-600">
//                         {getLocalDate(lead.created_at)}
//                       </td>
//                       <td className="px-6 py-4">
//                         <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium
//                           ${statusInfo.color === 'green' ? 'bg-green-100 text-green-800' :
//                             statusInfo.color === 'blue' ? 'bg-blue-100 text-blue-800' :
//                             statusInfo.color === 'yellow' ? 'bg-yellow-100 text-yellow-800' :
//                             'bg-red-100 text-red-800'
//                           }`}>
//                           {statusInfo.status}
//                         </span>
//                       </td>
//                       <td className="px-6 py-4">
//                         <button
//                           onClick={(e) => {
//                             e.stopPropagation();
//                             setSelectedLead(lead);
//                           }}
//                           className="text-blue-600 hover:text-blue-800 font-medium text-sm"
//                         >
//                           View Details
//                         </button>
//                       </td>
//                     </tr>
//                   );
//                 })}
//               </tbody>
//             </table>
//           </div>

//           {filteredLeads.length === 0 && (
//             <div className="text-center py-12 text-gray-500">
//               <div className="text-6xl mb-4">📊</div>
//               <div className="text-lg font-medium">No leads found</div>
//               <div className="text-sm">Try adjusting your filters</div>
//             </div>
//           )}
//         </div>
//       </div>

//       {/* Lead Detail Modal */}
//       {selectedLead && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
//           <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
//             <div className="px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
//               <div className="flex justify-between items-center">
//                 <h3 className="text-xl font-bold">Lead Details</h3>
//                 <button
//                   onClick={() => setSelectedLead(null)}
//                   className="text-white hover:text-gray-200 text-2xl"
//                 >
//                   ×
//                 </button>
//               </div>
//             </div>
            
//             <div className="p-6">
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                 <div>
//                   <h4 className="font-semibold text-gray-800 mb-3">Personal Information</h4>
//                   <div className="space-y-2">
//                     <div><strong>Name:</strong> {selectedLead.first_name} {selectedLead.last_name}</div>
//                     <div><strong>Email:</strong> {selectedLead.email}</div>
//                     <div><strong>Phone:</strong> {selectedLead.phone}</div>
//                     <div><strong>Gender:</strong> {selectedLead.gender}</div>
//                     <div><strong>DOB:</strong> {selectedLead.date_of_birth}</div>
//                   </div>
//                 </div>
                
//                 <div>
//                   <h4 className="font-semibold text-gray-800 mb-3">Location</h4>
//                   <div className="space-y-2">
//                     <div><strong>Address:</strong> {selectedLead.address}</div>
//                     <div><strong>City:</strong> {selectedLead.city}</div>
//                     <div><strong>State:</strong> {selectedLead.state}</div>
//                     <div><strong>ZIP:</strong> {selectedLead.zip_code}</div>
//                   </div>
//                 </div>
                
//                 <div>
//                   <h4 className="font-semibold text-gray-800 mb-3">Financial Information</h4>
//                   <div className="space-y-2">
//                     <div><strong>Credit Rating:</strong> {selectedLead.credit_rating}</div>
//                     <div><strong>Property:</strong> {selectedLead.own_property}</div>
//                     <div><strong>Employment:</strong> {selectedLead.employment_status}</div>
//                     <div><strong>Annual Income:</strong> ${selectedLead.annual_income}</div>
//                     <div><strong>Debt Amount:</strong> ${selectedLead.debt_amount}</div>
//                   </div>
//                 </div>
                
//                 <div>
//                   <h4 className="font-semibold text-gray-800 mb-3">Lead Details</h4>
//                   <div className="space-y-2">
//                     <div><strong>Category:</strong> 
//                       <span className={`ml-2 inline-flex items-center px-2 py-1 rounded-full text-xs font-medium
//                         ${categorizeLead(selectedLead) === 'credique' ? 'bg-blue-100 text-blue-800' :
//                           categorizeLead(selectedLead) === 'clinicalTrials' ? 'bg-green-100 text-green-800' :
//                           categorizeLead(selectedLead) === 'wiseSavings' ? 'bg-purple-100 text-purple-800' :
//                           'bg-gray-100 text-gray-800'
//                         }`}>
//                         {categorizeLead(selectedLead)}
//                       </span>
//                     </div>
//                     <div><strong>Best Call Time:</strong> {selectedLead.best_call_time}</div>
//                     <div><strong>Timeframe:</strong> {selectedLead.timeframe}</div>
//                     <div><strong>Created:</strong> {convertToLocalTime(selectedLead.created_at)}</div>
//                     <div><strong>IP Address:</strong> {selectedLead.ip_address}</div>
//                   </div>
//                 </div>
//               </div>
              
//               <div className="mt-6 pt-6 border-t border-gray-200">
//                 <h4 className="font-semibold text-gray-800 mb-3">Technical Details</h4>
//                 <div className="bg-gray-50 rounded-lg p-4 text-xs font-mono">
//                   <div><strong>Source:</strong> {selectedLead.source}</div>
//                   <div><strong>User Agent:</strong> {selectedLead.user_agent}</div>
//                   <div><strong>Form UUID:</strong> {selectedLead.form_uuid}</div>
//                   <div><strong>Unique ID:</strong> {selectedLead.unique_identifier}</div>
//                 </div>
//               </div>
              
//               <div className="mt-6 flex justify-end space-x-3">
//                 <button
//                   onClick={() => setSelectedLead(null)}
//                   className="px-4 py-2 text-gray-600 hover:text-gray-800 font-medium"
//                 >
//                   Close
//                 </button>
//                 <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">
//                   Export Details
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

import React, { useState, useEffect } from "react";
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
import { Bar, Line, Doughnut } from 'react-chartjs-2';
import { 
  TrendingUp, Users, PieChart as PieChartIcon, Calendar, 
  Filter, ChevronDown, ChevronUp, Eye,
  Target, Zap, DollarSign, Clock, ArrowUp, ArrowDown, Minus,
  BarChart3, LineChart as LineChartIcon, Search, Download
} from 'lucide-react';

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

export default function LeadAnalyticsDashboard() {
  const [leads, setLeads] = useState([]);
  const [filteredLeads, setFilteredLeads] = useState([]);
  const [selectedLead, setSelectedLead] = useState(null);
  const [dateFilter, setDateFilter] = useState({
    startDate: "",
    endDate: ""
  });
  const [categoryFilter, setCategoryFilter] = useState({
    credique: true,
    clinicalTrials: true,
    wiseSavings: true
  });
  const [timeRange, setTimeRange] = useState("14d");
  const [expandedCharts, setExpandedCharts] = useState({
    trends: true,
    performance: true,
    distribution: true
  });
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [chartData, setChartData] = useState({
    daily: { credique: [], clinicalTrials: [], wiseSavings: [], total: [] },
    weekly: { credique: [], clinicalTrials: [], wiseSavings: [], total: [] },
    monthly: { credique: [], clinicalTrials: [], wiseSavings: [], total: [] }
  });

  const API_BASE = "https://v13606bqil.execute-api.us-west-2.amazonaws.com/dev"

  useEffect(() => {
    fetchLeads();
  }, []);

  const fetchLeads = async () => {
    try {
      setLoading(true);
      setError(null);
      // const response = await fetch(`http://localhost:3001/cred-leads`);
      const response = await fetch(`${API_BASE}/cred-leads`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      
      if (data && data.data) {
        setLeads(data.data);
        setFilteredLeads(data.data);
      } else {
        setLeads([]);
        setFilteredLeads([]);
      }
    } catch (err) {
      console.error("Error fetching leads:", err);
      setError("Failed to load leads. Please try again later.");
      setLeads([]);
      setFilteredLeads([]);
    } finally {
      setLoading(false);
    }
  };

  const categorizeLead = (lead) => {
    const source = lead.source || "";
    if (source.includes("crdtrack.com")) return "credique";
    if (source.includes("2CTPL/")) return "clinicalTrials";
    if (source.includes("2CTPL1/")) return "wiseSavings";
    return "other";
  };

  const getCategoryStats = () => {
    const stats = {
      credique: 0,
      clinicalTrials: 0,
      wiseSavings: 0,
      other: 0,
      total: filteredLeads.length
    };

    filteredLeads.forEach(lead => {
      const category = categorizeLead(lead);
      stats[category]++;
    });

    return stats;
  };

  useEffect(() => {
    let filtered = leads.filter(lead => {
      const category = categorizeLead(lead);
      const matchesCategory = categoryFilter[category] || (category === "other" && 
        (categoryFilter.credique || categoryFilter.clinicalTrials || categoryFilter.wiseSavings));
      
      const matchesSearch = searchTerm === "" || 
        (lead.first_name && lead.first_name.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (lead.last_name && lead.last_name.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (lead.email && lead.email.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (lead.phone && lead.phone.includes(searchTerm));

      return matchesCategory && matchesSearch;
    });

    if (dateFilter.startDate || dateFilter.endDate) {
      filtered = filterLeadsByDate(filtered, dateFilter.startDate, dateFilter.endDate);
    }

    setFilteredLeads(filtered);
    setCurrentPage(1);
    updateChartData(filtered);
  }, [leads, categoryFilter, dateFilter, timeRange, searchTerm]);

  const updateChartData = (leads) => {
    const dailyData = calculateCategoryDailyCounts(leads);
    setChartData({
      daily: dailyData,
      weekly: { credique: [], clinicalTrials: [], wiseSavings: [], total: [] },
      monthly: { credique: [], clinicalTrials: [], wiseSavings: [], total: [] }
    });
  };

  const calculateCategoryDailyCounts = (leads) => {
    const categories = ['credique', 'clinicalTrials', 'wiseSavings', 'total'];
    const result = { credique: [], clinicalTrials: [], wiseSavings: [], total: [] };
    
    const days = timeRange === "7d" ? 7 : timeRange === "14d" ? 14 : timeRange === "30d" ? 30 : 90;
    const lastDays = Array.from({ length: days }, (_, i) => {
      const date = new Date();
      date.setDate(date.getDate() - (days - 1 - i));
      return date.toISOString().split('T')[0];
    });

    lastDays.forEach(date => {
      const dayLeads = leads.filter(lead => getLocalDate(lead.created_at) === date);
      
      categories.forEach(category => {
        let count;
        if (category === 'total') {
          count = dayLeads.length;
        } else {
          count = dayLeads.filter(lead => categorizeLead(lead) === category).length;
        }
        
        result[category].push({ 
          date, 
          count,
          name: formatChartDate(date),
          displayDate: formatChartDate(date)
        });
      });
    });

    return result;
  };

  const getLocalDate = (utcDateString) => {
    if (!utcDateString) return "N/A";
    try {
      const date = new Date(utcDateString);
      if (isNaN(date.getTime())) return utcDateString;
      return date.toISOString().split('T')[0];
    } catch (error) {
      return utcDateString;
    }
  };

  const filterLeadsByDate = (leads, startDate, endDate) => {
    if (!startDate && !endDate) return leads;
    return leads.filter(lead => {
      const leadDate = getLocalDate(lead.created_at);
      return (!startDate || leadDate >= startDate) && (!endDate || leadDate <= endDate);
    });
  };

  const formatChartDate = (dateString) => {
    const date = new Date(dateString + 'T00:00:00');
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const formatDisplayDate = (dateString) => {
    try {
      const date = new Date(dateString + 'T00:00:00');
      return date.toLocaleDateString('en-US', {
        weekday: 'short',
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
    } catch (error) {
      return dateString;
    }
  };

  const getLeadStatus = (lead) => {
    if (!lead.created_at) {
      return { status: "Unknown", color: "gray" };
    }
    
    const created = new Date(lead.created_at);
    const now = new Date();
    const hoursDiff = (now - created) / (1000 * 60 * 60);
    
    if (hoursDiff < 24) {
      return { status: "New", color: "green" };
    } else if (hoursDiff < 72) {
      return { status: "Recent", color: "blue" };
    } else if (hoursDiff < 168) {
      return { status: "Active", color: "yellow" };
    } else {
      return { status: "Stale", color: "red" };
    }
  };

  const CHART_COLORS = {
    credique: '#3b82f6',
    clinicalTrials: '#10b981', 
    wiseSavings: '#8b5cf6',
    total: '#6b7280'
  };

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
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        titleColor: '#1f2937',
        bodyColor: '#374151',
        borderColor: '#e5e7eb',
        borderWidth: 1,
        cornerRadius: 8,
        padding: 12,
      },
    },
    interaction: {
      mode: 'nearest',
      axis: 'x',
      intersect: false,
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: '#6b7280',
        }
      },
      y: {
        grid: {
          color: '#f3f4f6',
        },
        ticks: {
          color: '#6b7280',
        },
        beginAtZero: true,
      },
    },
  };

  // Loading Component
  const LoadingSpinner = () => (
    <div className="flex justify-center items-center py-12">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
    </div>
  );

  // Error Component
  const ErrorMessage = () => (
    <div className="bg-red-50 border border-red-200 rounded-2xl p-6 text-center">
      <div className="text-red-600 text-lg font-semibold mb-2">Error Loading Data</div>
      <div className="text-red-500 mb-4">{error}</div>
      <button
        onClick={fetchLeads}
        className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
      >
        Retry
      </button>
    </div>
  );

  // Filters Section Component
  const FiltersSection = () => {
    const categoryStats = getCategoryStats();

    return (
      <div className="bg-white rounded-2xl shadow-xl p-6 mb-8 border border-gray-200">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
              <Filter className="w-5 h-5 mr-2" />
              Category Filters
            </h3>
            <div className="space-y-3">
              {[
                { key: 'credique', label: 'Credique', color: 'blue' },
                { key: 'clinicalTrials', label: 'Clinical Trials', color: 'green' },
                { key: 'wiseSavings', label: 'Wise Savings', color: 'purple' }
              ].map(({ key, label, color }) => (
                <label key={key} className="flex items-center space-x-3 cursor-pointer group p-2 rounded-lg hover:bg-gray-50 transition-colors">
                  <input
                    type="checkbox"
                    checked={categoryFilter[key]}
                    onChange={(e) => setCategoryFilter(prev => ({
                      ...prev,
                      [key]: e.target.checked
                    }))}
                    className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                  />
                  <div className={`w-3 h-3 rounded-full bg-${color}-500`}></div>
                  <span className="text-gray-700 group-hover:text-gray-900 font-medium flex-1">
                    {label}
                  </span>
                  <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-sm font-medium">
                    {categoryStats[key]}
                  </span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
              <Calendar className="w-5 h-5 mr-2" />
              Date Range Filter
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Start Date
                </label>
                <input
                  type="date"
                  value={dateFilter.startDate}
                  onChange={(e) => setDateFilter(prev => ({
                    ...prev,
                    startDate: e.target.value
                  }))}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  End Date
                </label>
                <input
                  type="date"
                  value={dateFilter.endDate}
                  onChange={(e) => setDateFilter(prev => ({
                    ...prev,
                    endDate: e.target.value
                  }))}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
            {(dateFilter.startDate || dateFilter.endDate) && (
              <button
                onClick={() => setDateFilter({ startDate: "", endDate: "" })}
                className="mt-4 text-sm text-red-600 hover:text-red-800 font-medium flex items-center"
              >
                <Filter className="w-4 h-4 mr-1" />
                Clear Date Filters
              </button>
            )}
          </div>
        </div>
      </div>
    );
  };

  // Performance Metrics Component
  const PerformanceMetrics = () => {
    const calculateMetrics = () => {
      const dailyData = chartData.daily;
      
      return ['credique', 'clinicalTrials', 'wiseSavings'].map(category => {
        const categoryData = dailyData[category];
        
        if (!categoryData || categoryData.length < 2) {
          return {
            category,
            today: 0,
            yesterday: 0,
            change: 0,
            trend: 'neutral'
          };
        }

        const todayData = categoryData[categoryData.length - 1];
        const yesterdayData = categoryData[categoryData.length - 2];
        
        const today = todayData?.count || 0;
        const yesterday = yesterdayData?.count || 0;
        
        let change = 0;
        if (yesterday > 0) {
          change = ((today - yesterday) / yesterday) * 100;
        } else if (today > 0) {
          change = 100;
        }
        
        return {
          category,
          today,
          yesterday,
          change: Math.round(change * 10) / 10,
          trend: change > 0 ? 'up' : change < 0 ? 'down' : 'neutral'
        };
      });
    };

    const metrics = calculateMetrics();

    const getTrendIcon = (trend) => {
      switch (trend) {
        case 'up': return <ArrowUp className="w-4 h-4 text-green-500" />;
        case 'down': return <ArrowDown className="w-4 h-4 text-red-500" />;
        default: return <Minus className="w-4 h-4 text-gray-500" />;
      }
    };

    const getCategoryIcon = (category) => {
      switch (category) {
        case 'credique': return <Target className="w-6 h-6 text-blue-600" />;
        case 'clinicalTrials': return <Zap className="w-6 h-6 text-green-600" />;
        case 'wiseSavings': return <DollarSign className="w-6 h-6 text-purple-600" />;
        default: return <Users className="w-6 h-6 text-gray-600" />;
      }
    };

    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {metrics.map((metric) => (
          <div key={metric.category} className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 hover:shadow-xl transition-all duration-300 hover:scale-[1.02]">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-xl ${
                metric.category === 'credique' ? 'bg-blue-100' :
                metric.category === 'clinicalTrials' ? 'bg-green-100' : 'bg-purple-100'
              }`}>
                {getCategoryIcon(metric.category)}
              </div>
              <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${
                metric.trend === 'up' ? 'bg-green-100 text-green-800' :
                metric.trend === 'down' ? 'bg-red-100 text-red-800' : 'bg-gray-100 text-gray-800'
              }`}>
                {getTrendIcon(metric.trend)}
                <span>{metric.change}%</span>
              </div>
            </div>
            
            <div className="space-y-1">
              <div className="text-2xl font-bold text-gray-800">{metric.today}</div>
              <div className="text-sm text-gray-600 capitalize">
                {metric.category.replace(/([A-Z])/g, ' $1').trim()} Today
              </div>
            </div>
            
            <div className="mt-3 text-xs text-gray-500">
              Yesterday: {metric.yesterday} leads
            </div>
          </div>
        ))}
      </div>
    );
  };

  // Trend Chart Component
  const TrendChart = () => {
    const data = {
      labels: chartData.daily.total.map(item => item.name),
      datasets: [
        {
          label: 'Credique',
          data: chartData.daily.credique.map(item => item.count),
          borderColor: CHART_COLORS.credique,
          backgroundColor: CHART_COLORS.credique + '20',
          tension: 0.4,
          fill: true,
          pointBackgroundColor: CHART_COLORS.credique,
          pointBorderColor: '#ffffff',
          pointBorderWidth: 2,
          pointRadius: 4,
          pointHoverRadius: 6,
        },
        {
          label: 'Clinical Trials',
          data: chartData.daily.clinicalTrials.map(item => item.count),
          borderColor: CHART_COLORS.clinicalTrials,
          backgroundColor: CHART_COLORS.clinicalTrials + '20',
          tension: 0.4,
          fill: true,
          borderDash: [5, 5],
          pointBackgroundColor: CHART_COLORS.clinicalTrials,
          pointBorderColor: '#ffffff',
          pointBorderWidth: 2,
          pointRadius: 4,
          pointHoverRadius: 6,
        },
        {
          label: 'Wise Savings',
          data: chartData.daily.wiseSavings.map(item => item.count),
          borderColor: CHART_COLORS.wiseSavings,
          backgroundColor: CHART_COLORS.wiseSavings + '20',
          tension: 0.4,
          fill: true,
          pointBackgroundColor: CHART_COLORS.wiseSavings,
          pointBorderColor: '#ffffff',
          pointBorderWidth: 2,
          pointRadius: 4,
          pointHoverRadius: 6,
        },
      ],
    };

    return (
      <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <LineChartIcon className="w-6 h-6 text-blue-600" />
              <h3 className="text-xl font-bold text-gray-800">Lead Trends</h3>
            </div>
            <div className="flex items-center space-x-2">
              <select 
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="7d">Last 7 Days</option>
                <option value="14d">Last 14 Days</option>
                <option value="30d">Last 30 Days</option>
                <option value="90d">Last 90 Days</option>
              </select>
              <button 
                onClick={() => setExpandedCharts(prev => ({ ...prev, trends: !prev.trends }))}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                {expandedCharts.trends ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>
        
        {expandedCharts.trends && (
          <div className="p-6" style={{ height: '400px' }}>
            <Line data={data} options={chartOptions} />
          </div>
        )}
      </div>
    );
  };

  // Performance Chart Component
  const PerformanceChart = () => {
    const data = {
      labels: chartData.daily.total.map(item => item.name),
      datasets: [
        {
          label: 'Credique',
          data: chartData.daily.credique.map(item => item.count),
          backgroundColor: CHART_COLORS.credique,
          borderRadius: 4,
        },
        {
          label: 'Clinical Trials',
          data: chartData.daily.clinicalTrials.map(item => item.count),
          backgroundColor: CHART_COLORS.clinicalTrials,
          borderRadius: 4,
        },
        {
          label: 'Wise Savings',
          data: chartData.daily.wiseSavings.map(item => item.count),
          backgroundColor: CHART_COLORS.wiseSavings,
          borderRadius: 4,
        },
      ],
    };

    const barChartOptions = {
      ...chartOptions,
      scales: {
        ...chartOptions.scales,
        x: {
          ...chartOptions.scales.x,
          stacked: true,
        },
        y: {
          ...chartOptions.scales.y,
          stacked: true,
        },
      },
    };

    return (
      <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <BarChart3 className="w-6 h-6 text-green-600" />
              <h3 className="text-xl font-bold text-gray-800">Daily Performance</h3>
            </div>
            <button 
              onClick={() => setExpandedCharts(prev => ({ ...prev, performance: !prev.performance }))}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              {expandedCharts.performance ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
          </div>
        </div>
        
        {expandedCharts.performance && (
          <div className="p-6" style={{ height: '400px' }}>
            <Bar data={data} options={barChartOptions} />
          </div>
        )}
      </div>
    );
  };

  // Distribution Chart Component
  const DistributionChart = () => {
    const categoryStats = getCategoryStats();
    const data = {
      labels: ['Credique', 'Clinical Trials', 'Wise Savings'],
      datasets: [
        {
          data: [categoryStats.credique, categoryStats.clinicalTrials, categoryStats.wiseSavings],
          backgroundColor: [CHART_COLORS.credique, CHART_COLORS.clinicalTrials, CHART_COLORS.wiseSavings],
          borderColor: '#ffffff',
          borderWidth: 3,
          hoverOffset: 15,
        },
      ],
    };

    const pieOptions = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom',
        },
        tooltip: {
          callbacks: {
            label: function(context) {
              const label = context.label || '';
              const value = context.raw || 0;
              const total = context.dataset.data.reduce((a, b) => a + b, 0);
              const percentage = ((value / total) * 100).toFixed(1);
              return `${label}: ${value} (${percentage}%)`;
            }
          }
        },
      },
      cutout: '50%',
    };

    return (
      <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <PieChartIcon className="w-6 h-6 text-purple-600" />
              <h3 className="text-xl font-bold text-gray-800">Category Distribution</h3>
            </div>
            <button 
              onClick={() => setExpandedCharts(prev => ({ ...prev, distribution: !prev.distribution }))}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              {expandedCharts.distribution ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
          </div>
        </div>
        
        {expandedCharts.distribution && (
          <div className="p-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
              <div style={{ height: '300px' }}>
                <Doughnut data={data} options={pieOptions} />
              </div>
              
              <div className="space-y-4">
                {data.labels.map((label, index) => {
                  const value = data.datasets[0].data[index];
                  const total = data.datasets[0].data.reduce((a, b) => a + b, 0);
                  const percentage = total > 0 ? ((value / total) * 100).toFixed(1) : '0';
                  
                  return (
                    <div key={label} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div 
                          className="w-4 h-4 rounded"
                          style={{ backgroundColor: data.datasets[0].backgroundColor[index] }}
                        ></div>
                        <span className="font-medium text-gray-700">{label}</span>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-gray-800 text-lg">{value}</div>
                        <div className="text-sm text-gray-500">
                          {percentage}%
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  // Table Section Component
  const TableSection = () => {
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentLeads = filteredLeads.slice(indexOfFirstItem, indexOfLastItem);
    const totalPages = Math.ceil(filteredLeads.length / itemsPerPage);

    const handleItemsPerPageChange = (e) => {
      setItemsPerPage(Number(e.target.value));
      setCurrentPage(1);
    };

    const exportToCSV = () => {
      const headers = ['ID', 'First Name', 'Last Name', 'Email', 'Phone', 'Category', 'Date', 'Status', 'Credit Rating', 'Annual Income', 'Debt Amount'];
      const csvData = filteredLeads.map(lead => [
        lead.id,
        lead.first_name || 'N/A',
        lead.last_name || 'N/A',
        lead.email || 'N/A',
        lead.phone || 'N/A',
        categorizeLead(lead),
        getLocalDate(lead.created_at),
        getLeadStatus(lead).status,
        lead.credit_rating || 'N/A',
        lead.annual_income ? `$${lead.annual_income}` : 'N/A',
        lead.debt_amount ? `$${lead.debt_amount}` : 'N/A'
      ]);

      const csvContent = [
        headers.join(','),
        ...csvData.map(row => row.join(','))
      ].join('\n');

      const blob = new Blob([csvContent], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `leads-${new Date().toISOString().split('T')[0]}.csv`;
      a.click();
      window.URL.revokeObjectURL(url);
    };

    if (loading) return <LoadingSpinner />;
    if (error) return <ErrorMessage />;

    return (
      <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-gray-800">Leads Overview</h2>
              <p className="text-gray-600 text-sm">
                Showing {indexOfFirstItem + 1}-{Math.min(indexOfLastItem, filteredLeads.length)} of {filteredLeads.length} leads
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search leads..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full sm:w-64"
                />
              </div>
              
              <button
                onClick={exportToCSV}
                className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Export CSV</span>
              </button>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">ID</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Name</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Contact</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Category</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Date</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Financial Info</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {currentLeads.map((lead) => {
                const statusInfo = getLeadStatus(lead);
                const category = categorizeLead(lead);
                
                return (
                  <tr 
                    key={lead.id} 
                    className="hover:bg-blue-50 transition-colors duration-150 cursor-pointer"
                    onClick={() => setSelectedLead(lead)}
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-mono text-gray-500">#{lead.id}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-3">
                        <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                          <span className="text-sm font-medium text-blue-600">
                            {(lead.first_name?.[0] || 'U')}{(lead.last_name?.[0] || 'N')}
                          </span>
                        </div>
                        <div>
                          <div className="text-sm font-medium text-gray-900">
                            {lead.first_name || 'Unknown'} {lead.last_name || 'User'}
                          </div>
                          <div className="text-sm text-gray-500 capitalize">
                            {(lead.employment_status || 'Not specified')?.toLowerCase()}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{lead.email || 'N/A'}</div>
                      <div className="text-sm text-gray-500">{lead.phone || 'N/A'}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium
                        ${category === 'credique' ? 'bg-blue-100 text-blue-800' :
                          category === 'clinicalTrials' ? 'bg-green-100 text-green-800' :
                          category === 'wiseSavings' ? 'bg-purple-100 text-purple-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                        {category}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        {formatDisplayDate(getLocalDate(lead.created_at))}
                      </div>
                      <div className="text-sm text-gray-500">
                        {lead.created_at ? new Date(lead.created_at).toLocaleTimeString('en-US', { 
                          hour: '2-digit', 
                          minute: '2-digit',
                          hour12: false 
                        }) : 'N/A'}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium
                        ${statusInfo.color === 'green' ? 'bg-green-100 text-green-800' :
                          statusInfo.color === 'blue' ? 'bg-blue-100 text-blue-800' :
                          statusInfo.color === 'yellow' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-red-100 text-red-800'
                        }`}>
                        {statusInfo.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        <div>Credit: {lead.credit_rating || 'N/A'}</div>
                        <div>Income: {lead.annual_income ? `$${lead.annual_income.toLocaleString()}` : 'N/A'}</div>
                        <div>Debt: {lead.debt_amount ? `$${lead.debt_amount.toLocaleString()}` : 'N/A'}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedLead(lead);
                        }}
                        className="text-blue-600 hover:text-blue-900 flex items-center space-x-1"
                      >
                        <Eye className="w-4 h-4" />
                        <span>View</span>
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {filteredLeads.length === 0 && !loading && (
            <div className="text-center py-12">
              <div className="text-gray-400 text-6xl mb-4">📊</div>
              <div className="text-lg font-medium text-gray-600">No leads found</div>
              <div className="text-sm text-gray-500 mt-1">Try adjusting your search or filters</div>
            </div>
          )}
        </div>

        {filteredLeads.length > 0 && (
          <div className="px-6 py-4 border-t border-gray-200">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-700">Show</span>
                <select
                  value={itemsPerPage}
                  onChange={handleItemsPerPageChange}
                  className="border border-gray-300 rounded-md px-3 py-1 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="10">10</option>
                  <option value="25">25</option>
                  <option value="50">50</option>
                  <option value="100">100</option>
                </select>
                <span className="text-sm text-gray-700">entries</span>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="px-3 py-1 border border-gray-300 rounded-md text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                >
                  Previous
                </button>
                
                <div className="flex items-center space-x-1">
                  {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                    const page = currentPage <= 3 ? i + 1 : 
                                currentPage >= totalPages - 2 ? totalPages - 4 + i : 
                                currentPage - 2 + i;
                    return page > 0 && page <= totalPages ? (
                      <button
                        key={page}
                        onClick={() => setCurrentPage(page)}
                        className={`w-8 h-8 rounded-md text-sm font-medium ${
                          currentPage === page
                            ? 'bg-blue-600 text-white'
                            : 'text-gray-700 hover:bg-gray-100'
                        }`}
                      >
                        {page}
                      </button>
                    ) : null;
                  })}
                </div>

                <button
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="px-3 py-1 border border-gray-300 rounded-md text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  // Lead Detail Modal Component
  const LeadDetailModal = () => {
    if (!selectedLead) return null;

    const category = categorizeLead(selectedLead);
    const statusInfo = getLeadStatus(selectedLead);

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
          <div className="px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-bold">Lead Details</h3>
              <button
                onClick={() => setSelectedLead(null)}
                className="text-white hover:text-gray-200 text-2xl"
              >
                ×
              </button>
            </div>
          </div>
          
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-gray-800 mb-3">Personal Information</h4>
                <div className="space-y-2">
                  <div><strong>Name:</strong> {selectedLead.first_name || 'N/A'} {selectedLead.last_name || 'N/A'}</div>
                  <div><strong>Email:</strong> {selectedLead.email || 'N/A'}</div>
                  <div><strong>Phone:</strong> {selectedLead.phone || 'N/A'}</div>
                  <div><strong>Employment:</strong> {selectedLead.employment_status || 'N/A'}</div>
                  <div><strong>Property:</strong> {selectedLead.own_property || 'N/A'}</div>
                  <div><strong>Best Call Time:</strong> {selectedLead.best_call_time || 'N/A'}</div>
                  <div><strong>Timeframe:</strong> {selectedLead.timeframe || 'N/A'}</div>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-800 mb-3">Location</h4>
                <div className="space-y-2">
                  <div><strong>Address:</strong> {selectedLead.address || 'N/A'}</div>
                  <div><strong>City:</strong> {selectedLead.city || 'N/A'}</div>
                  <div><strong>State:</strong> {selectedLead.state || 'N/A'}</div>
                  <div><strong>ZIP:</strong> {selectedLead.zip_code || 'N/A'}</div>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-800 mb-3">Financial Information</h4>
                <div className="space-y-2">
                  <div><strong>Credit Rating:</strong> {selectedLead.credit_rating || 'N/A'}</div>
                  <div><strong>Annual Income:</strong> {selectedLead.annual_income ? `$${selectedLead.annual_income.toLocaleString()}` : 'N/A'}</div>
                  <div><strong>Debt Amount:</strong> {selectedLead.debt_amount ? `$${selectedLead.debt_amount.toLocaleString()}` : 'N/A'}</div>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-800 mb-3">Lead Details</h4>
                <div className="space-y-2">
                  <div><strong>Category:</strong> 
                    <span className={`ml-2 inline-flex items-center px-2 py-1 rounded-full text-xs font-medium
                      ${category === 'credique' ? 'bg-blue-100 text-blue-800' :
                        category === 'clinicalTrials' ? 'bg-green-100 text-green-800' :
                        category === 'wiseSavings' ? 'bg-purple-100 text-purple-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                      {category}
                    </span>
                  </div>
                  <div><strong>Status:</strong>
                    <span className={`ml-2 inline-flex items-center px-2 py-1 rounded-full text-xs font-medium
                      ${statusInfo.color === 'green' ? 'bg-green-100 text-green-800' :
                        statusInfo.color === 'blue' ? 'bg-blue-100 text-blue-800' :
                        statusInfo.color === 'yellow' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                      {statusInfo.status}
                    </span>
                  </div>
                  <div><strong>Created:</strong> {formatDisplayDate(getLocalDate(selectedLead.created_at))}</div>
                  <div><strong>Time:</strong> {selectedLead.created_at ? new Date(selectedLead.created_at).toLocaleTimeString() : 'N/A'}</div>
                  <div><strong>Source:</strong> {selectedLead.source || 'N/A'}</div>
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
              <button 
                onClick={() => {
                  alert(`Contacting ${selectedLead.first_name || 'lead'} at ${selectedLead.phone || 'phone number not available'}`);
                }}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
              >
                Contact Lead
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const categoryStats = getCategoryStats();

  if (loading && leads.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-4 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <div className="text-xl font-semibold text-gray-700">Loading Lead Analytics...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
            Lead Analytics Dashboard
          </h1>
          <p className="text-gray-600 text-lg">
            Real-time insights and performance tracking across all lead sources
          </p>
        </div>

        {error && <ErrorMessage />}

        <FiltersSection />
        <PerformanceMetrics />

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 mb-8">
          <TrendChart />
          <PerformanceChart />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <div className="lg:col-span-1">
            <DistributionChart />
          </div>
          
          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center space-x-3 mb-4">
                <Users className="w-8 h-8 text-blue-600" />
                <h3 className="text-lg font-semibold text-gray-800">Total Leads</h3>
              </div>
              <div className="text-3xl font-bold text-gray-800 mb-2">{categoryStats.total}</div>
              <div className="text-sm text-gray-600">Across all categories</div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center space-x-3 mb-4">
                <Calendar className="w-8 h-8 text-green-600" />
                <h3 className="text-lg font-semibold text-gray-800">Active Period</h3>
              </div>
              <div className="text-3xl font-bold text-gray-800 mb-2">
                {timeRange === '7d' ? '7 Days' : timeRange === '14d' ? '14 Days' : timeRange === '30d' ? '30 Days' : '90 Days'}
              </div>
              <div className="text-sm text-gray-600">Current view range</div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center space-x-3 mb-4">
                <Filter className="w-8 h-8 text-purple-600" />
                <h3 className="text-lg font-semibold text-gray-800">Categories Active</h3>
              </div>
              <div className="text-3xl font-bold text-gray-800 mb-2">
                {Object.values(categoryFilter).filter(Boolean).length}
              </div>
              <div className="text-sm text-gray-600">Of 3 total categories</div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center space-x-3 mb-4">
                <Clock className="w-8 h-8 text-orange-600" />
                <h3 className="text-lg font-semibold text-gray-800">Avg. Daily</h3>
              </div>
              <div className="text-3xl font-bold text-gray-800 mb-2">
                {chartData.daily.total.length > 0 
                  ? Math.round(chartData.daily.total.reduce((sum, day) => sum + day.count, 0) / chartData.daily.total.length)
                  : 0
                }
              </div>
              <div className="text-sm text-gray-600">Leads per day</div>
            </div>
          </div>
        </div>

        <TableSection />
        <LeadDetailModal />
      </div>
    </div>
  );
}