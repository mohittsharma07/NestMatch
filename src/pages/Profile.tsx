import { useEffect, useState } from "react";
import { collection, getDocs, query, where } from "firebase/firestore";

import { auth, db } from "../firebase";

const Profile = () => {
  const user = auth.currentUser;

  const [myRooms, setMyRooms] = useState(0);
  const [myRoommates, setMyRoommates] = useState(0);
  const [savedRooms, setSavedRooms] = useState(0);
  const [savedRoommates, setSavedRoommates] = useState(0);

  useEffect(() => {
    if (!user) return;

    const fetchProfile = async () => {
      try {
        const roomSnap = await getDocs(
          query(collection(db, "rooms"), where("ownerId", "==", user.uid)),
        );

        setMyRooms(roomSnap.size);

        const roommateSnap = await getDocs(
          query(collection(db, "roommates"), where("ownerId", "==", user.uid)),
        );

        setMyRoommates(roommateSnap.size);

        const savedRoomSnap = await getDocs(
          query(collection(db, "savedRooms"), where("userId", "==", user.uid)),
        );

        setSavedRooms(savedRoomSnap.size);

        const savedRoommateSnap = await getDocs(
          query(
            collection(db, "savedRoommates"),
            where("userId", "==", user.uid),
          ),
        );

        setSavedRoommates(savedRoommateSnap.size);
      } catch (error) {
        console.error(error);
      }
    };

    fetchProfile();
  }, [user]);

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white px-6 py-10">
      <div className="max-w-5xl mx-auto">
        
        {/* PROFILE HEADER */}

        <div className="bg-[#151515] border border-gray-800 rounded-3xl p-8">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="w-32 h-32 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 flex items-center justify-center text-5xl font-bold">
              {user?.email?.charAt(0).toUpperCase()}
            </div>

            <div className="flex-1">
              <h1 className="text-4xl font-bold">My Profile</h1>

              <p className="text-gray-400 mt-3">{user?.email}</p>

              <div className="mt-4 inline-flex items-center gap-2 bg-green-900/30 text-green-400 px-4 py-2 rounded-full">
                ✅ Verified Account
              </div>
            </div>
          </div>
        </div>

        {/* ACCOUNT INFORMATION */}

        <div className="bg-[#151515] border border-gray-800 rounded-3xl p-8 mt-8">
          <h2 className="text-2xl font-bold mb-6">Account Information</h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <p className="text-gray-400">Email Address</p>

              <p className="mt-2 text-lg">{user?.email}</p>
            </div>

            <div>
              <p className="text-gray-400">User ID</p>

              <p className="mt-2 break-all">{user?.uid}</p>
            </div>
          </div>
        </div>

        {/* MY STATISTICS */}

        <h2 className="text-3xl font-bold mt-12 mb-6">My Statistics</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-[#151515] rounded-3xl p-6 border border-gray-800">
            <h3 className="text-gray-400">Rooms Posted</h3>

            <p className="text-4xl font-bold text-purple-400 mt-3">{myRooms}</p>
          </div>

          <div className="bg-[#151515] rounded-3xl p-6 border border-gray-800">
            <h3 className="text-gray-400">Roommate Posts</h3>

            <p className="text-4xl font-bold text-blue-400 mt-3">
              {myRoommates}
            </p>
          </div>

          <div className="bg-[#151515] rounded-3xl p-6 border border-gray-800">
            <h3 className="text-gray-400">Saved Rooms</h3>

            <p className="text-4xl font-bold text-green-400 mt-3">
              {savedRooms}
            </p>
          </div>

          <div className="bg-[#151515] rounded-3xl p-6 border border-gray-800">
            <h3 className="text-gray-400">Saved Roommates</h3>

            <p className="text-4xl font-bold text-pink-400 mt-3">
              {savedRoommates}
            </p>
          </div>
        </div>

        {/* ACCOUNT STATUS */}
        <div className="mt-12 bg-[#151515] border border-gray-800 rounded-3xl p-8">
          <h2 className="text-2xl font-bold mb-6">Account Status</h2>

          <div className="space-y-5">
            <div className="flex justify-between items-center border-b border-gray-800 pb-4">
              <span className="text-gray-400">Email Verification</span>
              <span className="text-green-400 font-semibold">
                {user?.emailVerified ? "Verified ✅" : "Not Verified ❌"}
              </span>
            </div>

            <div className="flex justify-between items-center border-b border-gray-800 pb-4">
              <span className="text-gray-400">Current Login</span>
              <span className="text-blue-400 font-semibold">Active</span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-gray-400">NestMatch Account</span>
              <span className="text-purple-400 font-semibold">Free Plan</span>
            </div>
          </div>
        </div>

        {/* C0MMING SOON */}

        <div className="mt-12 bg-gradient-to-r from-purple-900/40 to-blue-900/40 border border-purple-700 rounded-3xl p-8">
          <h2 className="text-2xl font-bold">🚀 Coming Soon</h2>

          <div className="grid md:grid-cols-2 gap-4 mt-6">
            <div className="bg-[#1A1A1A] rounded-2xl p-5">
              <h3 className="font-semibold">✏️ Edit Profile</h3>
              <p className="text-gray-400 mt-2 text-sm">
                Update your name, bio and profile photo.
              </p>
            </div>

            <div className="bg-[#1A1A1A] rounded-2xl p-5">
              <h3 className="font-semibold">🔔 Notifications</h3>
              <p className="text-gray-400 mt-2 text-sm">
                Get notified when someone matches with you.
              </p>
            </div>

            <div className="bg-[#1A1A1A] rounded-2xl p-5">
              <h3 className="font-semibold">🔒 Privacy</h3>
              <p className="text-gray-400 mt-2 text-sm">
                Manage account privacy and visibility.
              </p>
            </div>

            <div className="bg-[#1A1A1A] rounded-2xl p-5">
              <h3 className="font-semibold">🌙 Theme Settings</h3>
              <p className="text-gray-400 mt-2 text-sm">
                Dark mode customization coming soon.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
