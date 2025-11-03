// // // import React, { useState } from 'react';
// // // import dotenv from "dotenv";
// // // // import logo from '../assets/crossblade-logo.png';

// // // export default function LoginForm({ onLogin }) {
// // //   const [email, setEmail] = useState('');
// // //   const [password, setPassword] = useState('');
// // //   const [error, setError] = useState('');

// // //   // predefined credentials
// // //   const validUsername = 'admin@crossblade.com';
// // // const validPassword = 'Crossblade@123';

// // // // const validUsername1 = 'main@crossblade.com';
// // // // const valid


// // //   const handleSubmit = (e) => {
// // //     e.preventDefault();

// // //     if ((email === process.env.REACT_APP_USERNAME || email === process.env.REACT_APP_USERNAME1) && (password === process.env.REACT_APP_PASSWORD || password === process.env.REACT_APP_PASSWORD1)) {
// // //       onLogin({ email });
// // //     } else {
// // //       setError('❌ Invalid username or password');
// // //     }
// // //   };

// // //   return (
// // //     <div className="min-h-screen flex items-center justify-center bg-gray-100">
// // //       <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
// // //         <div className="flex justify-center mb-6">
// // //           <img src='' alt="Crossblade Media LLC" className="h-16" />
// // //         </div>
// // //         <h2 className="text-2xl font-bold text-center mb-6">Login</h2>
// // //         <form onSubmit={handleSubmit} className="space-y-4">
// // //           <input
// // //             type="email"
// // //             placeholder="Email"
// // //             value={email}
// // //             onChange={(e) => setEmail(e.target.value)}
// // //             className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
// // //             required
// // //           />
// // //           <input
// // //             type="password"
// // //             placeholder="Password"
// // //             value={password}
// // //             onChange={(e) => setPassword(e.target.value)}
// // //             className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
// // //             required
// // //           />

// // //           {error && <p className="text-red-600 text-sm">{error}</p>}

// // //           <button
// // //             type="submit"
// // //             className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
// // //           >
// // //             Login
// // //           </button>
// // //         </form>
// // //       </div>
// // //     </div>
// // //   );
// // // }


// // import { useState } from "react";

// // export default function LoginForm({ onLogin }) {
// //   const [email, setEmail] = useState("");
// //   const [password, setPassword] = useState("");
// //   const [error, setError] = useState("");

// //   const handleSubmit = (e) => {
// //     e.preventDefault();
// //     debugger;
// //     const validUsername = import.meta.env.VITE_USERNAME;
// //     const validPassword = import.meta.env.VITE_PASSWORD;
// //     const validUsername1 = import.meta.env.VITE_USERNAME1;
// //     const validPassword1 = import.meta.env.VITE_PASSWORD1;
// //     debugger;
// //     if (email === validUsername && password === validPassword) {
// //       onLogin({ email, role: "default" });
// //     } else if (email === validUsername1 && password === validPassword1) {
// //       onLogin({ email, role: "advanced" }); // identify this user
// //     } else {
// //       setError("❌ Invalid username or password");
// //     }
// //   };

// //   return (
// //     <div className="min-h-screen flex items-center justify-center bg-gray-100">
// //       <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
// //         <h2 className="text-2xl font-bold text-center mb-6">Login</h2>
// //         <form onSubmit={handleSubmit} className="space-y-4">
// //           <input
// //             type="email"
// //             placeholder="Email"
// //             value={email}
// //             onChange={(e) => setEmail(e.target.value)}
// //             className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
// //             required
// //           />
// //           <input
// //             type="password"
// //             placeholder="Password"
// //             value={password}
// //             onChange={(e) => setPassword(e.target.value)}
// //             className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
// //             required
// //           />

// //           {error && <p className="text-red-600 text-sm">{error}</p>}

// //           <button
// //             type="submit"
// //             className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
// //           >
// //             Login
// //           </button>
// //         </form>
// //       </div>
// //     </div>
// //   );
// // }

