import { useState } from "react";
import { useNavigate } from "react-router-dom";  // ✅ make sure this is imported
import api from "../api/axios";  // ✅ axios instance

export default function LoginPage() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); // ✅ prevent page refresh
    setError("");

    try {
      const res = await api.post("/auth/login", formData);

      // ✅ Save token + user
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      // ✅ Navigate based on role
      if (res.data.user.role === "entrepreneur") {
        navigate("/admin");
      } else {
        navigate("/");
      }
    } catch (err) {
      console.error("Login Error:", err.response?.data || err.message);
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-white">
      <div className="w-full max-w-md p-8 space-y-6 bg-[#e26136] rounded-2xl shadow-lg">
        <h2 className="text-3xl font-bold text-center text-black">Login</h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-white">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-2 mt-1 text-[#e26136] bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-white"
              placeholder="you@example.com"
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-white">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="w-full px-4 py-2 mt-1 text-[#e26136] bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-white"
              placeholder="••••••••"
              required
            />
          </div>

          {/* Error Message */}
          {error && (
            <p className="text-sm text-center text-red-700 font-semibold">{error}</p>
          )}

          {/* Button */}
          <button
            type="submit"
            className="w-full py-2 font-semibold text-[#e26136] bg-white rounded-lg shadow hover:bg-[#f2f2f2] transition"
          >
            Sign In
          </button>
        </form>

        <p className="text-sm text-center text-black">
          Don’t have an account?{" "}
          <a href="/signup" className="underline text-black">
            Sign up
          </a>
        </p>
      </div>
    </div>
  );
}




// export default function LoginPage() {
//   const [formData, setFormData] = useState({ email: "", password: "" });
//   const [error, setError] = useState("");
//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");

//     try {
//       const res = await api.post("/api/auth/login", formData);

//       // Save token + user in localStorage
//       localStorage.setItem("token", res.data.token);
//       localStorage.setItem("user", JSON.stringify(res.data.user));

//       // redirect to admin dashboard (or role-based route later)
//       navigate("/admin");
//     } catch (err) {
//       console.error(err);
//       setError(err.response?.data?.message || "Login failed");
//     }
//   };

//   return (
//     <div className="flex items-center justify-center min-h-screen bg-white">
//       <div className="w-full max-w-md p-8 space-y-6 bg-[#e26136] rounded-2xl shadow-lg">
//         <h2 className="text-3xl font-bold text-center text-black">Login</h2>

//         <form onSubmit={handleSubmit} className="space-y-5">
//           <div>
//             <label className="block text-sm font-medium text-white">Email</label>
//             <input
//               type="email"
//               name="email"
//               value={formData.email}
//               onChange={handleChange}
//               className="w-full px-4 py-2 mt-1 text-[#e26136] bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-white"
//               placeholder="you@example.com"
//               required
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-white">Password</label>
//             <input
//               type="password"
//               name="password"
//               value={formData.password}
//               onChange={handleChange}
//               className="w-full px-4 py-2 mt-1 text-[#e26136] bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-white"
//               placeholder="••••••••"
//               required
//             />
//           </div>

//           {error && (
//             <p className="text-sm text-center text-red-700 font-semibold">{error}</p>
//           )}

//           <button
//             type="submit"
//             className="w-full py-2 font-semibold text-[#e26136] bg-white rounded-lg shadow hover:bg-[#f2f2f2] transition"
//           >
//             Sign In
//           </button>
//         </form>

//         <p className="text-sm text-center text-black">
//           Don’t have an account?{" "}
//           <a href="/signup" className="underline text-black">
//             Sign up
//           </a>
//         </p>
//       </div>
//     </div>
//   );
// }



// // export default function LoginPage() {
// //   return (
// //     <div className="flex items-center justify-center min-h-screen bg-white">
// //       <div className="w-full max-w-md p-8 space-y-6 bg-[#e26136] rounded-2xl shadow-lg">
// //         <h2 className="text-3xl font-bold text-center text-black">Login</h2>

// //         <form className="space-y-5">
// //           <div>
// //             <label className="block text-sm font-medium text-white">Email</label>
// //             <input
// //               type="email"
// //               className="w-full px-4 py-2 mt-1 text-[#e26136] bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-white"
// //               placeholder="you@example.com"
// //               required
// //             />
// //           </div>

// //           <div>
// //             <label className="block text-sm font-medium text-white">Password</label>
// //             <input
// //               type="password"
// //               className="w-full px-4 py-2 mt-1 text-[#e26136] bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-white"
// //               placeholder="••••••••"
// //               required
// //             />
// //           </div>

// //           <button
// //             type="submit"
// //             className="w-full py-2 font-semibold text-[#e26136] bg-white rounded-lg shadow hover:bg-[#f2f2f2] transition"
// //           >
// //             Sign In
// //           </button>
// //         </form>

// //         <p className="text-sm text-center text-black">
// //           Don’t have an account?{" "}
// //           <a href="#" className="underline text-black">
// //             Sign up
// //           </a>
// //         </p>
// //       </div>
// //     </div>
// //   );
// // }
