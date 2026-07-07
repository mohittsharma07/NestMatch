import { useEffect, useState } from "react";
import RoomCard from "../components/RoomCard";

import {
  collection,
  getDocs,
  query,
  where,
  doc,
  getDoc,
} from "firebase/firestore";

import { auth, db } from "../firebase";

const SavedRooms = () => {
  const [savedRooms, setSavedRooms] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSavedRooms = async () => {
      try {
        const user = auth.currentUser;

        if (!user) {
          setLoading(false);
          return;
        }

        const q = query(
          collection(db, "savedRooms"),
          where("userId", "==", user.uid),
        );

        const snapshot = await getDocs(q);

        const roomsData: any[] = [];

        for (const savedDoc of snapshot.docs) {
          const roomId = savedDoc.data().roomId;

          const roomRef = doc(db, "rooms", roomId);

          const roomSnap = await getDoc(roomRef);

          if (roomSnap.exists()) {
            roomsData.push({
              id: roomSnap.id,
              ...roomSnap.data(),
            });
          }
        }

        setSavedRooms(roomsData);
      } catch (error) {
        console.error("Error fetching saved rooms:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchSavedRooms();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] text-white flex items-center justify-center">
        <h1 className="text-3xl font-bold">Loading...</h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white px-6 py-12">
      <h1 className="text-5xl font-bold text-center mb-12">❤️ Saved Rooms</h1>

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {savedRooms.length > 0 ? (
          savedRooms.map((room) => <RoomCard key={room.id} {...room} />)
        ) : (
          <div className="col-span-full text-center">
            <h2 className="text-3xl font-bold">No Saved Rooms Yet 😔</h2>
          </div>
        )}
      </div>
    </div>
  );
};

export default SavedRooms;