// import React, { useState } from "react";
// import { 
//   Users, TrendingUp, Send, Database, Shield, 
//   BarChart3, Zap, ArrowRight, Calendar,
//   CreditCard, Heart, Rocket
// } from "lucide-react";
// import Sidebar from "../components/sidebar";
// import HealthliftLeads from "../components/HealthliftLeads";
// import SendAgedLeads from "../components/SendAgedLeads";
// import TurbodebtLeads from "../components/TurbodebtLeads";
// import LeadAnalyticsDashboard from "../components/CredTrialSavings";

// export default function Dashboard({ user }) {
//   const [selectedMenu, setSelectedMenu] = useState("px");
//   const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

//   // Dashboard metrics data
//   const dashboardMetrics = {
//     px: {
//       title: "Aged Leads to PX",
//       description: "Manage and send aged leads to PX platform",
//       icon: <Send className="w-8 h-8" />,
//       color: "from-blue-500 to-cyan-500",
//       stats: {
//         sent: "2,847",
//         conversion: "12.3%",
//         pending: "156"
//       }
//     },
//     turbodebt: {
//       title: "Turbodebt Leads",
//       description: "Track and analyze Turbodebt lead performance",
//       icon: <Rocket className="w-8 h-8" />,
//       color: "from-purple-500 to-pink-500",
//       stats: {
//         total: "1,234",
//         active: "892",
//         converted: "187"
//       }
//     },
//     healtlift: {
//       title: "Healthlift Analytics",
//       description: "Comprehensive health insurance lead insights",
//       icon: <Heart className="w-8 h-8" />,
//       color: "from-green-500 to-emerald-500",
//       stats: {
//         leads: "3,456",
//         growth: "↑18.2%",
//         quality: "92%"
//       }
//     },
//     "cred/wisesaving": {
//       title: "Credit & Savings",
//       description: "Credit trials and wise savings analytics",
//       icon: <CreditCard className="w-8 h-8" />,
//       color: "from-orange-500 to-red-500",
//       stats: {
//         trials: "845",
//         savings: "↑24.1%",
//         active: "312"
//       }
//     }
//   };

//   const currentMetric = dashboardMetrics[selectedMenu];

//   const renderContent = () => {
//     switch (selectedMenu) {
//       case "px":
//         return (
//           <div className="space-y-6">
//             <div className="flex items-center justify-between">
//               <div>
//                 <h1 className="text-3xl font-bold text-gray-900">PX Lead Management</h1>
//                 <p className="text-gray-600 mt-2">Send and track aged leads performance</p>
//               </div>
//               <div className="flex items-center space-x-4">
//                 <div className="text-right">
//                   <div className="text-sm text-gray-500">Welcome back,</div>
//                   <div className="font-semibold text-gray-900">{user.name || user.email}</div>
//                 </div>
//                 <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold">
//                   {user.name?.[0]?.toUpperCase() || user.email?.[0]?.toUpperCase()}
//                 </div>
//               </div>
//             </div>

//             {/* Stats Overview */}
//             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//               <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
//                 <div className="flex items-center justify-between">
//                   <div>
//                     <div className="text-2xl font-bold text-gray-900">{currentMetric.stats.sent}</div>
//                     <div className="text-sm text-gray-600">Leads Sent</div>
//                   </div>
//                   <div className="p-3 bg-blue-100 rounded-xl">
//                     <Database className="w-6 h-6 text-blue-600" />
//                   </div>
//                 </div>
//                 <div className="mt-2 flex items-center text-sm text-green-600">
//                   <TrendingUp className="w-4 h-4 mr-1" />
//                   <span>+12% this month</span>
//                 </div>
//               </div>

//               <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
//                 <div className="flex items-center justify-between">
//                   <div>
//                     <div className="text-2xl font-bold text-gray-900">{currentMetric.stats.conversion}</div>
//                     <div className="text-sm text-gray-600">Conversion Rate</div>
//                   </div>
//                   <div className="p-3 bg-green-100 rounded-xl">
//                     <TrendingUp className="w-6 h-6 text-green-600" />
//                   </div>
//                 </div>
//                 <div className="mt-2 flex items-center text-sm text-green-600">
//                   <Zap className="w-4 h-4 mr-1" />
//                   <span>Above average</span>
//                 </div>
//               </div>

