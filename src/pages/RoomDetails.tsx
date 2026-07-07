import { Link, useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

import {
  doc,
  getDoc,
  deleteDoc,
  addDoc,
  collection,
  getDocs,
  query,
  where,
} from "firebase/firestore";

import { auth, db } from "../firebase";

const RoomDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [room, setRoom] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isSaved, setIsSaved] = useState(false);

  const isOwner = auth.currentUser?.uid === room?.ownerId;

  useEffect(() => {
    const fetchRoom = async () => {
      if (!id) return;

      try {
        const docRef = doc(db, "rooms", id);

        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          setRoom({
            id: docSnap.id,
            ...docSnap.data(),
          });
        }

        const user = auth.currentUser;

        if (user) {
          const q = query(
            collection(db, "savedRooms"),
            where("userId", "==", user.uid),
            where("roomId", "==", id),
          );

          const snapshot = await getDocs(q);

          setIsSaved(!snapshot.empty);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchRoom();
  }, [id]);

  const handleSave = async () => {
    console.log("USER =", auth.currentUser);
    console.log("ROOM =", room);

    const user = auth.currentUser;

    if (!user) {
      alert("Please Login First");
      return;
    }

    try {
      const q = query(
        collection(db, "savedRooms"),
        where("userId", "==", user.uid),
        where("roomId", "==", room.id),
      );

      const snapshot = await getDocs(q);

      console.log("FOUND DOCS =", snapshot.docs.length);

      snapshot.docs.forEach((d) => {
        console.log("DOC ID =", d.id);
      });

      if (!snapshot.empty) {
        await deleteDoc(snapshot.docs[0].ref);

        setIsSaved(false);

        alert("Room Removed 💔");
        return;
      }

      await addDoc(collection(db, "savedRooms"), {
        userId: user.uid,
        roomId: room.id,
        createdAt: Date.now(),
      });

      setIsSaved(true);

      alert("Room Saved ❤️");
    } catch (error) {
      console.error(error);
    }
  };
  const handleDelete = async () => {
    if (!id) return;

    if (room.ownerId !== auth.currentUser?.uid) {
      alert("You are not allowed to delete this room");
      return;
    }

    try {
      await deleteDoc(doc(db, "rooms", id));

      alert("Room Deleted Successfully 🗑️");

      navigate("/rooms");
    } catch (error) {
      console.error(error);

      alert("Failed to delete room");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0A0A0A] text-white">
        <h1 className="text-3xl font-bold">Loading...</h1>
      </div>
    );
  }

  if (!room) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0A0A0A] text-white">
        <h1 className="text-3xl font-bold">Room Not Found 😔</h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white px-6 py-10">
      <div className="max-w-7xl mx-auto">
        {/* IMAGE */}
        <div className="overflow-hidden rounded-3xl border border-gray-800">
          <img
            src={room.image}
            alt={room.title}
            className="w-full h-[500px] object-cover hover:scale-105 transition duration-700"
          />
        </div>

        {/* CONTENT*/}
        <div className="mt-10">
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-6">
            <div>
              <h1 className="text-5xl font-bold">{room.title}</h1>

              <p className="text-gray-400 text-lg mt-3">📍 {room.city}</p>
            </div>

            <div className="bg-purple-500/20 text-purple-400 px-5 py-3 rounded-2xl font-semibold">
              {room.type}
            </div>
          </div>

          {/* RENT */}
          <div className="mt-8">
            <p className="text-gray-400">Monthly Rent</p>

            <h2 className="text-5xl font-bold text-green-400 mt-2">
              ₹{room.rent}
              <span className="text-xl text-gray-400 font-normal">
                {" "}
                / month
              </span>
            </h2>
          </div>

          {/* AMENITIES */}
          <div className="mt-10">
            <h3 className="text-2xl font-semibold mb-5">Amenities</h3>

            <div className="flex flex-wrap gap-3">
              {room.wifi && (
                <span className="bg-[#151515] border border-gray-800 px-4 py-2 rounded-full">
                  📶 WiFi
                </span>
              )}

              {room.furnished && (
                <span className="bg-[#151515] border border-gray-800 px-4 py-2 rounded-full">
                  🛏️ Furnished
                </span>
              )}

              {room.parking && (
                <span className="bg-[#151515] border border-gray-800 px-4 py-2 rounded-full">
                  🚗 Parking
                </span>
              )}
            </div>
          </div>

          {/* DESCRIPTION*/}
          <div className="mt-10 bg-[#151515] border border-gray-800 rounded-3xl p-8">
            <h2 className="text-3xl font-bold mb-5">Owner Name</h2>

            <p className="text-gray-400 leading-8 text-lg">{room.ownerName}</p>
          </div>

          {/* CONTACT */}
          {room.contact && (
            <div className="mt-10 bg-[#151515] border border-gray-800 rounded-3xl p-8">
              <h2 className="text-2xl font-bold mb-4">Contact Number</h2>

              <a
                href={`tel:${room.contact}`}
                className="text-green-400 text-xl font-semibold"
              >
                📞 {room.contact}
              </a>

              <div className="mt-6">
                <a
                  href={`https://wa.me/91${room.contact}`}
                  target="blank"
                  rel="noopener noreferrer"
                  className="inline-black bg-green-600 hover:bg-green-700 px-6 py-3 rounded-xl font-semibold transition"
                >
                  💬Chat on WhatsApp
                </a>
              </div>
            </div>
          )}

          {/* BUDGET SPLIT PREVIEW*/}

          <div className="mt-10 bg-[#151515] border border-gray-800 rounded-3xl p-8">
            <h2 className="text-3xl font-bold text-center mb-8">
              Budget Split Preview
            </h2>

            <div className="grid grid-cols-3 gap-6 text-center">
              <div>
                <p className="text-gray-400">Total Rent</p>

                <h3 className="text-3xl font-bold mt-2">₹{room.rent}</h3>
              </div>

              <div>
                <p className="text-gray-400">Roommates</p>

                <h3 className="text-3xl font-bold mt-2">{room.capacity}</h3>
              </div>

              <div>
                <p className="text-gray-400">Per Person</p>

                <h3 className="text-3xl font-bold text-green-400 mt-2">
                  ₹
                  {room.capacity > 0
                    ? Math.floor(room.rent / room.capacity)
                    : room.rent}
                </h3>
              </div>
            </div>
          </div>

          {/* PROPERTY HIGHLIGHTS */}

          <div className="mt-10 bg-[#151515] border border-gray-800 rounded-3xl p-8">
            <h2 className="text-2xl font-bold mb-5">Roommate Preferences</h2>

            <div className="grid md:grid-cols-2 gap-4">
              <p>👤 Gender: {room.genderPreference || "Any"}</p>

              <p>💼 Occupation: {room.occupation || "Any"}</p>

              <p>🚭 Smoking: {room.smoking || "Any"}</p>

              <p>🍺 Drinking: {room.drinking || "Any"}</p>

              <p>🍽️ Food Habit: {room.foodHabit || "Any"}</p>

              <p>🐶 Pets: {room.pets || "Any"}</p>

              <p>🌙 Sleep Schedule: {room.sleepSchedule || "Any"}</p>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <button
              onClick={handleSave}
              className={`px-6 py-3 rounded-xl font-semibold transition ${
                isSaved
                  ? "bg-gray-600 hover:bg-gray-700"
                  : "bg-pink-600 hover:bg-pink-700"
              }`}
            >
              {isSaved ? "💔 Unsave Room" : "❤️ Save Room"}
            </button>

            {isOwner && (
              <>
                <Link
                  to={`/edit-room/${room.id}`}
                  className="inline-block bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl font-semibold"
                >
                  ✏️ Edit Room
                </Link>

                <button
                  onClick={handleDelete}
                  className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-xl font-semibold transition"
                >
                  🗑️ Delete Room
                </button>
              </>
            )}
          </div>

          <div className="grid md:grid-cols-3 gap-6 mt-10">
            <div className="bg-[#151515] border border-gray-800 rounded-3xl p-6">
              <h3 className="text-gray-400">Property Type</h3>

              <p className="text-xl font-semibold mt-2">{room.type}</p>
            </div>

            <div className="bg-[#151515] border border-gray-800 rounded-3xl p-6">
              <h3 className="text-gray-400">City</h3>

              <p className="text-xl font-semibold mt-2">{room.city}</p>
            </div>

            <div className="bg-[#151515] border border-gray-800 rounded-3xl p-6">
              <h3 className="text-gray-400">Monthly Rent</h3>

              <p className="text-xl font-semibold mt-2 text-green-400">
                ₹{room.rent}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoomDetails;
