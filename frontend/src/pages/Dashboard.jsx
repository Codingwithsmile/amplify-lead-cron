// import React, { useState } from "react";
// import Sidebar from "../components/sidebar";
// import App from "../App";
// import HealthliftLeads from "../components/HealthliftLeads";
// import SendAgedLeads from "../components/SendAgedLeads";

// export default function Dashboard() {
//   const [selectedMenu, setSelectedMenu] = useState("px");
//   const [showLeadSender, setShowLeadSender] = useState(false);

//   const renderContent = () => {
//     switch (selectedMenu) {
//       case "px":
//         return (
//           <div>
//             <h2 className="text-xl font-bold mb-4">Aged Leads Sent to PX</h2>

//             {/* Button to open modal */}
//             {/* <button
//               onClick={() => setShowLeadSender(true)}
//               className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
//             > */}
//               <SendAgedLeads />

//             {/* </button> */}

//             {/* Modal */}
//             {/* {showLeadSender && (
//               <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
//                 <div className="bg-white w-full max-w-4xl rounded-2xl shadow-xl p-6 relative"> */}
//                   {/* Close button
//                   <button
//                     onClick={() => setShowLeadSender(false)}
//                     className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 text-2xl font-bold"
//                   >
//                     &times;
//                   </button> */}

//                   {/* Render App.jsx inside modal */}
//                   {/* <App /> */}
//                 {/* </div>
//               </div>
//             )} */}
//           </div>
//         );

//       case "turbodebt":
//         return <div>Turbodebt Leads content here...</div>;

//       case "healtlift":
//         return <HealthliftLeads />;

//       default:
//         return <div>Select a menu</div>;
//     }
//   };

//   return (
//     <div className="flex">
//       <Sidebar onSelect={setSelectedMenu} />
//       <div className="flex-1 p-8 bg-gray-100 min-h-screen">{renderContent()}</div>
//     </div>
//   );
// }


// import React, { useState } from "react";
// import Sidebar from "../components/sidebar";
// import HealthliftLeads from "../components/HealthliftLeads";
// import SendAgedLeads from "../components/SendAgedLeads";
// import TurbodebtLeads from "../components/TurbodebtLeads";
// import LeadAnalyticsDashboard from "../components/CredTrialSavings";

// export default function Dashboard({ user, onLogout }) {
//   debugger;
//   const [selectedMenu, setSelectedMenu] = useState("px");
//   const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

//   React.useEffect(() => {
//     const savedMenu = localStorage.getItem('leadmaster_selected_menu');
//     if (savedMenu) {
//       setSelectedMenu(savedMenu);
//     }
//   }, []);

//   React.useEffect(() => {
//     localStorage.setItem('leadmaster_selected_menu', selectedMenu);
//   }, [selectedMenu]);

//   const renderContent = () => {
//     switch (selectedMenu) {
//       case "px":
//         return (
//           <div>
//             <h2 className="text-xl font-bold mb-4"></h2>

//             {/* Only show if user is REACT_APP_USERNAME1 */}
//             {user.role === "advanced" && <SendAgedLeads />}
//           </div>
//         );

//       case "turbodebt":
//         return <TurbodebtLeads />;

//       case "healtlift":
//         return <HealthliftLeads />;

//       case "cred/wisesaving":
//         return <LeadAnalyticsDashboard />;

//       default:
//         return <div>Select a menu</div>;
//     }
//   };

//   return (
//     <div className="flex">
//       {/* <Sidebar onSelect={setSelectedMenu} user={user.role} /> */}
//       <Sidebar
//         onSelect={setSelectedMenu}
//         user={user.role}
//         isCollapsed={isSidebarCollapsed}
//         onToggle={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
//         onLogout={onLogout}
//         selectedMenu={selectedMenu} // Add this line to pass the current selected menu
//       />

//       <div className="flex-1 p-8 bg-gray-100 min-h-screen">{renderContent()}</div>
//     </div>
//   );
// }

import React, { useState, useEffect } from "react";
import { 
  Users, TrendingUp, Send, Database, Shield, 
  BarChart3, Zap, ArrowRight, Calendar,
  CreditCard, Heart, Rocket
} from "lucide-react";
import Sidebar from "../components/sidebar";
import HealthliftLeads from "../components/HealthliftLeads";
import SendAgedLeads from "../components/SendAgedLeads";
import TurbodebtLeads from "../components/TurbodebtLeads";
import LeadAnalyticsDashboard from "../components/CredTrialSavings";