//               <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
//                 <div className="flex items-center justify-between">
//                   <div>
//                     <div className="text-2xl font-bold text-gray-900">{currentMetric.stats.pending}</div>
//                     <div className="text-sm text-gray-600">Pending Leads</div>
//                   </div>
//                   <div className="p-3 bg-orange-100 rounded-xl">
//                     <Calendar className="w-6 h-6 text-orange-600" />
//                   </div>
//                 </div>
//                 <div className="mt-2 flex items-center text-sm text-blue-600">
//                   <ArrowRight className="w-4 h-4 mr-1" />
//                   <span>Ready to send</span>
//                 </div>
//               </div>
//             </div>

//             {/* Main Content */}
//             <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
//               <div className="p-6 border-b border-gray-200">
//                 <h2 className="text-xl font-semibold text-gray-900 flex items-center">
//                   <Send className="w-5 h-5 mr-2 text-blue-600" />
//                   Aged Leads Management
//                 </h2>
//                 <p className="text-gray-600 mt-1">Send aged leads to PX platform with advanced filtering</p>
//               </div>
              
//               <div className="p-6">
//                 {user.role === "advanced" ? (
//                   <div className="space-y-6">
//                     <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
//                       <div className="flex items-center">
//                         <Shield className="w-5 h-5 text-blue-600 mr-2" />
//                         <div>
//                           <div className="font-semibold text-blue-800">Advanced Access</div>
//                           <div className="text-sm text-blue-600">You have permission to send leads to PX</div>
//                         </div>
//                       </div>
//                     </div>
//                     <SendAgedLeads />
//                   </div>
//                 ) : (
//                   <div className="text-center py-8">
//                     <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
//                       <Shield className="w-8 h-8 text-gray-400" />
//                     </div>
//                     <h3 className="text-lg font-semibold text-gray-900 mb-2">Access Restricted</h3>
//                     <p className="text-gray-600 max-w-md mx-auto">
//                       You need advanced permissions to access the PX lead sending functionality.
//                       Please contact your administrator for access.
//                     </p>
//                   </div>
//                 )}
//               </div>
//             </div>
//           </div>
//         );

//       case "turbodebt":
//         return (
//           <div className="space-y-6">
//             <div className="flex items-center justify-between">
//               <div>
//                 <h1 className="text-3xl font-bold text-gray-900">Turbodebt Leads</h1>
//                 <p className="text-gray-600 mt-2">Advanced debt solution lead analytics</p>
//               </div>
//               <div className="flex items-center space-x-3">
//                 <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
//                   Premium Platform
//                 </div>
//               </div>
//             </div>
//             <TurbodebtLeads />
//           </div>
//         );

//       case "healtlift":
//         return (
//           <div className="space-y-6">
//             <div className="flex items-center justify-between">
//               <div>
//                 <h1 className="text-3xl font-bold text-gray-900">Healthlift Analytics</h1>
//                 <p className="text-gray-600 mt-2">Health insurance lead performance dashboard</p>
//               </div>
//               <div className="flex items-center space-x-3">
//                 <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
//                   Active Platform
//                 </div>
//               </div>
//             </div>
//             <HealthliftLeads />
//           </div>
//         );

//       case "cred/wisesaving":
//         return (
//           <div className="space-y-6">
//             <div className="flex items-center justify-between">
//               <div>
//                 <h1 className="text-3xl font-bold text-gray-900">Credit & Savings Analytics</h1>
//                 <p className="text-gray-600 mt-2">Comprehensive credit trial and savings insights</p>
//               </div>
//               <div className="flex items-center space-x-3">
//                 <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
//                   Multi-Platform
//                 </div>
//               </div>
//             </div>
//             <LeadAnalyticsDashboard />
//           </div>
//         );

