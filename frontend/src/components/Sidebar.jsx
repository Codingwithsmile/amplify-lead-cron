// import React from 'react';

// export default function Sidebar({ onSelect, user }) {
//   debugger;
//  const menus = [
//     { name: "Aged Leads Sent to PX", key: "px", roles: ["advanced"] },
//     { name: "Turbodebt Leads", key: "turbodebt", roles: ["default", "advanced"] },
//     { name: "Healtlift Leads", key: "healtlift", roles: ["default", "advanced"] },
//     { name: "Credique/Wisesaving", key: "cred/wisesaving", roles: ["default", "advanced"] },
//   ];

//   const visibleMenus = menus.filter(menu => menu.roles.includes(user));
//   debugger;
//   return (
//     <div className="w-64 bg-gray-800 text-white min-h-screen p-4">
//       <h1 className="text-xl font-bold mb-6">Dashboard</h1>
//       <ul>
//         {visibleMenus.map((menu) => (
//           <li
//             key={menu.key}
//             className="mb-4 cursor-pointer hover:bg-gray-700 p-2 rounded"
//             onClick={() => onSelect(menu.key)}
//           >
//             {menu.name}
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// import React, { useState } from 'react';
// import {
//   Home,
//   Send,
//   Rocket,
//   Heart,
//   CreditCard,
//   Settings,
//   LogOut,
//   ChevronLeft,
//   ChevronRight,
//   Users,
//   BarChart3,
//   Shield,
//   Zap,
//   Database,
//   PieChart,
//   Menu,
//   X
// } from "lucide-react";

// export default function Sidebar({ onSelect, user, isCollapsed, onToggle }) {
//   const [isMobileOpen, setIsMobileOpen] = useState(false);

//   const menus = [
//     {
//       name: "PX Leads",
//       key: "px",
//       roles: ["advanced"],
//       icon: <Send className="w-5 h-5" />,
//       color: "text-blue-600",
//       bgColor: "bg-blue-50",
//       borderColor: "border-blue-200",
//       description: "Aged leads management"
//     },
//     {
//       name: "Turbodebt",
//       key: "turbodebt",
//       roles: ["default", "advanced"],
//       icon: <Rocket className="w-5 h-5" />,
//       color: "text-purple-600",
//       bgColor: "bg-purple-50",
//       borderColor: "border-purple-200",
//       description: "Debt solution analytics"
//     },
//     {
//       name: "Healthlift",
//       key: "healtlift",
//       roles: ["default", "advanced"],
//       icon: <Heart className="w-5 h-5" />,
//       color: "text-green-600",
//       bgColor: "bg-green-50",
//       borderColor: "border-green-200",
//       description: "Health insurance leads"
//     },
//     {
//       name: "Credit & Savings",
//       key: "cred/wisesaving",
//       roles: ["default", "advanced"],
//       icon: <CreditCard className="w-5 h-5" />,
//       color: "text-orange-600",
//       bgColor: "bg-orange-50",
//       borderColor: "border-orange-200",
//       description: "Credit trials & savings"
//     },
//   ];

//   const visibleMenus = menus.filter(menu => menu.roles.includes(user));

//   const handleMenuSelect = (key) => {
//     onSelect(key);
//     setIsMobileOpen(false);
//   };

//   const toggleMobileMenu = () => {
//     setIsMobileOpen(!isMobileOpen);
//   };

//   return (
//     <>
//       {/* Mobile Menu Button */}
//       <div className="lg:hidden fixed top-4 left-4 z-50">
//         <button
//           onClick={toggleMobileMenu}
//           className="p-2 bg-white rounded-xl shadow-lg border border-gray-200 text-gray-700"
//         >
//           {isMobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
//         </button>
//       </div>

//       {/* Overlay for mobile */}
//       {isMobileOpen && (
//         <div
//           className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
//           onClick={() => setIsMobileOpen(false)}
//         />
//       )}

//       {/* Sidebar */}
//       <div className={`
//         fixed lg:static inset-y-0 left-0 z-40
//         bg-white shadow-2xl border-r border-gray-200 
//         transition-all duration-300 ease-in-out
//         flex flex-col
//         ${isCollapsed ? 'w-20' : 'w-64'}
//         ${isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
//       `}>

//         {/* Header */}
//         <div className="p-6 border-b border-gray-200">
//           <div className="flex items-center justify-between">
//             {!isCollapsed && (
//               <div className="flex items-center space-x-3">
//                 <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
//                   <BarChart3 className="w-5 h-5 text-white" />
//                 </div>
//                 <div>
//                   <h1 className="font-bold text-gray-900 text-lg">LeadMaster</h1>
//                   <p className="text-xs text-gray-500">Dashboard v2.1</p>
//                 </div>
//               </div>
//             )}
//             {isCollapsed && (
//               <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg mx-auto">
//                 <BarChart3 className="w-5 h-5 text-white" />
//               </div>
//             )}
//             <button
//               onClick={onToggle}
//               className="p-2 hover:bg-gray-100 rounded-xl transition-colors hidden lg:block"
//             >
//               {isCollapsed ?
//                 <ChevronRight className="w-4 h-4 text-gray-600" /> :
//                 <ChevronLeft className="w-4 h-4 text-gray-600" />
//               }
//             </button>
//           </div>
//         </div>