export default function Dashboard({ user, onLogout }) {
  const [selectedMenu, setSelectedMenu] = useState("px");
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  // Dashboard metrics data
  const dashboardMetrics = {
    // px: {
    //   title: "Aged Leads to PX",
    //   description: "Manage and send aged leads to PX platform",
    //   icon: <Send className="w-8 h-8" />,
    //   color: "from-blue-500 to-cyan-500",
    //   stats: {
    //     sent: "2,847",
    //     conversion: "12.3%",
    //     pending: "156"
    //   }
    // },
    turbodebt: {
      title: "Turbodebt Leads",
      description: "Track and analyze Turbodebt lead performance",
      icon: <Rocket className="w-8 h-8" />,
      color: "from-purple-500 to-pink-500",
      stats: {
        total: "1,234",
        active: "892",
        converted: "187"
      }
    },
    healtlift: {
      title: "Healthlift Analytics",
      description: "Comprehensive health insurance lead insights",
      icon: <Heart className="w-8 h-8" />,
      color: "from-green-500 to-emerald-500",
      stats: {
        leads: "3,456",
        growth: "↑18.2%",
        quality: "92%"
      }
    },
    "cred/wisesaving": {
      title: "Credit & Savings",
      description: "Credit trials and wise savings analytics",
      icon: <CreditCard className="w-8 h-8" />,
      color: "from-orange-500 to-red-500",
      // stats: {
      //   trials: "845",
      //   savings: "↑24.1%",
      //   active: "312"
      // }
    }
  };

  // Load selected menu from localStorage on component mount
  useEffect(() => {
    const savedMenu = localStorage.getItem('leadmaster_selected_menu');
    if (savedMenu) {
      setSelectedMenu(savedMenu);
    }
  }, []);

  // Save selected menu to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('leadmaster_selected_menu', selectedMenu);
  }, [selectedMenu]);

  const currentMetric = dashboardMetrics[selectedMenu];

  const renderContent = () => {
    switch (selectedMenu) {
      // case "px":
      //   return (
      //     <div className="space-y-6">
      //       <div className="flex items-center justify-between">
      //         <div>
      //           <h1 className="text-3xl font-bold text-gray-900">PX Lead Management</h1>
      //           <p className="text-gray-600 mt-2">Send and track aged leads performance</p>
      //         </div>
      //         <div className="flex items-center space-x-4">
      //           <div className="text-right">
      //             <div className="text-sm text-gray-500">Welcome back,</div>
      //             <div className="font-semibold text-gray-900">Admin</div>
      //           </div>
      //           <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold">
      //             A
      //           </div>
      //         </div>
      //       </div>

      //       {/* Stats Overview */}
      //       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      //         <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
      //           <div className="flex items-center justify-between">
      //             <div>
      //               <div className="text-2xl font-bold text-gray-900">{currentMetric.stats.sent}</div>
      //               <div className="text-sm text-gray-600">Leads Sent</div>
      //             </div>
      //             <div className="p-3 bg-blue-100 rounded-xl">
      //               <Database className="w-6 h-6 text-blue-600" />
      //             </div>
      //           </div>
      //           <div className="mt-2 flex items-center text-sm text-green-600">
      //             <TrendingUp className="w-4 h-4 mr-1" />
      //             <span>+12% this month</span>
      //           </div>
      //         </div>

      //         <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
      //           <div className="flex items-center justify-between">
      //             <div>
      //               <div className="text-2xl font-bold text-gray-900">{currentMetric.stats.conversion}</div>
      //               <div className="text-sm text-gray-600">Conversion Rate</div>
      //             </div>
      //             <div className="p-3 bg-green-100 rounded-xl">
      //               <TrendingUp className="w-6 h-6 text-green-600" />
      //             </div>
      //           </div>
      //           <div className="mt-2 flex items-center text-sm text-green-600">
      //             <Zap className="w-4 h-4 mr-1" />
      //             <span>Above average</span>
      //           </div>
      //         </div>

      //         <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
      //           <div className="flex items-center justify-between">
      //             <div>
      //               <div className="text-2xl font-bold text-gray-900">{currentMetric.stats.pending}</div>
      //               <div className="text-sm text-gray-600">Pending Leads</div>
      //             </div>
      //             <div className="p-3 bg-orange-100 rounded-xl">
      //               <Calendar className="w-6 h-6 text-orange-600" />
      //             </div>
      //           </div>
      //           <div className="mt-2 flex items-center text-sm text-blue-600">
      //             <ArrowRight className="w-4 h-4 mr-1" />
      //             <span>Ready to send</span>
      //           </div>
      //         </div>
      //       </div>

      //       {/* Main Content */}
      //       <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
      //         <div className="p-6 border-b border-gray-200">
      //           <h2 className="text-xl font-semibold text-gray-900 flex items-center">
      //             <Send className="w-5 h-5 mr-2 text-blue-600" />
      //             Aged Leads Management
      //           </h2>
      //           <p className="text-gray-600 mt-1">Send aged leads to PX platform with advanced filtering</p>
      //         </div>
              
      //         <div className="p-6">
      //           {user.role === "advanced" ? (
      //             <div className="space-y-6">
      //               <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
      //                 <div className="flex items-center">
      //                   <Shield className="w-5 h-5 text-blue-600 mr-2" />
      //                   <div>
      //                     <div className="font-semibold text-blue-800">Advanced Access</div>
      //                     <div className="text-sm text-blue-600">You have permission to send leads to PX</div>
      //                   </div>
      //                 </div>
      //               </div>
      //               <SendAgedLeads />
      //             </div>
      //           ) : (
      //             <div className="text-center py-8">
      //               <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
      //                 <Shield className="w-8 h-8 text-gray-400" />
      //               </div>
      //               <h3 className="text-lg font-semibold text-gray-900 mb-2">Access Restricted</h3>
      //               <p className="text-gray-600 max-w-md mx-auto">
      //                 You need advanced permissions to access the PX lead sending functionality.
      //                 Please contact your administrator for access.
      //               </p>
      //             </div>
      //           )}
      //         </div>
      //       </div>
      //     </div>
      //   );

      case "turbodebt":
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Turbodebt Leads</h1>
                <p className="text-gray-600 mt-2">Advanced debt solution lead analytics</p>
              </div>
              <div className="flex items-center space-x-3">
                <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                  Premium Platform
                </div>
              </div>
            </div>
            <TurbodebtLeads />
          </div>
        );

      case "healtlift":
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Healthlift Analytics</h1>
                <p className="text-gray-600 mt-2">Health insurance lead performance dashboard</p>
              </div>
              <div className="flex items-center space-x-3">
                <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                  Active Platform
                </div>
              </div>
            </div>
            <HealthliftLeads />
          </div>
        );

      case "cred/wisesaving":
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Credit & Savings Analytics</h1>
                <p className="text-gray-600 mt-2">Comprehensive credit trial and savings insights</p>
              </div>
              <div className="flex items-center space-x-3">
                <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                  Multi-Platform
                </div>
              </div>
            </div>
            <LeadAnalyticsDashboard />
          </div>
        );

      default:
        return (
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <BarChart3 className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Select a Platform</h3>
              <p className="text-gray-600">Choose a platform from the sidebar to view analytics</p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-50 to-blue-50/30">
      {/* Sidebar - Fixed position */}
      <div className={`fixed inset-y-0 left-0 z-40 transition-all duration-300 ${
        isSidebarCollapsed ? 'w-20' : 'w-64'
      }`}>
        <Sidebar 
          onSelect={setSelectedMenu} 
          user={user.role} 
          isCollapsed={isSidebarCollapsed}
          onToggle={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
          onLogout={onLogout}
          selectedMenu={selectedMenu}
        />
      </div>
      
      {/* Main Content - Independent scrolling */}
      <div className={`flex-1 transition-all duration-300 ${
        isSidebarCollapsed ? 'ml-20' : 'ml-64'
      }`}>
        <div className="p-6 space-y-6 min-h-screen overflow-y-auto">
          {/* Header Banner */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl shadow-xl text-white p-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold mb-2">
                  {currentMetric?.title || "Lead Management Dashboard"}
                </h1>
                <p className="text-blue-100 text-lg opacity-90">
                  {currentMetric?.description || "Comprehensive lead analytics and management platform"}
                </p>
                <div className="flex items-center mt-4 space-x-4">
                  <div className="flex items-center space-x-2 bg-white/20 px-3 py-1 rounded-full">
                    <Users className="w-4 h-4" />
                    <span className="text-sm font-medium">{user.role.toUpperCase()} ACCESS</span>
                  </div>
                  <div className="flex items-center space-x-2 bg-white/20 px-3 py-1 rounded-full">
                    <Zap className="w-4 h-4" />
                    <span className="text-sm font-medium">REAL-TIME DATA</span>
                  </div>
                </div>
              </div>
              
              {currentMetric && (
                <div className={`p-4 rounded-2xl bg-gradient-to-r ${currentMetric.color} shadow-lg`}>
                  {currentMetric.icon}
                </div>
              )}
            </div>
          </div>

          {/* Quick Stats */}
          {/* {currentMetric && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {Object.entries(currentMetric.stats).map(([key, value], index) => (
                <div key={key} className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 text-center hover:shadow-md transition-shadow">
                  <div className="text-2xl font-bold text-gray-900">{value}</div>
                  <div className="text-xs text-gray-500 uppercase tracking-wider mt-1">
                    {key.replace(/([A-Z])/g, ' $1').trim()}
                  </div>
                </div>
              ))}
            </div>
          )} */}

          {currentMetric?.stats && Object.keys(currentMetric.stats).length > 0 && (
  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
    {Object.entries(currentMetric.stats).map(([key, value], index) => (
      <div key={key} className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 text-center hover:shadow-md transition-shadow">
        <div className="text-2xl font-bold text-gray-900">{value}</div>
        <div className="text-xs text-gray-500 uppercase tracking-wider mt-1">
          {key.replace(/([A-Z])/g, ' $1').trim()}
        </div>
      </div>
    ))}
  </div>
)}

          {/* Main Content Area */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100">
            {renderContent()}
          </div>

          {/* Footer */}
          <div className="text-center text-gray-500 text-sm py-4">
            <p>Lead Management System • {new Date().getFullYear()} • v2.1.0</p>
          </div>
        </div>
      </div>
    </div>
  );
}