//       default:
//         return (
//           <div className="flex items-center justify-center h-64">
//             <div className="text-center">
//               <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
//                 <BarChart3 className="w-8 h-8 text-gray-400" />
//               </div>
//               <h3 className="text-lg font-semibold text-gray-900 mb-2">Select a Platform</h3>
//               <p className="text-gray-600">Choose a platform from the sidebar to view analytics</p>
//             </div>
//           </div>
//         );
//     }
//   };

//   return (
//     <div className="flex min-h-screen bg-gradient-to-br from-gray-50 to-blue-50/30">
//       <Sidebar 
//         onSelect={setSelectedMenu} 
//         user={user.role} 
//         isCollapsed={isSidebarCollapsed}
//         onToggle={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
//       />
      
//       <div className={`flex-1 transition-all duration-300 ${isSidebarCollapsed ? 'ml-20' : 'ml-64'}`}>
//         <div className="p-6 space-y-6">
//           {/* Header Banner */}
//           <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl shadow-xl text-white p-8">
//             <div className="flex items-center justify-between">
//               <div>
//                 <h1 className="text-3xl font-bold mb-2">
//                   {currentMetric?.title || "Lead Management Dashboard"}
//                 </h1>
//                 <p className="text-blue-100 text-lg opacity-90">
//                   {currentMetric?.description || "Comprehensive lead analytics and management platform"}
//                 </p>
//                 <div className="flex items-center mt-4 space-x-4">
//                   <div className="flex items-center space-x-2 bg-white/20 px-3 py-1 rounded-full">
//                     <Users className="w-4 h-4" />
//                     <span className="text-sm font-medium">{user.role.toUpperCase()} ACCESS</span>
//                   </div>
//                   <div className="flex items-center space-x-2 bg-white/20 px-3 py-1 rounded-full">
//                     <Zap className="w-4 h-4" />
//                     <span className="text-sm font-medium">REAL-TIME DATA</span>
//                   </div>
//                 </div>
//               </div>
              
//               {currentMetric && (
//                 <div className={`p-4 rounded-2xl bg-gradient-to-r ${currentMetric.color} shadow-lg`}>
//                   {currentMetric.icon}
//                 </div>
//               )}
//             </div>
//           </div>

//           {/* Quick Stats */}
//           {currentMetric && (
//             <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//               {Object.entries(currentMetric.stats).map(([key, value], index) => (
//                 <div key={key} className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 text-center hover:shadow-md transition-shadow">
//                   <div className="text-2xl font-bold text-gray-900">{value}</div>
//                   <div className="text-xs text-gray-500 uppercase tracking-wider mt-1">
//                     {key.replace(/([A-Z])/g, ' $1').trim()}
//                   </div>
//                 </div>
//               ))}
//             </div>
//           )}

//           {/* Main Content Area */}
//           <div className="bg-white rounded-2xl shadow-lg border border-gray-100 min-h-[600px]">
//             {renderContent()}
//           </div>

//           {/* Footer */}
//           <div className="text-center text-gray-500 text-sm py-4">
//             <p>Lead Management System • {new Date().getFullYear()} • v2.1.0</p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

import React, { useState } from "react";
import { 
  Eye, 
  EyeOff, 
  LogIn, 
  Shield, 
  Users, 
  BarChart3, 
  Zap,
  Mail,
  Lock,
  ArrowRight
} from "lucide-react";

