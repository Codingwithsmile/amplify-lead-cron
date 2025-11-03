// // import React, { useState } from "react";
// // import axios from "axios";

// // function App() {
// //   const [status, setStatus] = useState("");
// //   const [loading, setLoading] = useState(false);
// //   const [lastSent, setLastSent] = useState(null);

// //   const handleSendLeads = async () => {
// //     setLoading(true);
// //     setStatus("Sending leads...");
    
// //     try {
// //       const response = await axios.post("/api/send-leads");
// //       setStatus(`✅ Success! Sent ${response.data.sent} leads successfully`);
// //       setLastSent(new Date().toLocaleString());
// //     } catch (error) {
// //       setStatus(`❌ Error: ${error.response?.data?.error || error.message}`);
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   const handleTestConnection = async () => {
// //     try {
// //       setStatus("Testing connection...");
// //       const response = await axios.get("/api");
// //       setStatus(`✅ Backend connected: ${response.data.status}`);
// //     } catch (error) {
// //       setStatus(`❌ Backend connection failed: ${error.message}`);
// //     }
// //   };

// //   return (
// //     <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
// //       <div className="max-w-2xl mx-auto">
// //         <div className="bg-white rounded-2xl shadow-xl p-8">
// //           {/* Header */}
// //           <div className="text-center mb-8">
// //             <h1 className="text-3xl font-bold text-gray-900 mb-2">
// //               Lead Sender Dashboard
// //             </h1>
// //             <p className="text-gray-600">
// //               Automatically send 500 leads that are 7 days old to your endpoint
// //             </p>
// //             <div className="mt-4 p-4 bg-blue-50 rounded-lg">
// //               <p className="text-sm text-blue-800">
// //                 ⏰ <strong>Cron Schedule:</strong> Daily at 11:00 AM EST
// //               </p>
// //             </div>
// //           </div>

// //           {/* Stats */}
// //           <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
// //             <div className="bg-gray-50 p-4 rounded-lg text-center">
// //               <div className="text-2xl font-bold text-gray-900">500</div>
// //               <div className="text-sm text-gray-600">Leads per batch</div>
// //             </div>
// //             <div className="bg-gray-50 p-4 rounded-lg text-center">
// //               <div className="text-2xl font-bold text-gray-900">7 days</div>
// //               <div className="text-sm text-gray-600">Lead age</div>
// //             </div>
// //           </div>

// //           {/* Last Sent Info */}
// //           {lastSent && (
// //             <div className="mb-6 p-4 bg-green-50 rounded-lg">
// //               <p className="text-green-800 text-sm">
// //                 <strong>Last successful send:</strong> {lastSent}
// //               </p>
// //             </div>
// //           )}

// //           {/* Action Buttons */}
// //           <div className="flex flex-col sm:flex-row gap-4 mb-6">
// //             <button
// //               onClick={handleSendLeads}
// //               disabled={loading}
// //               className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition duration-200 flex items-center justify-center gap-2"
// //             >
// //               {loading ? (
// //                 <>
// //                   <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
// //                   Sending...
// //                 </>
// //               ) : (
// //                 <>
// //                   <span>🚀</span>
// //                   Send Leads Now
// //                 </>
// //               )}
// //             </button>
            
// //             <button
// //               onClick={handleTestConnection}
// //               className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition duration-200 flex items-center justify-center gap-2"
// //             >
// //               <span>🔗</span>
// //               Test Connection
// //             </button>
// //           </div>

// //           {/* Status Display */}
// //           <div className="bg-gray-50 rounded-lg p-4">
// //             <h3 className="font-semibold text-gray-900 mb-2">Status:</h3>
// //             <div className={`p-3 rounded ${
// //               status.includes("✅") ? "bg-green-100 text-green-800" :
// //               status.includes("❌") ? "bg-red-100 text-red-800" :
// //               "bg-blue-100 text-blue-800"
// //             }`}>
// //               {status || "Ready to send leads..."}
// //             </div>
// //           </div>

// //           {/* Info Panel */}
// //           <div className="mt-8 p-6 bg-blue-50 rounded-lg">
// //             <h3 className="font-semibold text-blue-900 mb-3">How it works:</h3>
// //             <ul className="text-sm text-blue-800 space-y-2">
// //               <li>• Automatically runs daily at 11:00 AM EST</li>
// //               <li>• Fetches exactly 500 leads created 7 days ago</li>
// //               <li>• Sends leads to your configured endpoint</li>
// //               <li>• Manual trigger available anytime</li>
// //             </ul>
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// // export default App;

// import React, { useState } from 'react';
// import LoginForm from './components/LoginForm';
// import Dashboard from './pages/Dashboard';

// export default function App() {
//   const [user, setUser] = useState(null);

//   return <div>{user ? <Dashboard /> : <LoginForm onLogin={setUser} />}</div>;
// }

// import React, { useState } from "react";
// import LoginForm from "./components/LoginForm";
// import Dashboard from "./pages/Dashboard";

// export default function App() {
//   const [user, setUser] = useState(null);

//   return (
//     <div>
//       {user ? <Dashboard user={user} /> : <LoginForm onLogin={setUser} />}
//     </div>
//   );
// }


// import React, { useState, useEffect } from 'react';
// import LoginForm from './components/LoginForm';
// import Dashboard from './pages/Dashboard';

// function App() {
//   const [user, setUser] = useState(null);
//   const [isLoading, setIsLoading] = useState(true);

//   // Check for existing session on app load
//   useEffect(() => {
//     const savedUser = localStorage.getItem('leadmaster_user');
//     if (savedUser) {
//       try {
//         setUser(JSON.parse(savedUser));
//       } catch (error) {
//         console.error('Error parsing saved user data:', error);
//         localStorage.removeItem('leadmaster_user');
//       }
//     }
//     setIsLoading(false);
//   }, []);

//   const handleLogin = (userData) => {
//     setUser(userData);
//     // Save user data to localStorage for persistence
//     localStorage.setItem('leadmaster_user', JSON.stringify(userData));
//   };

//   const handleLogout = () => {
//     setUser(null);
//     // Clear saved user data
//     localStorage.removeItem('leadmaster_user');
//     // Optional: Clear any other stored data
//     localStorage.removeItem('leadmaster_selected_menu');
//   };

//   // Show loading spinner while checking authentication
//   if (isLoading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50">
//         <div className="text-center">
//           <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
//           <p className="text-gray-600">Loading...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="App">
//       {user ? (
//         <Dashboard user={user} onLogout={handleLogout} />
//       ) : (
//         <LoginForm onLogin={handleLogin} />
//       )}
//     </div>
//   );
// }

// export default App;

import React, { useState, useEffect } from "react";
import LoginForm from "./components/LoginForm";
import Dashboard from "./pages/Dashboard";

function App() {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check for existing session on app load
  useEffect(() => {
    const savedUser = localStorage.getItem('leadmaster_user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (error) {
        console.error('Error parsing saved user data:', error);
        localStorage.removeItem('leadmaster_user');
      }
    }
    setIsLoading(false);
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('leadmaster_user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('leadmaster_user');
    localStorage.removeItem('leadmaster_selected_menu');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="App">
      {user ? (
        <Dashboard user={user} onLogout={handleLogout} /> 
      ) : (
        <LoginForm onLogin={handleLogin} />
      )}
    </div>
  );
}

export default App;