//         {/* User Info */}
//         {!isCollapsed && (
//           <div className="p-6 border-b border-gray-200">
//             <div className="flex items-center space-x-3">
//               <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center text-white font-bold shadow-lg">
//                 {user?.[0]?.toUpperCase() || "U"}
//               </div>
//               <div className="flex-1 min-w-0">
//                 <p className="font-semibold text-gray-900 text-sm truncate">
//                   {user === 'advanced' ? 'Advanced User' : 'Standard User'}
//                 </p>
//                 <p className="text-xs text-gray-500 truncate flex items-center">
//                   <Shield className="w-3 h-3 mr-1" />
//                   {user === 'advanced' ? 'Full Access' : 'Limited Access'}
//                 </p>
//               </div>
//             </div>

//             {/* Access Level Badge */}
//             <div className={`mt-3 px-3 py-1 rounded-full text-xs font-medium ${user === 'advanced'
//                 ? 'bg-green-100 text-green-800 border border-green-200'
//                 : 'bg-blue-100 text-blue-800 border border-blue-200'
//               }`}>
//               {user === 'advanced' ? '⚡ Premium Access' : '🔒 Standard Access'}
//             </div>
//           </div>
//         )}

//         {/* Navigation */}
//         <nav className="flex-1 p-4 space-y-2">
//           {visibleMenus.map((menu) => (
//             <button
//               key={menu.key}
//               onClick={() => handleMenuSelect(menu.key)}
//               className={`
//                 w-full flex items-center space-x-3 p-4 rounded-2xl 
//                 transition-all duration-200 group relative
//                 border-2 hover:scale-105 hover:shadow-lg
//                 ${isCollapsed ? 'justify-center' : ''}
//                 ${menu.bgColor} ${menu.borderColor} border
//                 hover:${menu.bgColor.replace('bg-', 'bg-')}
//               `}
//             >
//               {/* Icon */}
//               <div className={`${menu.color} relative z-10`}>
//                 {menu.icon}
//               </div>

//               {/* Text Content */}
//               {!isCollapsed && (
//                 <div className="text-left flex-1 min-w-0 relative z-10">
//                   <div className="font-semibold text-gray-900 group-hover:text-gray-800 text-sm">
//                     {menu.name}
//                   </div>
//                   <div className="text-xs text-gray-600 mt-1">
//                     {menu.description}
//                   </div>
//                 </div>
//               )}

//               {/* Tooltip for collapsed state */}
//               {isCollapsed && (
//                 <div className="absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50">
//                   {menu.name}
//                 </div>
//               )}

//               {/* Access Badge for PX */}
//               {menu.key === 'px' && user === 'advanced' && !isCollapsed && (
//                 <div className="bg-blue-600 text-white px-2 py-1 rounded-full text-xs font-bold">
//                   PRO
//                 </div>
//               )}
//             </button>
//           ))}
//         </nav>

//         {/* Stats Section */}
//         {!isCollapsed && (
//           <div className="p-4 border-t border-gray-200">
//             <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-2xl p-4 border border-gray-200">
//               <div className="flex items-center justify-between mb-2">
//                 <span className="text-xs font-medium text-gray-700">Platforms</span>
//                 <Database className="w-3 h-3 text-gray-500" />
//               </div>
//               <div className="text-2xl font-bold text-gray-900">{visibleMenus.length}</div>
//               <div className="text-xs text-gray-600 mt-1">Active</div>
//             </div>
//           </div>
//         )}

//         {/* Footer Actions */}
//         <div className="p-4 border-t border-gray-200 space-y-2">
//           {/* Settings */}
//           <button className={`
//             w-full flex items-center space-x-3 p-3 rounded-xl 
//             hover:bg-gray-50 transition-colors group
//             ${isCollapsed ? 'justify-center' : ''}
//           `}>
//             <Settings className="w-5 h-5 text-gray-600" />
//             {!isCollapsed && (
//               <span className="font-medium text-gray-700">Settings</span>
//             )}
//             {isCollapsed && (
//               <div className="absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
//                 Settings
//               </div>
//             )}
//           </button>

//           {/* Logout */}
//            <button 
//     onClick={onLogout} // Use the passed logout function
//     className={`
//       w-full flex items-center space-x-3 p-3 rounded-xl 
//       hover:bg-red-50 transition-colors group text-red-600
//       ${isCollapsed ? 'justify-center' : ''}
//     `}
//   >
//     <LogOut className="w-5 h-5" />
//     {!isCollapsed && <span className="font-medium">Logout</span>}
//     {isCollapsed && (
//       <div className="absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
//         Logout
//       </div>
//     )}
//   </button>
//         </div>

//         {/* Version Info */}
//         {!isCollapsed && (
//           <div className="p-4 border-t border-gray-200">
//             <div className="text-center">
//               <div className="text-xs text-gray-500 mb-1">LeadMaster v2.1</div>
//               <div className="flex items-center justify-center space-x-2 text-xs text-gray-400">
//                 <Zap className="w-3 h-3" />
//                 <span>All systems operational</span>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     </>
//   );
// }