export default function LoginForm({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    try {
      const validUsername = import.meta.env.VITE_USERNAME;
      const validPassword = import.meta.env.VITE_PASSWORD;
      const validUsername1 = import.meta.env.VITE_USERNAME1;
      const validPassword1 = import.meta.env.VITE_PASSWORD1;

      if (email === validUsername && password === validPassword) {
        onLogin({ email, role: "default", name: "Standard User" });
      } else if (email === validUsername1 && password === validPassword1) {
        onLogin({ email, role: "advanced", name: "Advanced User" });
      } else {
        setError("Invalid email or password. Please try again.");
      }
    } catch (err) {
      setError("An error occurred during login. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50 p-4">
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        
        {/* Left Side - Branding & Features */}
        <div className="hidden lg:block space-y-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">LeadMaster</h1>
                <p className="text-gray-600">Professional Lead Management</p>
              </div>
            </div>
            
            <p className="text-lg text-gray-700 leading-relaxed">
              Access comprehensive lead analytics, performance tracking, and management tools 
              across multiple platforms in one unified dashboard.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Users className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Multi-Platform</div>
                  <div className="text-sm text-gray-600">PX, Turbodebt & more</div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <Zap className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Real-Time Data</div>
                  <div className="text-sm text-gray-600">Live analytics</div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Shield className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Secure Access</div>
                  <div className="text-sm text-gray-600">Role-based permissions</div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                  <BarChart3 className="w-5 h-5 text-orange-600" />
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Advanced Analytics</div>
                  <div className="text-sm text-gray-600">Performance insights</div>
                </div>
              </div>
            </div>
          </div>

          {/* Testimonials/Stats */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-6 text-white shadow-xl">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold">10K+</div>
                <div className="text-blue-100 text-sm">Leads Managed</div>
              </div>
              <div>
                <div className="text-2xl font-bold">99.9%</div>
                <div className="text-blue-100 text-sm">Uptime</div>
              </div>
              <div>
                <div className="text-2xl font-bold">24/7</div>
                <div className="text-blue-100 text-sm">Support</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="flex justify-center lg:justify-end">
          <div className="w-full max-w-md">
            <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 p-8 lg:p-10">
              
              {/* Mobile Logo */}
              <div className="lg:hidden flex justify-center mb-8">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
                    <BarChart3 className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-2xl font-bold text-gray-900">LeadMaster</h1>
                    <p className="text-gray-600 text-sm">Professional Dashboard</p>
                  </div>
                </div>
              </div>

              {/* Form Header */}
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <LogIn className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
                  Welcome Back
                </h2>
                <p className="text-gray-600">
                  Sign in to your lead management dashboard
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Email Field */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 flex items-center">
                    <Mail className="w-4 h-4 mr-2" />
                    Email Address
                  </label>
                  <div className="relative">
                    <input
                      type="email"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-3 pl-11 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50/50 hover:bg-white"
                      required
                      disabled={isLoading}
                    />
                    <Mail className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 transform -translate-y-1/2" />
                  </div>
                </div>

                {/* Password Field */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 flex items-center">
                    <Lock className="w-4 h-4 mr-2" />
                    Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full px-4 py-3 pl-11 pr-11 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50/50 hover:bg-white"
                      required
                      disabled={isLoading}
                    />
                    <Lock className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 transform -translate-y-1/2" />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Error Message */}
                {error && (
                  <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-center space-x-3">
                    <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Shield className="w-4 h-4 text-red-600" />
                    </div>
                    <div className="text-red-700 text-sm flex-1">{error}</div>
                  </div>
                )}

                {/* Login Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-6 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl"
                >
                  {isLoading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Signing In...</span>
                    </>
                  ) : (
                    <>
                      <span>Sign In</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>

                {/* Additional Info */}
                <div className="text-center space-y-3">
                  <div className="flex items-center justify-center space-x-4 text-sm text-gray-500">
                    <div className="flex items-center space-x-1">
                      <Shield className="w-4 h-4" />
                      <span>Secure Login</span>
                    </div>
                    <div className="w-1 h-1 bg-gray-300 rounded-full"></div>
                    <div className="flex items-center space-x-1">
                      <Zap className="w-4 h-4" />
                      <span>Encrypted</span>
                    </div>
                  </div>
                  
                  <div className="bg-gray-50 rounded-lg p-3 border border-gray-200">
                    <p className="text-xs text-gray-600 text-center">
                      Need access? Contact your administrator for credentials and platform permissions.
                    </p>
                  </div>
                </div>
              </form>
            </div>

            {/* Footer */}
            <div className="text-center mt-6">
              <p className="text-gray-500 text-sm">
                Lead Management System • v2.1.0 • {new Date().getFullYear()}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}