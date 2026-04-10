import React, { useState } from "react";
import {
   User,
   Lock,
   LogOut,
   AlertCircle,
   Loader2,
   CheckCircle2,
   LayoutDashboard,
   ShoppingBag,
   Users,
   Settings,
   TrendingUp,
   ArrowRight,
   Menu,
   X,
} from "lucide-react";

// --- MOCK API SERVICE ---
const mockApiLogin = async (email, password) => {
   return new Promise((resolve, reject) => {
      setTimeout(() => {
         if (email === "admin@shop.com" && password === "password123") {
            resolve({
               token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.fake_token_payload.signature",
               user: {
                  name: "Fraz Ahmed",
                  email: "admin@shop.com",
                  role: "Super Admin",
                  joined: "Dec 01, 2025",
                  status: "Active",
               },
            });
         } else {
            reject(new Error("Invalid credentials. Please try again."));
         }
      }, 1200);
   });
};

export default function App() {
   const [token, setToken] = useState(
      localStorage.getItem("jwt_token") || null,
   );
   const [user, setUser] = useState(
      JSON.parse(localStorage.getItem("user_data")) || null,
   );

   const handleLoginSuccess = (newToken, userData) => {
      setToken(newToken);
      setUser(userData);
      localStorage.setItem("jwt_token", newToken);
      localStorage.setItem("user_data", JSON.stringify(userData));
   };

   const handleLogout = () => {
      setToken(null);
      setUser(null);
      localStorage.removeItem("jwt_token");
      localStorage.removeItem("user_data");
   };

   return (
      <div className="min-h-screen flex flex-col font-sans text-zinc-900 bg-zinc-50 selection:bg-zinc-900 selection:text-white">
         {token && user ? (
            <Dashboard user={user} onLogout={handleLogout} />
         ) : (
            <Login onLoginSuccess={handleLoginSuccess} />
         )}
      </div>
   );
}

// --- LOGIN COMPONENT ---
function Login({ onLoginSuccess }) {
   const [email, setEmail] = useState("");
   const [password, setPassword] = useState("");
   const [error, setError] = useState("");
   const [isLoading, setIsLoading] = useState(false);

   const handleSubmit = async (e) => {
      e.preventDefault();
      setError("");
      setIsLoading(true);

      try {
         const response = await mockApiLogin(email, password);
         onLoginSuccess(response.token, response.user);
      } catch (err) {
         setError(err.message);
      } finally {
         setIsLoading(false);
      }
   };

   return (
      <div className="flex-1 flex items-center justify-center p-4 sm:p-6 lg:p-8">
         <div className="w-full max-w-md">
            <div className="text-center mb-8 lg:mb-10">
               <div className="inline-flex items-center justify-center w-12 h-12 bg-zinc-950 text-white rounded-xl mb-5 shadow-lg">
                  <Lock className="w-6 h-6" strokeWidth={2.5} />
               </div>
               <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-950">
                  Nexus Control
               </h2>
               <p className="text-zinc-500 mt-2 text-sm sm:text-base font-medium">
                  Authenticate to access the system
               </p>
            </div>

            <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-zinc-200">
               {error && (
                  <div className="mb-6 p-4 bg-red-50 border border-red-100 text-red-600 rounded-xl flex items-center gap-3 text-sm font-medium">
                     <AlertCircle className="w-5 h-5 flex-shrink-0" />
                     <p>{error}</p>
                  </div>
               )}

               <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
                  <div>
                     <label className="block text-sm font-semibold text-zinc-950 mb-2">
                        Email Address
                     </label>
                     <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                           <User className="h-5 w-5 text-zinc-400" />
                        </div>
                        <input
                           type="email"
                           required
                           className="block w-full pl-11 pr-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-zinc-950 focus:border-zinc-950 focus:bg-white text-sm sm:text-base transition-all duration-200 outline-none"
                           placeholder="admin@shop.com"
                           value={email}
                           onChange={(e) => setEmail(e.target.value)}
                        />
                     </div>
                  </div>

                  <div>
                     <label className="block text-sm font-semibold text-zinc-950 mb-2">
                        Password
                     </label>
                     <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                           <Lock className="h-5 w-5 text-zinc-400" />
                        </div>
                        <input
                           type="password"
                           required
                           className="block w-full pl-11 pr-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-zinc-950 focus:border-zinc-950 focus:bg-white text-sm sm:text-base transition-all duration-200 outline-none"
                           placeholder="••••••••"
                           value={password}
                           onChange={(e) => setPassword(e.target.value)}
                        />
                     </div>
                  </div>

                  <button
                     type="submit"
                     disabled={isLoading}
                     className="w-full flex justify-center items-center py-3.5 px-4 border border-transparent rounded-xl shadow-md text-sm sm:text-base font-bold text-white bg-zinc-950 hover:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-zinc-950 disabled:opacity-70 disabled:cursor-not-allowed transition-all active:scale-[0.98]"
                  >
                     {isLoading ? (
                        <>
                           <Loader2 className="animate-spin -ml-1 mr-2 h-5 w-5" />
                           Authenticating...
                        </>
                     ) : (
                        <>
                           Sign In <ArrowRight className="ml-2 w-4 h-4" />
                        </>
                     )}
                  </button>
               </form>
            </div>

            <div className="mt-8 text-center text-sm font-medium text-zinc-400">
               <p>
                  Demo Access:{" "}
                  <span className="text-zinc-600">admin@shop.com</span> /{" "}
                  <span className="text-zinc-600">password123</span>
               </p>
            </div>
         </div>
      </div>
   );
}