// import React, { useState } from 'react';
// import { 
//   Home, Send, Rocket, Heart, CreditCard, 
//   Settings, LogOut, ChevronLeft, ChevronRight,
//   Users, BarChart3, Shield,
//   Zap,
//   Database,
//   PieChart,
//   Menu,
//   X
// } from "lucide-react";

// // Make sure onLogout is in the props
// export default function Sidebar({ onSelect, user, isCollapsed, onToggle, onLogout }) {
//   const [isMobileOpen, setIsMobileOpen] = useState(false);

//   const menus = [
//     { 
//       name: "PX Leads", 
//       key: "px", 
//       roles: ["advanced"],
//       icon: <Send className="w-5 h-5" />,
//       color: "text-blue-600",
//       bgColor: "bg-blue-50",
//       borderColor: "border-blue-200",
//       description: "Aged leads management"
//     },
//     { 
//       name: "Turbodebt", 
//       key: "turbodebt", 
//       roles: ["default", "advanced"],
//       icon: <Rocket className="w-5 h-5" />,
//       color: "text-purple-600",
//       bgColor: "bg-purple-50",
//       borderColor: "border-purple-200",
//       description: "Debt solution analytics"
//     },
//     { 
//       name: "Healthlift", 
//       key: "healtlift", 
//       roles: ["default", "advanced"],
//       icon: <Heart className="w-5 h-5" />,
//       color: "text-green-600",
//       bgColor: "bg-green-50",
//       borderColor: "border-green-200",
//       description: "Health insurance leads"
//     },
//     { 
//       name: "Credit & Savings", 
//       key: "cred/wisesaving", 
//       roles: ["default", "advanced"],
//       icon: <CreditCard className="w-5 h-5" />,
//       color: "text-orange-600",
//       bgColor: "bg-orange-50",
//       borderColor: "border-orange-200",
//       description: "Credit trials & savings"
//     },
//   ];

//   const visibleMenus = menus.filter(menu => menu.roles.includes(user));

//   const handleMenuSelect = (key) => {
//     onSelect(key);
//     setIsMobileOpen(false);
//   };

//   const toggleMobileMenu = () => {
//     setIsMobileOpen(!isMobileOpen);
//   };

//   // Handle logout with a confirmation
//   const handleLogout = () => {
//     if (window.confirm('Are you sure you want to logout?')) {
//       onLogout(); // Call the onLogout function passed from parent
//     }
//   };

//   return (
//     <>
//       {/* Mobile Menu Button */}
//       <div className="lg:hidden fixed top-4 left-4 z-50">
//         <button
//           onClick={toggleMobileMenu}
//           className="p-2 bg-white rounded-xl shadow-lg border border-gray-200 text-gray-700"
//         >
//           {isMobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
//         </button>
//       </div>

//       {/* Overlay for mobile */}
//       {isMobileOpen && (
//         <div 
//           className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
//           onClick={() => setIsMobileOpen(false)}
//         />
//       )}

//       {/* Sidebar */}
//       <div className={`
//         fixed lg:static inset-y-0 left-0 z-40
//         bg-white shadow-2xl border-r border-gray-200 
//         transition-all duration-300 ease-in-out
//         flex flex-col
//         ${isCollapsed ? 'w-20' : 'w-64'}
//         ${isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
//       `}>
        
//         {/* Header */}
//         <div className="p-6 border-b border-gray-200">
//           <div className="flex items-center justify-between">
//             {!isCollapsed && (
//               <div className="flex items-center space-x-3">
//                 <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
//                   <BarChart3 className="w-5 h-5 text-white" />
//                 </div>
//                 <div>
//                   <h1 className="font-bold text-gray-900 text-lg">LeadMaster</h1>
//                   <p className="text-xs text-gray-500">Dashboard v2.1</p>
//                 </div>
//               </div>
//             )}
//             {isCollapsed && (
//               <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg mx-auto">
//                 <BarChart3 className="w-5 h-5 text-white" />
//               </div>
//             )}
//             <button
//               onClick={onToggle}
//               className="p-2 hover:bg-gray-100 rounded-xl transition-colors hidden lg:block"
//             >
//               {isCollapsed ? 
//                 <ChevronRight className="w-4 h-4 text-gray-600" /> : 
//                 <ChevronLeft className="w-4 h-4 text-gray-600" />
//               }
//             </button>
//           </div>
//         </div>

//         {/* User Info */}
//         {!isCollapsed && (
//           <div className="p-6 border-b border-gray-200">
//             <div className="flex items-center space-x-3">
//               <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center text-white font-bold shadow-lg">
//                 {user?.[0]?.toUpperCase() || "U"}
//               </div>
//               <div className="flex-1 min-w-0">
//                 <p className="font-semibold text-gray-900 text-sm truncate">
//                   {user === 'advanced' ? 'Advanced User' : 'Admin'}
//                 </p>
//                 {/* <p className="text-xs text-gray-500 truncate flex items-center">
//                   <Shield className="w-3 h-3 mr-1" />
//                   {user === 'advanced' ? 'Full Access' : 'Limited Access'}
//                 </p> */}
//               </div>
//             </div>
            
