import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { axiosInstance } from "../lib/axios";

export default function Navbar() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axiosInstance.get("/auth/check");
        setUser(res.data);
      } catch {
        setUser(null);
      }
    };

    fetchUser();
  }, []);

  const logout = async () => {
    await axiosInstance.post("/auth/logout");
    setUser(null);
  };

  return (
    <nav className="bg-slate-900 text-white px-8 py-4 flex justify-between items-center shadow-lg">

      <Link to="/" className="text-2xl font-bold text-cyan-400">
        ChronicleMap
      </Link>

      <div className="flex gap-6 items-center">

        <Link to="/" className="hover:text-cyan-400">Home</Link>
        <Link to="/about" className="hover:text-cyan-400">About</Link>

        {!user ? (
          <>
            <Link
              to="/login"
              className="border border-cyan-400 px-4 py-1 rounded hover:bg-cyan-400 hover:text-black"
            >
              Login
            </Link>

            <Link
              to="/join"
              className="bg-cyan-400 text-black px-4 py-1 rounded hover:bg-cyan-500"
            >
              Join
            </Link>
          </>
        ) : (
          <div className="flex items-center gap-4">

            <Link to="/profile">
              <img
                src={user.profilePic || "https://i.pravatar.cc/40"}
                className="w-10 h-10 rounded-full border-2 border-cyan-400"
                alt="profile"
              />
            </Link>

            <button
              onClick={logout}
              className="text-red-400 hover:text-red-500"
            >
              Logout
            </button>

          </div>
        )}

      </div>
    </nav>
  );
}
