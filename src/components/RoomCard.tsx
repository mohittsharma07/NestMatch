import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

import {
  addDoc,
  collection,
  deleteDoc,
  getDocs,
  query,
  where,
} from "firebase/firestore";

import { auth, db } from "../firebase";

type RoomCardProps = {
  id: string;
  title: string;
  city: string;
  rent: number;
  type: string;
  image?: string;
  wifi?: boolean;
  furnished?: boolean;
  parking?: boolean;
};

const RoomCard = ({
  id,
  title,
  city,
  rent,
  type,
  image,
  wifi,
  furnished,
  parking,
}: RoomCardProps) => {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const checkSaved = async () => {
      const user = auth.currentUser;

      if (!user) return;

      try {
        const q = query(
          collection(db, "savedRooms"),
          where("userId", "==", user.uid),
          where("roomId", "==", id),
        );

        const snapshot = await getDocs(q);

        setSaved(!snapshot.empty);
      } catch (error) {
        console.error(error);
      }
    };

    checkSaved();
  }, [id]);

  const handleSave = async () => {
    const user = auth.currentUser;

    if (!user) {
      alert("Please Login First");
      return;
    }

    try {
      const q = query(
        collection(db, "savedRooms"),
        where("userId", "==", user.uid),
        where("roomId", "==", id),
      );

      const snapshot = await getDocs(q);

      if (!snapshot.empty) {
        await deleteDoc(snapshot.docs[0].ref);

        setSaved(false);

        return;
      }

      await addDoc(collection(db, "savedRooms"), {
        userId: user.uid,
        roomId: id,
        createdAt: Date.now(),
      });

      setSaved(true);
    } catch (error) {
      console.error(error);
    }
  };
  return (
    <div className="bg-[#151515] border border-gray-800 rounded-3xl overflow-hidden hover:-translate-y-2 hover:border-purple-500 transition-all duration-300">
      {/* Room Image */}
      <div className="h-56 overflow-hidden">
        <img
          src={
            image ||
            "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1200"
          }
          alt={title}
          className="w-full h-full object-cover hover:scale-110 transition duration-500"
        />
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex justify-between items-start gap-3">
          <h3 className="text-xl font-semibold">{title}</h3>

          <span className="bg-purple-500/20 text-purple-400 px-3 py-1 rounded-full text-sm whitespace-nowrap">
            {type}
          </span>
        </div>

        <p className="text-gray-400 mt-3">📍 {city}</p>

        <p className="text-2xl font-bold text-green-400 mt-4">
          ₹{rent}
          <span className="text-sm text-gray-400 font-normal"> /month</span>
        </p>

        {/* Amenities */}
        <div className="flex gap-2 mt-5 flex-wrap">
          {wifi && (
            <span className="bg-[#222] px-3 py-1 rounded-full text-sm">
              📶 WiFi
            </span>
          )}

          {furnished && (
            <span className="bg-[#222] px-3 py-1 rounded-full text-sm">
              🛏️ Furnished
            </span>
          )}

          {parking && (
            <span className="bg-[#222] px-3 py-1 rounded-full text-sm">
              🚗 Parking
            </span>
          )}
        </div>

        <button
          onClick={handleSave}
          className={`w-full py-3 rounded-xl font-semibold transition mt-6 ${
            saved ? "bg-pink-600" : "bg-[#222] hover:bg-[#333]"
          }`}
        >
          {saved ? "❤️ Saved" : "🤍 Save Room"}
        </button>

        <Link
          to={`/room-details/${id}`}
          className="block text-center w-full mt-3 bg-purple-600 hover:bg-purple-700 transition py-3 rounded-xl font-semibold"
        >
          View Details
        </Link>
      </div>
    </div>
  );
};

export default RoomCard;