//             {/* Access Level Badge */}
//             {/* <div className={`mt-3 px-3 py-1 rounded-full text-xs font-medium ${
//               user === 'advanced' 
//                 ? 'bg-green-100 text-green-800 border border-green-200' 
//                 : 'bg-blue-100 text-blue-800 border border-blue-200'
//             }`}>
//               {/* {user === 'advanced' ? '⚡ Premium Access' : '🔒 Standard Access'} */}
//             {/* </div> */} 
//           </div>
//         )}

//         {/* Navigation */}
//         <nav className="flex-1 p-4 space-y-2">
//           {visibleMenus.map((menu) => (
//             <button
//               key={menu.key}
//               onClick={() => handleMenuSelect(menu.key)}
//               className={`
//                 w-full flex items-center space-x-3 p-4 rounded-2xl 
//                 transition-all duration-200 group relative
//                 border-2 hover:scale-105 hover:shadow-lg
//                 ${isCollapsed ? 'justify-center' : ''}
//                 ${menu.bgColor} ${menu.borderColor} border
//                 hover:${menu.bgColor.replace('bg-', 'bg-')}
//               `}
//             >
//               <div className={`${menu.color} relative z-10`}>
//                 {menu.icon}
//               </div>

//               {!isCollapsed && (
//                 <div className="text-left flex-1 min-w-0 relative z-10">
//                   <div className="font-semibold text-gray-900 group-hover:text-gray-800 text-sm">
//                     {menu.name}
//                   </div>
//                   <div className="text-xs text-gray-600 mt-1">
//                     {menu.description}
//                   </div>
//                 </div>
//               )}

//               {isCollapsed && (
//                 <div className="absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50">
//                   {menu.name}
//                 </div>
//               )}

//               {menu.key === 'px' && user === 'advanced' && !isCollapsed && (
//                 <div className="bg-blue-600 text-white px-2 py-1 rounded-full text-xs font-bold">
//                   PRO
//                 </div>
//               )}
//             </button>
//           ))}
//         </nav>

//         {/* Stats Section */}
//         {!isCollapsed && (
//           <div className="p-4 border-t border-gray-200">
//             <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-2xl p-4 border border-gray-200">
//               <div className="flex items-center justify-between mb-2">
//                 <span className="text-xs font-medium text-gray-700">Platforms</span>
//                 <Database className="w-3 h-3 text-gray-500" />
//               </div>
//               <div className="text-2xl font-bold text-gray-900">{visibleMenus.length}</div>
//               <div className="text-xs text-gray-600 mt-1">Active</div>
//             </div>
//           </div>
//         )}

//         {/* Footer Actions */}
//         <div className="p-4 border-t border-gray-200 space-y-2">
//           {/* Settings */}
//           <button className={`
//             w-full flex items-center space-x-3 p-3 rounded-xl 
//             hover:bg-gray-50 transition-colors group
//             ${isCollapsed ? 'justify-center' : ''}
//           `}>
//             <Settings className="w-5 h-5 text-gray-600" />
//             {!isCollapsed && (
//               <span className="font-medium text-gray-700">Settings</span>
//             )}
//             {isCollapsed && (
//               <div className="absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
//                 Settings
//               </div>
//             )}
//           </button>

//           {/* Logout - FIXED: Using handleLogout function */}
//           <button 
//             onClick={handleLogout} // Use the handleLogout function that calls onLogout
//             className={`
//               w-full flex items-center space-x-3 p-3 rounded-xl 
//               hover:bg-red-50 transition-colors group text-red-600
//               ${isCollapsed ? 'justify-center' : ''}
//             `}
//           >
//             <LogOut className="w-5 h-5" />
//             {!isCollapsed && <span className="font-medium">Logout</span>}
//             {isCollapsed && (
//               <div className="absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
//                 Logout
//               </div>
//             )}
//           </button>
//         </div>

//         {/* Version Info */}
//         {!isCollapsed && (
//           <div className="p-4 border-t border-gray-200">
//             <div className="text-center">
//               <div className="text-xs text-gray-500 mb-1">LeadMaster v2.1</div>
//               <div className="flex items-center justify-center space-x-2 text-xs text-gray-400">
//                 <Zap className="w-3 h-3" />
//                 <span>All systems operational</span>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     </>
//   );
// }

// import React, { useState } from 'react';
// import { 
//   Home, Send, Rocket, Heart, CreditCard, 
//   Settings, LogOut, ChevronLeft, ChevronRight,
//   Users, BarChart3, Shield,
//   Zap,
//   Database,
//   PieChart,
//   Menu,
//   X
// } from "lucide-react";

// export default function Sidebar({ onSelect, user, isCollapsed, onToggle, onLogout, selectedMenu }) { // Added selectedMenu prop
//   const [isMobileOpen, setIsMobileOpen] = useState(false);

