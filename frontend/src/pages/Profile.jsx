import { useAuthStore } from "../store/useAuthStore";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

const Profile = () => {
  const { authUser, updateProfile, isUpdatingProfile } = useAuthStore();
  const navigate = useNavigate();

  const [profilePic, setProfilePic] = useState("");

  useEffect(() => {
    if (!authUser) navigate("/login");
  }, [authUser, navigate]);

  const handleUpdate = async () => {
    if (!profilePic) return;
    await updateProfile({ profilePic });
  };

  if (!authUser) return null;

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center">

      <div className="bg-gray-800 p-8 rounded-xl w-96 shadow-lg text-white">

        <h2 className="text-2xl font-bold text-center mb-6">
          My Profile
        </h2>

        <div className="flex flex-col items-center mb-6">
          <img
            src={authUser.profilePic || "https://i.pravatar.cc/150"}
            className="w-28 h-28 rounded-full border-4 border-cyan-400 mb-3"
            alt="profile"
          />

          <p className="text-lg font-semibold">{authUser.fullName}</p>
          <p className="text-sm text-gray-400">{authUser.email}</p>
        </div>

        {/* Update Profile Picture */}
        <input
          type="text"
          placeholder="Paste new profile image URL"
          className="w-full p-3 mb-4 rounded bg-gray-700 outline-none"
          value={profilePic}
          onChange={(e) => setProfilePic(e.target.value)}
        />

        <button
          onClick={handleUpdate}
          disabled={isUpdatingProfile}
          className="w-full bg-cyan-400 text-black py-3 rounded hover:bg-cyan-500 disabled:opacity-50"
        >
          {isUpdatingProfile ? "Updating..." : "Update Profile"}
        </button>

      </div>

    </div>
  );
};

export default Profile;
