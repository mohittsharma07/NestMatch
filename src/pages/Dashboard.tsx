import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  collection,
  getDocs,
  query,
  where,
  deleteDoc,
  doc,
} from "firebase/firestore";

import { auth, db } from "../firebase";

// INTERFACE

interface Room {
  id: string;
  title: string;
  city: string;
  rent: number;
}

interface Roommate {
  id: string;
  name: string;
  city: string;
  budget: number;
  food: string;
  lifestyle: string;
}

const Dashboard = () => {
  const user = auth.currentUser;

  //  STATUS

  const [myRooms, setMyRooms] = useState(0);
  const [myRoommates, setMyRoommates] = useState(0);
  const [savedRooms, setSavedRooms] = useState(0);
  const [savedRoommates, setSavedRoommates] = useState(0);

  const [latestRooms, setLatestRooms] = useState<Room[]>([]);
  const [latestRoommates, setLatestRoommates] = useState<Roommate[]>([]);

  const [loading, setLoading] = useState(true);

  // DELETE ROOM

  const handleDeleteRoom = async (id: string) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this room?",
    );

    if (!confirmDelete) return;

    try {
      await deleteDoc(doc(db, "rooms", id));

      setLatestRooms((prev) => prev.filter((room) => room.id !== id));

      setMyRooms((prev) => prev - 1);

      alert("Room deleted successfully ✅");
    } catch (error) {
      console.error(error);
      alert("Failed to delete room ❌");
    }
  };

  //  DELETE ROOMMATE

  const handleDeleteRoommate = async (id: string) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this roommate post?",
    );

    if (!confirmDelete) return;

    try {
      await deleteDoc(doc(db, "roommates", id));

      setLatestRoommates((prev) => prev.filter((person) => person.id !== id));

      setMyRoommates((prev) => prev - 1);

      alert("Roommate post deleted successfully ✅");
    } catch (error) {
      console.error(error);
      alert("Failed to delete roommate post ❌");
    }
  };

  // FETCH DASHBOARD DATA

  useEffect(() => {
    if (!user) return;

    const fetchData = async () => {
      try {
        const roomSnap = await getDocs(
          query(collection(db, "rooms"), where("ownerId", "==", user.uid)),
        );

        setMyRooms(roomSnap.size);

        const latestRoomSnap = await getDocs(
          query(collection(db, "rooms"), where("ownerId", "==", user.uid)),
        );

        setLatestRooms(
          latestRoomSnap.docs.map((doc) => ({
            id: doc.id,
            ...(doc.data() as Omit<Room, "id">),
          })),
        );

        // MY ROOMMATES

        const roommateSnap = await getDocs(
          query(collection(db, "roommates"), where("ownerId", "==", user.uid)),
        );

        setMyRoommates(roommateSnap.size);

        const latestRoommateSnap = await getDocs(
          query(collection(db, "roommates"), where("ownerId", "==", user.uid)),
        );

        setLatestRoommates(
          latestRoommateSnap.docs.map((doc) => ({
            id: doc.id,
            ...(doc.data() as Omit<Roommate, "id">),
          })),
        );

        // SAVED ROOM

        const savedRoomSnap = await getDocs(
          query(collection(db, "savedRooms"), where("userId", "==", user.uid)),
        );

        setSavedRooms(savedRoomSnap.size);

        // SAVED ROOMMATES

        const savedRoommateSnap = await getDocs(
          query(
            collection(db, "savedRoommates"),
            where("userId", "==", user.uid),
          ),
        );

        setSavedRoommates(savedRoommateSnap.size);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center text-white text-2xl">
        Loading Dashboard...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white px-6 py-10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="w-28 h-28 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 flex items-center justify-center text-5xl font-bold shadow-lg">
            {user?.email?.charAt(0).toUpperCase()}
          </div>

          <div>
            <h1 className="text-5xl font-bold">Dashboard</h1>

            <p className="text-gray-400 mt-3">Welcome Back 👋</p>

            <p className="text-purple-400 mt-2 text-lg">{user?.email}</p>
          </div>
        </div>

        {/* STATUS CARDS */}

        <div className="grid md:grid-cols-4 gap-6 mt-14">
          <div className="bg-[#151515] border border-gray-800 hover:border-purple-500 transition rounded-3xl p-6">
            <h3 className="text-gray-400">My Rooms</h3>

            <p className="text-4xl font-bold text-purple-400 mt-3">{myRooms}</p>
          </div>

          <div className="bg-[#151515] border border-gray-800 hover:border-blue-500 transition rounded-3xl p-6">
            <h3 className="text-gray-400">My Roommate Posts</h3>

            <p className="text-4xl font-bold text-blue-400 mt-3">
              {myRoommates}
            </p>
          </div>

          <div className="bg-[#151515] border border-gray-800 hover:border-green-500 transition rounded-3xl p-6">
            <h3 className="text-gray-400">Saved Rooms</h3>

            <p className="text-4xl font-bold text-green-400 mt-3">
              {savedRooms}
            </p>
          </div>

          <div className="bg-[#151515] border border-gray-800 hover:border-pink-500 transition rounded-3xl p-6">
            <h3 className="text-gray-400">Saved Roommates</h3>

            <p className="text-4xl font-bold text-pink-400 mt-3">
              {savedRoommates}
            </p>
          </div>
        </div>

        {/* QUICK ACTION */}

        <h2 className="text-3xl font-bold mt-16 mb-6">Quick Actions</h2>

        <div className="grid md:grid-cols-3 gap-6">
          <Link
            to="/add-room"
            className="bg-gradient-to-r from-purple-600 to-purple-700 hover:scale-105 transition duration-300 rounded-3xl p-8 text-center"
          >
            <div className="text-5xl">🏠</div>

            <h3 className="text-2xl font-bold mt-5">Post Room</h3>

            <p className="text-gray-200 mt-3">Add a new room listing</p>
          </Link>

          <Link
            to="/add-roommate"
            className="bg-gradient-to-r from-blue-600 to-blue-700 hover:scale-105 transition duration-300 rounded-3xl p-8 text-center"
          >
            <div className="text-5xl">👤</div>

            <h3 className="text-2xl font-bold mt-5">Need Roommate</h3>

            <p className="text-gray-200 mt-3">Post your roommate requirement</p>
          </Link>

          <Link
            to="/match-finder"
            className="bg-gradient-to-r from-green-600 to-green-700 hover:scale-105 transition duration-300 rounded-3xl p-8 text-center"
          >
            <div className="text-5xl">❤️</div>

            <h3 className="text-2xl font-bold mt-5">Match Finder</h3>

            <p className="text-gray-200 mt-3">Find your perfect roommate</p>
          </Link>
        </div>

        <div className="mt-16">
          <h2 className="text-3xl font-bold mb-6">My Rooms</h2>

          {latestRooms.length > 0 ? (
            <div className="grid md:grid-cols-3 gap-6">
              {latestRooms.map((room) => (
                <div
                  key={room.id}
                  className="bg-[#151515] border border-gray-800 hover:border-purple-500 transition rounded-3xl p-6"
                >
                  <h3 className="text-2xl font-bold">{room.title}</h3>

                  <p className="text-gray-400 mt-3">📍 {room.city}</p>

                  <p className="text-green-400 text-3xl font-bold mt-4">
                    ₹{room.rent}
                  </p>

                  <div className="flex gap-3 mt-6">
                    <Link
                      to={`/room-details/${room.id}`}
                      className="flex-1 text-center bg-gray-700 hover:bg-gray-600 transition py-2 rounded-xl"
                    >
                      View
                    </Link>

                    <Link
                      to={`/edit-room/${room.id}`}
                      className="flex-1 text-center bg-blue-600 hover:bg-blue-700 transition py-2 rounded-xl"
                    >
                      Edit
                    </Link>

                    <button
                      onClick={() => handleDeleteRoom(room.id)}
                      className="flex-1 bg-red-600 hover:bg-red-700 transition py-2 rounded-xl"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-[#151515] border border-dashed border-gray-700 rounded-3xl p-12 text-center">
              <div className="text-6xl mb-4">🏠</div>

              <h3 className="text-2xl font-bold">No Rooms Posted Yet</h3>

              <p className="text-gray-400 mt-3">
                You haven't posted any room yet.
              </p>

              <Link
                to="/add-room"
                className="inline-block mt-6 bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded-xl transition"
              >
                Post Your First Room
              </Link>
            </div>
          )}
        </div>

        {/* MY LATEST ROOMMATES POST */}

        <div className="mt-16">
          <h2 className="text-3xl font-bold mb-6">My Roommate Posts</h2>

          {latestRoommates.length > 0 ? (
            <div className="grid md:grid-cols-3 gap-6">
              {latestRoommates.map((person) => (
                <div
                  key={person.id}
                  className="bg-[#151515] border border-gray-800 hover:border-blue-500 transition rounded-3xl p-6"
                >
                  <h3 className="text-2xl font-bold">{person.name}</h3>

                  <p className="text-gray-400 mt-3">📍 {person.city}</p>

                  <p className="text-green-400 text-2xl font-bold mt-4">
                    ₹{person.budget}
                  </p>

                  <div className="flex flex-wrap gap-2 mt-5">
                    <span className="bg-[#222] px-3 py-1 rounded-full text-sm">
                      🍽 {person.food}
                    </span>

                    <span className="bg-[#222] px-3 py-1 rounded-full text-sm">
                      🏃 {person.lifestyle}
                    </span>
                  </div>

                  <div className="flex gap-3 mt-6">
                    <Link
                      to={`/roommate/${person.id}`}
                      className="flex-1 text-center bg-gray-700 hover:bg-gray-600 transition py-2 rounded-xl"
                    >
                      View
                    </Link>

                    <Link
                      to={`/edit-roommate/${person.id}`}
                      className="flex-1 text-center bg-blue-600 hover:bg-blue-700 transition py-2 rounded-xl"
                    >
                      Edit
                    </Link>

                    <button
                      onClick={() => handleDeleteRoommate(person.id)}
                      className="flex-1 bg-red-600 hover:bg-red-700 transition py-2 rounded-xl"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-[#151515] border border-dashed border-gray-700 rounded-3xl p-12 text-center">
              <div className="text-6xl mb-4">👤</div>

              <h3 className="text-2xl font-bold">No Roommate Posts Yet</h3>

              <p className="text-gray-400 mt-3">
                You haven't posted any roommate requirements yet.
              </p>

              <Link
                to="/add-roommate"
                className="inline-block mt-6 bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl transition"
              >
                Post Your First Requirement
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