//   const menus = [
//     { 
//       name: "PX Leads", 
//       key: "px", 
//       roles: ["advanced"],
//       icon: <Send className="w-5 h-5" />,
//       color: "text-blue-600",
//       activeColor: "text-white",
//       bgColor: "bg-blue-50",
//       activeBgColor: "bg-gradient-to-r from-blue-600 to-blue-700",
//       borderColor: "border-blue-200",
//       activeBorderColor: "border-blue-600",
//       description: "Aged leads management"
//     },
//     { 
//       name: "Turbodebt", 
//       key: "turbodebt", 
//       roles: ["default", "advanced"],
//       icon: <Rocket className="w-5 h-5" />,
//       color: "text-purple-600",
//       activeColor: "text-white",
//       bgColor: "bg-purple-50",
//       activeBgColor: "bg-gradient-to-r from-purple-600 to-purple-700",
//       borderColor: "border-purple-200",
//       activeBorderColor: "border-purple-600",
//       description: "Debt solution analytics"
//     },
//     { 
//       name: "Healthlift", 
//       key: "healtlift", 
//       roles: ["default", "advanced"],
//       icon: <Heart className="w-5 h-5" />,
//       color: "text-green-600",
//       activeColor: "text-white",
//       bgColor: "bg-green-50",
//       activeBgColor: "bg-gradient-to-r from-green-600 to-green-700",
//       borderColor: "border-green-200",
//       activeBorderColor: "border-green-600",
//       description: "Health insurance leads"
//     },
//     { 
//       name: "Credit & Savings", 
//       key: "cred/wisesaving", 
//       roles: ["default", "advanced"],
//       icon: <CreditCard className="w-5 h-5" />,
//       color: "text-orange-600",
//       activeColor: "text-white",
//       bgColor: "bg-orange-50",
//       activeBgColor: "bg-gradient-to-r from-orange-600 to-orange-700",
//       borderColor: "border-orange-200",
//       activeBorderColor: "border-orange-600",
//       description: "Credit trials & savings"
//     },
//   ];

//   const visibleMenus = menus.filter(menu => menu.roles.includes(user));

//   const handleMenuSelect = (key) => {
//     onSelect(key);
//     setIsMobileOpen(false);
//   };

//   const toggleMobileMenu = () => {
//     setIsMobileOpen(!isMobileOpen);
//   };

//   const handleLogout = () => {
//     if (window.confirm('Are you sure you want to logout?')) {
//       onLogout();
//     }
//   };

//   return (
//     <>
//       {/* Mobile Menu Button */}
//       <div className="lg:hidden fixed top-4 left-4 z-50">
//         <button
//           onClick={toggleMobileMenu}
//           className="p-2 bg-white rounded-xl shadow-lg border border-gray-200 text-gray-700"
//         >
//           {isMobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
//         </button>
//       </div>

//       {/* Overlay for mobile */}
//       {isMobileOpen && (
//         <div 
//           className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
//           onClick={() => setIsMobileOpen(false)}
//         />
//       )}

//       {/* Sidebar */}
//       <div className={`
//         fixed lg:static inset-y-0 left-0 z-40
//         bg-white shadow-2xl border-r border-gray-200 
//         transition-all duration-300 ease-in-out
//         flex flex-col
//         ${isCollapsed ? 'w-20' : 'w-64'}
//         ${isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
//       `}>
        
//         {/* Header */}
//         <div className="p-6 border-b border-gray-200">
//           <div className="flex items-center justify-between">
//             {!isCollapsed && (
//               <div className="flex items-center space-x-3">
//                 <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
//                   <BarChart3 className="w-5 h-5 text-white" />
//                 </div>
//                 <div>
//                   <h1 className="font-bold text-gray-900 text-lg">LeadMaster</h1>
//                   <p className="text-xs text-gray-500">Dashboard v2.1</p>
//                 </div>
//               </div>
//             )}
//             {isCollapsed && (
//               <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg mx-auto">
//                 <BarChart3 className="w-5 h-5 text-white" />
//               </div>
//             )}
//             <button
//               onClick={onToggle}
//               className="p-2 hover:bg-gray-100 rounded-xl transition-colors hidden lg:block"
//             >
//               {isCollapsed ? 
//                 <ChevronRight className="w-4 h-4 text-gray-600" /> : 
//                 <ChevronLeft className="w-4 h-4 text-gray-600" />
//               }
//             </button>
//           </div>
//         </div>

//         {/* User Info */}
//         {!isCollapsed && (
//           <div className="p-6 border-b border-gray-200">
//             <div className="flex items-center space-x-3">
//               <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center text-white font-bold shadow-lg">
//                 {user?.[0]?.toUpperCase() || "U"}
//               </div>
//               <div className="flex-1 min-w-0">
//                 <p className="font-semibold text-gray-900 text-sm truncate">
//                   {user === 'advanced' ? 'Advanced User' : 'Standard User'}
//                 </p>
//                 <p className="text-xs text-gray-500 truncate flex items-center">
//                   <Shield className="w-3 h-3 mr-1" />
//                   {user === 'advanced' ? 'Full Access' : 'Limited Access'}
//                 </p>
//               </div>
//             </div>
            
//             {/* Active Tab Indicator */}
//             {selectedMenu && !isCollapsed && (
//               <div className="mt-3 px-3 py-2 bg-gray-100 rounded-lg border border-gray-200">
//                 <div className="text-xs text-gray-600">Active Tab:</div>
//                 <div className="text-sm font-semibold text-gray-900 truncate">
//                   {menus.find(menu => menu.key === selectedMenu)?.name || selectedMenu}
//                 </div>
//               </div>
//             )}
//           </div>
//         )}

