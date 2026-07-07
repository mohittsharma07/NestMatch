import { useNavigate, useParams } from "react-router-dom";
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

const RoommateDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [roommate, setRoommate] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isSaved, setIsSaved] = useState(false);
  const [isOwner, setIsOwner] = useState(false);

  useEffect(() => {
    const fetchRoommate = async () => {
      if (!id) return;

      try {
        const roommateRef = doc(db, "roommates", id);

        const roommateSnap = await getDoc(roommateRef);

        if (roommateSnap.exists()) {
          setRoommate({
            id: roommateSnap.id,
            ...roommateSnap.data(),
          });

          const user = auth.currentUser;

          if (user && roommateSnap.data().ownerId === user.uid) {
            setIsOwner(true);
          }
        }

        const user = auth.currentUser;

        if (user) {
          const q = query(
            collection(db, "savedRoommates"),
            where("userId", "==", user.uid),
            where("roommateId", "==", id),
          );

          const savedSnap = await getDocs(q);

          setIsSaved(!savedSnap.empty);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchRoommate();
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
        where("roommateId", "==", roommate.id),
      );

      const snapshot = await getDocs(q);

      if (!snapshot.empty) {
        await deleteDoc(snapshot.docs[0].ref);

        setIsSaved(false);

        alert("Profile Removed From Saved 💔");

        return;
      }

      await addDoc(collection(db, "savedRoommates"), {
        userId: user.uid,
        roommateId: roommate.id,
        createdAt: Date.now(),
      });

      setIsSaved(true);

      alert("Profile Saved Successfully ❤️");
    } catch (error) {
      console.error(error);
    }
  };
  const handleDelete = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this profile?",
    );

    if (!confirmDelete || !id) return;

    try {
      await deleteDoc(doc(db, "roommates", id));

      alert("Profile Deleted Successfully ✅");

      navigate("/roommates");
    } catch (error) {
      console.error(error);

      alert("Failed To Delete Profile ❌");
    }
  };

  const handleEdit = () => {
    navigate(`/edit-roommate/${id}`);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] text-white flex items-center justify-center">
        <h1 className="text-4xl font-bold">Loading...</h1>
      </div>
    );
  }

  if (!roommate) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] text-white flex items-center justify-center">
        <h1 className="text-4xl font-bold">Roommate Not Found 😔</h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white px-6 py-12">
      <div className="max-w-4xl mx-auto bg-[#151515] border border-gray-800 rounded-3xl p-8">
        <div className="text-center">
          <div className="w-28 h-28 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 flex items-center justify-center text-5xl mx-auto">
            👤
          </div>

          <h1 className="text-4xl font-bold mt-5">{roommate.name}</h1>

          {roommate.age && (
            <p className="text-gray-400 mt-2">{roommate.age} Years</p>
          )}

          <p className="text-gray-400 mt-2">📍 {roommate.city}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mt-10">
          <div className="bg-[#222] p-5 rounded-2xl">
            <h3 className="text-gray-400">Budget</h3>

            <p className="text-2xl font-bold text-green-400 mt-2">
              ₹
              {roommate.budget
                ? Number(roommate.budget).toLocaleString("en-IN")
                : "Not Provided"}
            </p>
          </div>

          <div className="bg-[#222] p-5 rounded-2xl">
            <h3 className="text-gray-400">Contact</h3>

            <p className="text-xl font-semibold mt-2">
              {roommate.contact || "Not Provided"}
            </p>
          </div>
        </div>

        {roommate.contact && !isOwner && (
          <a
            href={`https://wa.me/91${roommate.contact}`}
            target="_blank"
            rel="noreferrer"
            className="block mt-6 text-center bg-green-600 hover:bg-green-700 py-4 rounded-xl font-semibold text-lg transition"
          >
            💬 Contact Roommate on WhatsApp
          </a>
        )}

        {/* About */}
        <div className="mt-8 bg-[#222] p-6 rounded-2xl">
          <h2 className="text-2xl font-bold mb-4">About</h2>

          <p className="text-gray-300 leading-relaxed">
            {roommate.about || "No information available"}
          </p>
        </div>

        {/* Preferences */}
        <div className="mt-8 bg-[#222] p-6 rounded-2xl">
          <h2 className="text-2xl font-bold mb-4">Preferences</h2>

          <div className="flex flex-wrap gap-3">
            {roommate.gender && (
              <span className="bg-[#333] px-4 py-2 rounded-xl">
                👤 {roommate.gender}
              </span>
            )}

            {roommate.occupation && (
              <span className="bg-[#333] px-4 py-2 rounded-xl">
                💼 {roommate.occupation}
              </span>
            )}

            {roommate.lifestyle && (
              <span className="bg-[#333] px-4 py-2 rounded-xl">
                🏡 {roommate.lifestyle}
              </span>
            )}

            {roommate.food && (
              <span className="bg-[#333] px-4 py-2 rounded-xl">
                🍽️ {roommate.food}
              </span>
            )}

            {roommate.sleepSchedule && (
              <span className="bg-[#333] px-4 py-2 rounded-xl">
                😴 {roommate.sleepSchedule}
              </span>
            )}

            {roommate.smoking && (
              <span className="bg-[#333] px-4 py-2 rounded-xl">
                🚭 {roommate.smoking}
              </span>
            )}

            {roommate.drinking && (
              <span className="bg-[#333] px-4 py-2 rounded-xl">
                🍺 {roommate.drinking}
              </span>
            )}

            {roommate.pets && (
              <span className="bg-[#333] px-4 py-2 rounded-xl">
                🐶 {roommate.pets}
              </span>
            )}

            {roommate.habit && (
              <span className="bg-[#333] px-4 py-2 rounded-xl">
                ⭐ {roommate.habit}
              </span>
            )}
          </div>
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mt-8">
          <button
            onClick={handleSave}
            className={`flex-1 py-3 rounded-xl font-semibold transition ${
              isSaved
                ? "bg-gray-600 hover:bg-gray-700"
                : "bg-pink-600 hover:bg-pink-700"
            }`}
          >
            {isSaved ? "💔 Unsave Profile" : "❤️ Save Profile"}
          </button>

          {isOwner && (
            <>
              <button
                onClick={handleEdit}
                className="flex-1 bg-blue-600 hover:bg-blue-700 py-3 rounded-xl font-semibold transition"
              >
                ✏️ Edit Profile
              </button>

              <button
                onClick={handleDelete}
                className="flex-1 bg-red-600 hover:bg-red-700 py-3 rounded-xl font-semibold transition"
              >
                🗑️ Delete Profile
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default RoommateDetail;
