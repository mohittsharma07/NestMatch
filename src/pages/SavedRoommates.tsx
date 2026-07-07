import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  collection,
  getDocs,
  query,
  where,
  doc,
  getDoc,
} from "firebase/firestore";

import { auth, db } from "../firebase";

const SavedRoommates = () => {
  const [savedRoommates, setSavedRoommates] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSavedRoommates = async () => {
      try {
        const user = auth.currentUser;

        if (!user) {
          setLoading(false);
          return;
        }

        const q = query(
          collection(db, "savedRoommates"),
          where("userId", "==", user.uid),
        );

        const snapshot = await getDocs(q);

        const roommatesData = [];

        for (const savedDoc of snapshot.docs) {
          const roommateId = savedDoc.data().roommateId;

          const roommateRef = doc(db, "roommates", roommateId);

          const roommateSnap = await getDoc(roommateRef);

          if (roommateSnap.exists()) {
            roommatesData.push({
              id: roommateSnap.id,
              ...roommateSnap.data(),
            });
          }
        }

        setSavedRoommates(roommatesData);
      } catch (error) {
        console.error("Error fetching saved roommates:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchSavedRoommates();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] text-white flex items-center justify-center">
        <h1 className="text-3xl font-bold">Loading...</h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white p-8">
      <h1 className="text-4xl font-bold mb-8">❤️ Saved Roommates</h1>

      {savedRoommates.length === 0 ? (
        <div className="text-center mt-20">
          <h2 className="text-2xl text-gray-400">No Saved Roommates Yet 😔</h2>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {savedRoommates.map((roommate) => (
            <div
              key={roommate.id}
              className="bg-[#151515] p-6 rounded-2xl border border-gray-800"
            >
              <h2 className="text-2xl font-bold">{roommate.name}</h2>

              <p className="text-gray-400 mt-2">📍 {roommate.city}</p>

              <p className="text-green-400 mt-2">
                ₹
                {roommate.budget
                  ? Number(roommate.budget).toLocaleString("en-IN")
                  : "Not Provided"}
              </p>

              <Link
                to={`/roommate/${roommate.id}`}
                className="block mt-4 bg-blue-600 hover:bg-blue-700 text-center py-2 rounded-xl transition"
              >
                View Profile
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SavedRoommates;