// --- DASHBOARD COMPONENT ---
function Dashboard({ user, onLogout }) {
   const [isSidebarOpen, setIsSidebarOpen] = useState(false);

   // Close sidebar when clicking a navigation item on mobile
   const handleNavClick = () => {
      if (window.innerWidth < 1024) {
         setIsSidebarOpen(false);
      }
   };

   return (
      <div className="flex h-[100dvh] overflow-hidden bg-zinc-50 relative">
         {/* Mobile Sidebar Overlay */}
         {isSidebarOpen && (
            <div
               className="fixed inset-0 z-40 bg-zinc-950/40 backdrop-blur-sm lg:hidden transition-opacity"
               onClick={() => setIsSidebarOpen(false)}
            />
         )}

         {/* Sidebar (Responsive) */}
         <aside
            className={`fixed inset-y-0 left-0 z-50 w-64 bg-zinc-950 flex flex-col transition-transform duration-300 ease-in-out lg:static lg:translate-x-0 ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
         >
            <div className="h-16 lg:h-20 flex items-center justify-between px-6 border-b border-zinc-800/50">
               <div className="flex items-center">
                  <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center mr-3 shadow-sm">
                     <span className="font-bold text-zinc-950 text-xl leading-none">
                        N
                     </span>
                  </div>
                  <span className="text-xl font-bold text-white tracking-tight">
                     Nexus
                  </span>
               </div>
               {/* Mobile Close Button */}
               <button
                  onClick={() => setIsSidebarOpen(false)}
                  className="lg:hidden p-1.5 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors"
               >
                  <X className="w-5 h-5" />
               </button>
            </div>

            {/* Cleaned up Navigation */}
            <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
               <NavItem
                  icon={<LayoutDashboard />}
                  label="Overview"
                  active
                  onClick={handleNavClick}
               />
               <NavItem
                  icon={<ShoppingBag />}
                  label="Orders"
                  onClick={handleNavClick}
               />
               <NavItem
                  icon={<Users />}
                  label="Customers"
                  onClick={handleNavClick}
               />
               <NavItem
                  icon={<Settings />}
                  label="Settings"
                  onClick={handleNavClick}
               />
            </nav>

            <div className="p-4 border-t border-zinc-800/50">
               <button
                  onClick={onLogout}
                  className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium text-zinc-400 rounded-xl hover:text-white hover:bg-zinc-900 transition-colors"
               >
                  <LogOut className="w-5 h-5" />
                  Sign Out
               </button>
            </div>
         </aside>

         {/* Main Content Area */}
         <div className="flex-1 flex flex-col overflow-hidden">
            {/* Top Header */}
            <header className="h-16 lg:h-20 bg-white border-b border-zinc-200 flex items-center justify-between px-4 lg:px-8 z-10 shrink-0">
               <div className="flex items-center gap-3">
                  {/* Mobile Hamburger Menu */}
                  <button
                     onClick={() => setIsSidebarOpen(true)}
                     className="p-2 -ml-2 text-zinc-600 hover:bg-zinc-100 rounded-lg lg:hidden transition-colors"
                  >
                     <Menu className="w-5 h-5" />
                  </button>
                  <h1 className="text-xl lg:text-2xl font-bold text-zinc-950 tracking-tight">
                     Overview
                  </h1>
                  <span className="hidden sm:inline-block px-2.5 py-1 text-xs font-semibold bg-zinc-100 text-zinc-600 rounded-md border border-zinc-200">
                     Admin View
                  </span>
               </div>
               <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-50 text-emerald-700 rounded-full text-[10px] sm:text-xs font-bold border border-emerald-200/60 shadow-sm">
                     <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                     <span className="hidden sm:inline">System Online</span>
                     <span className="sm:hidden">Online</span>
                  </div>
               </div>
            </header>

            {/* Dashboard Content */}
            <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
               <div className="max-w-6xl mx-auto space-y-6 lg:space-y-8">
                  {/* Stats Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
                     <StatCard
                        title="Total Revenue"
                        value="$45,231"
                        trend="+20.1%"
                        icon={<TrendingUp />}
                     />
                     <StatCard
                        title="Active Orders"
                        value="356"
                        trend="+12.5%"
                        icon={<ShoppingBag />}
                     />
                     <StatCard
                        title="Total Users"
                        value="12,890"
                        trend="+4.2%"
                        icon={<Users />}
                     />
                  </div>

                  {/* Profile Section */}
                  <div className="bg-white rounded-2xl shadow-sm border border-zinc-200 overflow-hidden">
                     <div className="px-4 sm:px-6 lg:px-8 py-5 lg:py-6 border-b border-zinc-100 flex justify-between items-center bg-zinc-50/50">
                        <div>
                           <h3 className="text-base lg:text-lg font-bold text-zinc-950">
                              Identity Verification
                           </h3>
                           <p className="text-xs lg:text-sm text-zinc-500 font-medium mt-0.5 lg:mt-1">
                              Validated via secure JWT session.
                           </p>
                        </div>
                        <CheckCircle2 className="w-6 h-6 lg:w-8 lg:h-8 text-zinc-300 hidden sm:block" />
                     </div>

                     <div className="p-4 sm:p-6 lg:p-8">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 lg:gap-y-8 gap-x-8 lg:gap-x-12">
                           <ProfileField label="Full Name" value={user.name} />
                           <ProfileField
                              label="Email Address"
                              value={user.email}
                           />

                           <div>
                              <p className="text-xs lg:text-sm font-semibold text-zinc-500 mb-1">
                                 Clearance Level
                              </p>
                              <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs lg:text-sm font-bold bg-zinc-950 text-white shadow-sm">
                                 {user.role}
                              </span>
                           </div>

                           <ProfileField
                              label="Account Since"
                              value={user.joined}
                           />
                        </div>
                     </div>
                  </div>
               </div>
            </main>
         </div>
      </div>
   );
}

// --- SUB-COMPONENTS FOR DASHBOARD ---
function NavItem({ icon, label, active, onClick }) {
   return (
      <button
         onClick={onClick}
         className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
            active
               ? "bg-white text-zinc-950 shadow-sm"
               : "text-zinc-400 hover:text-white hover:bg-zinc-800/50"
         }`}
      >
         {React.cloneElement(icon, { className: "w-5 h-5" })}
         {label}
      </button>
   );
}

function StatCard({ title, value, trend, icon }) {
   return (
      <div className="bg-white p-5 lg:p-6 rounded-2xl shadow-sm border border-zinc-200 hover:shadow-md transition-shadow">
         <div className="flex justify-between items-start mb-3 lg:mb-4">
            <p className="text-xs lg:text-sm font-semibold text-zinc-500">
               {title}
            </p>
            <div className="p-2 bg-zinc-100 rounded-lg text-zinc-600">
               {React.cloneElement(icon, {
                  className: "w-4 h-4 lg:w-5 lg:h-5",
               })}
            </div>
         </div>
         <div className="flex items-baseline gap-2">
            <h4 className="text-2xl lg:text-3xl font-extrabold text-zinc-950 tracking-tight">
               {value}
            </h4>
            <span className="text-xs lg:text-sm font-bold text-emerald-600">
               {trend}
            </span>
         </div>
      </div>
   );
}

function ProfileField({ label, value }) {
   return (
      <div>
         <p className="text-xs lg:text-sm font-semibold text-zinc-500 mb-1">
            {label}
         </p>
         <p className="text-sm lg:text-base font-bold text-zinc-950 break-all sm:break-normal">
            {value}
         </p>
      </div>
   );
}