//         {/* Navigation */}
//         <nav className="flex-1 p-4 space-y-2">
//           {visibleMenus.map((menu) => {
//             const isActive = selectedMenu === menu.key;
//             return (
//               <button
//                 key={menu.key}
//                 onClick={() => handleMenuSelect(menu.key)}
//                 className={`
//                   w-full flex items-center space-x-3 p-4 rounded-2xl 
//                   transition-all duration-200 group relative
//                   border-2 hover:scale-105 hover:shadow-lg
//                   ${isCollapsed ? 'justify-center' : ''}
//                   ${isActive ? 
//                     `${menu.activeBgColor} ${menu.activeBorderColor} text-white shadow-lg scale-105` : 
//                     `${menu.bgColor} ${menu.borderColor} hover:${menu.bgColor.replace('bg-', 'bg-')}`
//                   }
//                 `}
//               >
//                 {/* Active Indicator Dot */}
//                 {isActive && !isCollapsed && (
//                   <div className="absolute -left-1 top-1/2 transform -translate-y-1/2 w-1 h-8 bg-current rounded-r-full"></div>
//                 )}

//                 {/* Icon */}
//                 <div className={`relative z-10 ${isActive ? menu.activeColor : menu.color}`}>
//                   {menu.icon}
//                 </div>

//                 {/* Text Content */}
//                 {!isCollapsed && (
//                   <div className="text-left flex-1 min-w-0 relative z-10">
//                     <div className={`font-semibold text-sm ${
//                       isActive ? 'text-white' : 'text-gray-900 group-hover:text-gray-800'
//                     }`}>
//                       {menu.name}
//                     </div>
//                     <div className={`text-xs mt-1 ${
//                       isActive ? 'text-blue-100' : 'text-gray-600'
//                     }`}>
//                       {menu.description}
//                     </div>
//                   </div>
//                 )}

//                 {/* Tooltip for collapsed state */}
//                 {isCollapsed && (
//                   <div className="absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50">
//                     {menu.name}
//                     {isActive && " ✓"}
//                   </div>
//                 )}

//                 {/* Active Checkmark for collapsed state */}
//                 {isCollapsed && isActive && (
//                   <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
//                 )}

//                 {/* Access Badge for PX */}
//                 {menu.key === 'px' && user === 'advanced' && !isCollapsed && (
//                   <div className={`px-2 py-1 rounded-full text-xs font-bold ${
//                     isActive ? 'bg-white text-blue-600' : 'bg-blue-600 text-white'
//                   }`}>
//                     PRO
//                   </div>
//                 )}
//               </button>
//             );
//           })}
//         </nav>

//         {/* Current Active Section */}
//         {/* {!isCollapsed && selectedMenu && (
//           <div className="p-4 border-t border-gray-200">
//             <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-2xl p-4 border border-gray-200">
//               <div className="flex items-center justify-between mb-2">
//                 <span className="text-xs font-medium text-gray-700">Current View</span>
//                 <BarChart3 className="w-3 h-3 text-gray-500" />
//               </div>
//               <div className="text-sm font-bold text-gray-900 truncate">
//                 {menus.find(menu => menu.key === selectedMenu)?.name || selectedMenu}
//               </div>
//               <div className="text-xs text-gray-600 mt-1 truncate">
//                 {menus.find(menu => menu.key === selectedMenu)?.description}
//               </div>
//             </div>
//           </div>
//         )} */}

//         {/* Stats Section */}
//         {/* {!isCollapsed && (
//           <div className="p-4 border-t border-gray-200">
//             <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-2xl p-4 border border-gray-200">
//               <div className="flex items-center justify-between mb-2">
//                 <span className="text-xs font-medium text-gray-700">Platforms</span>
//                 <Database className="w-3 h-3 text-gray-500" />
//               </div>
//               <div className="text-2xl font-bold text-gray-900">{visibleMenus.length}</div>
//               <div className="text-xs text-gray-600 mt-1">Active</div>
//             </div>
//           </div>
//         )} */}

//         {/* Footer Actions */}
//         <div className="p-4 border-t border-gray-200 space-y-2">
//           {/* Settings */}
//           <button className={`
//             w-full flex items-center space-x-3 p-3 rounded-xl 
//             hover:bg-gray-50 transition-colors group
//             ${isCollapsed ? 'justify-center' : ''}
//           `}>
//             <Settings className="w-5 h-5 text-gray-600" />
//             {!isCollapsed && (
//               <span className="font-medium text-gray-700">Settings</span>
//             )}
//             {isCollapsed && (
//               <div className="absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
//                 Settings
//               </div>
//             )}
//           </button>

//           {/* Logout */}
//           <button 
//             onClick={handleLogout}
//             className={`
//               w-full flex items-center space-x-3 p-3 rounded-xl 
//               hover:bg-red-50 transition-colors group text-red-600
//               ${isCollapsed ? 'justify-center' : ''}
//             `}
//           >
//             <LogOut className="w-5 h-5" />
//             {!isCollapsed && <span className="font-medium">Logout</span>}
//             {isCollapsed && (
//               <div className="absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
//                 Logout
//               </div>
//             )}
//           </button>
//         </div>

