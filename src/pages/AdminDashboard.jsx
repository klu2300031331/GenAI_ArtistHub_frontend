import { useState, useEffect } from "react";
import { Home, Users, Package, ShoppingCart, BarChart3, Shield } from "lucide-react";
import api from "../api/axios"; // Axios instance we created

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [users, setUsers] = useState([]);
  const [stats, setStats] = useState({
    users: 0,
    artisans: 0,
    products: 0,
    orders: 0,
  });

  // Fetch user stats
  useEffect(() => {
    async function fetchStats() {
      try {
        const res = await api.get("/admin/stats"); // backend route for stats
        setStats(res.data);
      } catch (err) {
        console.error("Failed to fetch stats:", err);
      }
    }
    fetchStats();
  }, []);

  // Fetch users list when "users" tab is active
  useEffect(() => {
    if (activeTab === "users") {
      async function fetchUsers() {
        try {
          const res = await api.get("/admin/users"); // backend route for users
          setUsers(res.data.users);
        } catch (err) {
          console.error("Failed to fetch users:", err);
        }
      }
      fetchUsers();
    }
  }, [activeTab]);

  const menu = [
    { id: "dashboard", label: "Dashboard", icon: <Home /> },
    { id: "users", label: "Users", icon: <Users /> },
    { id: "content", label: "Content", icon: <Package /> },
    { id: "orders", label: "Orders", icon: <ShoppingCart /> },
    { id: "analytics", label: "Analytics", icon: <BarChart3 /> },
    { id: "reports", label: "Reports", icon: <Shield /> },
  ];

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-md p-4">
        <h1 className="text-xl font-bold mb-6">Admin Panel</h1>
        <nav className="space-y-2">
          {menu.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center w-full p-2 rounded-lg ${
                activeTab === item.id ? "bg-blue-600 text-white" : "hover:bg-blue-100"
              }`}
            >
              <span className="mr-2">{item.icon}</span> {item.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6 overflow-y-auto">
        {activeTab === "dashboard" && (
          <div>
            <h2 className="text-2xl font-bold mb-4">Platform Overview</h2>
            <div className="grid grid-cols-4 gap-4">
              <div className="bg-white p-4 rounded-xl shadow">Users: {stats.users}</div>
              <div className="bg-white p-4 rounded-xl shadow">Artisans: {stats.artisans}</div>
              <div className="bg-white p-4 rounded-xl shadow">Products: {stats.products}</div>
              <div className="bg-white p-4 rounded-xl shadow">Orders: {stats.orders}</div>
            </div>
          </div>
        )}

        {activeTab === "users" && (
          <div>
            <h2 className="text-xl font-bold mb-4">Manage Users</h2>
            <table className="w-full bg-white shadow rounded-xl">
              <thead>
                <tr className="border-b">
                  <th className="p-3 text-left">Username</th>
                  <th className="p-3 text-left">Role</th>
                  <th className="p-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user._id} className="border-b">
                    <td className="p-3">{user.name}</td>
                    <td className="p-3">{user.role}</td>
                    <td className="p-3">
                      <button className="px-3 py-1 bg-yellow-500 text-white rounded mr-2">
                        Suspend
                      </button>
                      {user.role === "artisan" && (
                        <button className="px-3 py-1 bg-green-500 text-white rounded">Verify</button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === "content" && <div>📦 Product & Story Moderation</div>}
        {activeTab === "orders" && <div>🛒 Orders Management</div>}
        {activeTab === "analytics" && <div>📊 Platform Analytics</div>}
        {activeTab === "reports" && <div>🛡 User Reports / Flagged Content</div>}
      </div>
    </div>
  );
}








// import { useState } from "react";
// import { Home, Users, Package, ShoppingCart, BarChart3, Shield } from "lucide-react";

// export default function AdminDashboard() {
//   const [activeTab, setActiveTab] = useState("dashboard");

//   const menu = [
//     { id: "dashboard", label: "Dashboard", icon: <Home /> },
//     { id: "users", label: "Users", icon: <Users /> },
//     { id: "content", label: "Content", icon: <Package /> },
//     { id: "orders", label: "Orders", icon: <ShoppingCart /> },
//     { id: "analytics", label: "Analytics", icon: <BarChart3 /> },
//     { id: "reports", label: "Reports", icon: <Shield /> },
//   ];

//   return (
//     <div className="flex h-screen bg-gray-100">
//       {/* Sidebar */}
//       <div className="w-64 bg-white shadow-md p-4">
//         <h1 className="text-xl font-bold mb-6">Admin Panel</h1>
//         <nav className="space-y-2">
//           {menu.map(item => (
//             <button
//               key={item.id}
//               onClick={() => setActiveTab(item.id)}
//               className={`flex items-center w-full p-2 rounded-lg 
//                 ${activeTab === item.id ? "bg-blue-600 text-white" : "hover:bg-blue-100"}`}
//             >
//               <span className="mr-2">{item.icon}</span> {item.label}
//             </button>
//           ))}
//         </nav>
//       </div>

//       {/* Main Content */}
//       <div className="flex-1 p-6 overflow-y-auto">
//         {activeTab === "dashboard" && (
//           <div>
//             <h2 className="text-2xl font-bold mb-4">Platform Overview</h2>
//             <div className="grid grid-cols-4 gap-4">
//               <div className="bg-white p-4 rounded-xl shadow">Users: 1,230</div>
//               <div className="bg-white p-4 rounded-xl shadow">Artisans: 340</div>
//               <div className="bg-white p-4 rounded-xl shadow">Products: 920</div>
//               <div className="bg-white p-4 rounded-xl shadow">Orders: 1,540</div>
//             </div>
//           </div>
//         )}

//         {activeTab === "users" && (
//           <div>
//             <h2 className="text-xl font-bold mb-4">Manage Users</h2>
//             <table className="w-full bg-white shadow rounded-xl">
//               <thead>
//                 <tr className="border-b">
//                   <th className="p-3 text-left">Username</th>
//                   <th className="p-3 text-left">Role</th>
//                   <th className="p-3">Actions</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 <tr className="border-b">
//                   <td className="p-3">AriaPatel</td>
//                   <td className="p-3">Artisan</td>
//                   <td className="p-3">
//                     <button className="px-3 py-1 bg-yellow-500 text-white rounded mr-2">Suspend</button>
//                     <button className="px-3 py-1 bg-green-500 text-white rounded">Verify</button>
//                   </td>
//                 </tr>
//                 <tr>
//                   <td className="p-3">JamesChen</td>
//                   <td className="p-3">Buyer</td>
//                   <td className="p-3">
//                     <button className="px-3 py-1 bg-yellow-500 text-white rounded mr-2">Suspend</button>
//                   </td>
//                 </tr>
//               </tbody>
//             </table>
//           </div>
//         )}

//         {activeTab === "content" && <div>📦 Product & Story Moderation</div>}
//         {activeTab === "orders" && <div>🛒 Orders Management</div>}
//         {activeTab === "analytics" && <div>📊 Platform Analytics</div>}
//         {activeTab === "reports" && <div>🛡 User Reports / Flagged Content</div>}
//       </div>
//     </div>
//   );
// }
