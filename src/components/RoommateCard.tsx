import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

import {
  collection,
  addDoc,
  deleteDoc,
  getDocs,
  query,
  where,
} from "firebase/firestore";

import { auth, db } from "../firebase";

type RoommateCardProps = {
  id?: number;
  name: string;
  age: number;
  city: string;
  budget: number;
  lifestyle: string;
  food: string;
  habit: string;
};

const RoommateCard = ({
  id,
  name,
  age,
  city,
  budget,
  lifestyle,
  food,
  habit,
}: RoommateCardProps) => {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const checkSaved = async () => {
      const user = auth.currentUser;

      if (!user || !id) return;

      const q = query(
        collection(db, "savedRoommates"),
        where("userId", "==", user.uid),
        where("roommateId", "==", String(id)),
      );

      const snapshot = await getDocs(q);

      setSaved(!snapshot.empty);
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
        collection(db, "savedRoommates"),
        where("userId", "==", user.uid),
        where("roommateId", "==", String(id)),
      );

      const snapshot = await getDocs(q);

      if (!snapshot.empty) {
        await deleteDoc(snapshot.docs[0].ref);

        setSaved(false);

        return;
      }

      await addDoc(collection(db, "savedRoommates"), {
        userId: user.uid,
        roommateId: String(id),
        createdAt: Date.now(),
      });

      setSaved(true);
    } catch (error) {
      console.error(error);
    }
  };
  return (
    <div className="bg-[#151515] border border-gray-800 rounded-3xl p-6 hover:-translate-y-2 hover:border-purple-500 transition-all duration-300">
      <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-600 to-indigo-600 flex items-center justify-center text-3xl mx-auto">
        👤
      </div>

      <h3 className="text-2xl font-semibold text-center mt-4">{name}</h3>

      <p className="text-gray-400 text-center mt-1">{age} Years</p>

      <p className="text-center mt-2 text-gray-300">📍 {city}</p>

      <p className="text-center text-green-400 font-bold mt-3 text-lg">
        Budget ₹{budget}
      </p>

      <div className="flex flex-wrap gap-2 mt-6">
        <span className="bg-[#222] px-3 py-1 rounded-full text-sm">
          {lifestyle}
        </span>

        <span className="bg-[#222] px-3 py-1 rounded-full text-sm">{food}</span>

        <span className="bg-[#222] px-3 py-1 rounded-full text-sm">
          {habit}
        </span>
      </div>

      <button
        onClick={handleSave}
        className={`w-full py-3 rounded-xl font-semibold transition mt-6 ${
          saved ? "bg-pink-600" : "bg-[#222] hover:bg-[#333]"
        }`}
      >
        {saved ? "❤️ Saved" : "🤍 Save Profile"}
      </button>

      <Link
        to={`/roommate/${id}`}
        className="block text-center w-full mt-6 bg-purple-600 hover:bg-purple-700 py-3 rounded-xl font-semibold transition"
      >
        View Profile
      </Link>
    </div>
  );
};

export default RoommateCard;