//         {/* Version Info */}
//         {!isCollapsed && (
//           <div className="p-4 border-t border-gray-200">
//             <div className="text-center">
//               <div className="text-xs text-gray-500 mb-1">LeadMaster v2.1</div>
//               <div className="flex items-center justify-center space-x-2 text-xs text-gray-400">
//                 <Zap className="w-3 h-3" />
//                 <span>All systems operational</span>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     </>
//   );
// }

import React, { useState } from 'react';
import { 
  Home, Send, Rocket, Heart, CreditCard, 
  Settings, LogOut, ChevronLeft, ChevronRight,
  Users, BarChart3, Shield,
  Zap,
  Database,
  PieChart,
  Menu,
  X
} from "lucide-react";

export default function Sidebar({ onSelect, user, isCollapsed, onToggle, onLogout, selectedMenu }) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const menus = [
    { 
      name: "PX Leads", 
      key: "px", 
      roles: ["advanced"],
      icon: <Send className="w-5 h-5" />,
      color: "text-blue-600",
      activeColor: "text-white",
      bgColor: "bg-blue-50",
      activeBgColor: "bg-gradient-to-r from-blue-600 to-blue-700",
      borderColor: "border-blue-200",
      activeBorderColor: "border-blue-600",
      description: "Aged leads management"
    },
    { 
      name: "Turbodebt", 
      key: "turbodebt", 
      roles: ["default", "advanced"],
      icon: <Rocket className="w-5 h-5" />,
      color: "text-purple-600",
      activeColor: "text-white",
      bgColor: "bg-purple-50",
      activeBgColor: "bg-gradient-to-r from-purple-600 to-purple-700",
      borderColor: "border-purple-200",
      activeBorderColor: "border-purple-600",
      description: "Debt solution analytics"
    },
    { 
      name: "Healthlift", 
      key: "healtlift", 
      roles: ["default", "advanced"],
      icon: <Heart className="w-5 h-5" />,
      color: "text-green-600",
      activeColor: "text-white",
      bgColor: "bg-green-50",
      activeBgColor: "bg-gradient-to-r from-green-600 to-green-700",
      borderColor: "border-green-200",
      activeBorderColor: "border-green-600",
      description: "Health insurance leads"
    },
    { 
      name: "Credit & Savings", 
      key: "cred/wisesaving", 
      roles: ["default", "advanced"],
      icon: <CreditCard className="w-5 h-5" />,
      color: "text-orange-600",
      activeColor: "text-white",
      bgColor: "bg-orange-50",
      activeBgColor: "bg-gradient-to-r from-orange-600 to-orange-700",
      borderColor: "border-orange-200",
      activeBorderColor: "border-orange-600",
      description: "Credit trials & savings"
    },
  ];

  const visibleMenus = menus.filter(menu => menu.roles.includes(user));

  const handleMenuSelect = (key) => {
    onSelect(key);
    setIsMobileOpen(false);
  };

  const toggleMobileMenu = () => {
    setIsMobileOpen(!isMobileOpen);
  };

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      onLogout();
    }
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <button
          onClick={toggleMobileMenu}
          className="p-2 bg-white rounded-xl shadow-lg border border-gray-200 text-gray-700"
        >
          {isMobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Overlay for mobile */}
      {isMobileOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar - Fixed height with independent scrolling */}
      <div className={`
        w-full h-full
        bg-white shadow-2xl border-r border-gray-200 
        flex flex-col
        ${isCollapsed ? 'w-20' : 'w-64'}
        ${isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        
        {/* Header - Fixed at top */}
        <div className="p-6 border-b border-gray-200 flex-shrink-0">
          <div className="flex items-center justify-between">
            {!isCollapsed && (
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                  <BarChart3 className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h1 className="font-bold text-gray-900 text-lg">LeadMaster</h1>
                  <p className="text-xs text-gray-500">Crossblade Media LLC</p>
                </div>
              </div>
            )}
            {isCollapsed && (
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg mx-auto">
                <BarChart3 className="w-5 h-5 text-white" />
              </div>
            )}
            <button
              onClick={onToggle}
              className="p-2 hover:bg-gray-100 rounded-xl transition-colors hidden lg:block"
            >
              {isCollapsed ? 
                <ChevronRight className="w-4 h-4 text-gray-600" /> : 
                <ChevronLeft className="w-4 h-4 text-gray-600" />
              }
            </button>
          </div>
        </div>

        {/* User Info - Fixed section */}
        {/* {!isCollapsed && (
          <div className="p-6 border-b border-gray-200 flex-shrink-0">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center text-white font-bold shadow-lg">
                {user?.[0]?.toUpperCase() || "U"}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-gray-900 text-sm truncate">
                  {user === 'advanced' ? 'Advanced User' : 'Standard User'}
                </p>
                <p className="text-xs text-gray-500 truncate flex items-center">
                  <Shield className="w-3 h-3 mr-1" />
                  {user === 'advanced' ? 'Full Access' : 'Limited Access'}
                </p>
              </div>
            </div>
            
            {/* Active Tab Indicator */}
            {/* {selectedMenu && !isCollapsed && (
              <div className="mt-3 px-3 py-2 bg-gray-100 rounded-lg border border-gray-200">
                <div className="text-xs text-gray-600">Active Tab:</div>
                <div className="text-sm font-semibold text-gray-900 truncate">
                  {menus.find(menu => menu.key === selectedMenu)?.name || selectedMenu}
                </div>
              </div>
            )}
          </div>
        )} */} 

        {/* Navigation - Scrollable area */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {visibleMenus.map((menu) => {
            const isActive = selectedMenu === menu.key;
            return (
              <button
                key={menu.key}
                onClick={() => handleMenuSelect(menu.key)}
                className={`
                  w-full flex items-center space-x-3 p-4 rounded-2xl 
                  transition-all duration-200 group relative
                  border-2 hover:scale-105 hover:shadow-lg
                  ${isCollapsed ? 'justify-center' : ''}
                  ${isActive ? 
                    `${menu.activeBgColor} ${menu.activeBorderColor} text-white shadow-lg scale-105` : 
                    `${menu.bgColor} ${menu.borderColor} hover:${menu.bgColor.replace('bg-', 'bg-')}`
                  }
                `}
              >
                {/* Active Indicator Dot */}
                {isActive && !isCollapsed && (
                  <div className="absolute -left-1 top-1/2 transform -translate-y-1/2 w-1 h-8 bg-current rounded-r-full"></div>
                )}

                {/* Icon */}
                <div className={`relative z-10 ${isActive ? menu.activeColor : menu.color}`}>
                  {menu.icon}
                </div>

                {/* Text Content */}
                {!isCollapsed && (
                  <div className="text-left flex-1 min-w-0 relative z-10">
                    <div className={`font-semibold text-sm ${
                      isActive ? 'text-white' : 'text-gray-900 group-hover:text-gray-800'
                    }`}>
                      {menu.name}
                    </div>
                    <div className={`text-xs mt-1 ${
                      isActive ? 'text-blue-100' : 'text-gray-600'
                    }`}>
                      {menu.description}
                    </div>
                  </div>
                )}

                {/* Tooltip for collapsed state */}
                {isCollapsed && (
                  <div className="absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50">
                    {menu.name}
                    {isActive && " ✓"}
                  </div>
                )}

                {/* Active Checkmark for collapsed state */}
                {isCollapsed && isActive && (
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                )}

                {/* Access Badge for PX */}
                {menu.key === 'px' && user === 'advanced' && !isCollapsed && (
                  <div className={`px-2 py-1 rounded-full text-xs font-bold ${
                    isActive ? 'bg-white text-blue-600' : 'bg-blue-600 text-white'
                  }`}>
                    PRO
                  </div>
                )}
              </button>
            );
          })}
        </nav>

        {/* Bottom Sections - Fixed at bottom */}
        <div className="flex-shrink-0">
          {/* Current Active Section */}
          {/* {!isCollapsed && selectedMenu && (
            <div className="p-4 border-t border-gray-200">
              <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-2xl p-4 border border-gray-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-medium text-gray-700">Current View</span>
                  <BarChart3 className="w-3 h-3 text-gray-500" />
                </div>
                <div className="text-sm font-bold text-gray-900 truncate">
                  {menus.find(menu => menu.key === selectedMenu)?.name || selectedMenu}
                </div>
                <div className="text-xs text-gray-600 mt-1 truncate">
                  {menus.find(menu => menu.key === selectedMenu)?.description}
                </div>
              </div>
            </div>
          )} */}

          {/* Stats Section */}
          {!isCollapsed && (
            <div className="p-4 border-t border-gray-200">
              <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-2xl p-4 border border-gray-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-medium text-gray-700">Platforms</span>
                  <Database className="w-3 h-3 text-gray-500" />
                </div>
                <div className="text-2xl font-bold text-gray-900">{visibleMenus.length}</div>
                <div className="text-xs text-gray-600 mt-1">Active</div>
              </div>
            </div>
          )}

          {/* Footer Actions */}
          <div className="p-4 border-t border-gray-200 space-y-2 bg-white">
            {/* Settings */}
            <button className={`
              w-full flex items-center space-x-3 p-3 rounded-xl 
              hover:bg-gray-50 transition-colors group
              ${isCollapsed ? 'justify-center' : ''}
            `}>
              <Settings className="w-5 h-5 text-gray-600" />
              {!isCollapsed && (
                <span className="font-medium text-gray-700">Settings</span>
              )}
              {isCollapsed && (
                <div className="absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  Settings
                </div>
              )}
            </button>

            {/* Logout */}
            <button 
              onClick={handleLogout}
              className={`
                w-full flex items-center space-x-3 p-3 rounded-xl 
                hover:bg-red-50 transition-colors group text-red-600
                ${isCollapsed ? 'justify-center' : ''}
              `}
            >
              <LogOut className="w-5 h-5" />
              {!isCollapsed && <span className="font-medium">Logout</span>}
              {isCollapsed && (
                <div className="absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  Logout
                </div>
              )}
            </button>
          </div>

          {/* Version Info */}
          {!isCollapsed && (
            <div className="p-4 border-t border-gray-200 bg-white">
              <div className="text-center">
                <div className="text-xs text-gray-500 mb-1">LeadMaster</div>
                <div className="flex items-center justify-center space-x-2 text-xs text-gray-400 flex-col">
                  <Zap className="w-3 h-3" />
                  <span>Crossblade Media LLC</span>
                  <span>All systems operational</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}