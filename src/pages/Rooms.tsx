import { useState, useEffect } from "react";
import RoomCard from "../components/RoomCard";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";

const Rooms = () => {
  const [searchCity, setSearchCity] = useState("");
  const [allRooms, setAllRooms] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRooms = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "rooms"));

        const roomsData = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        setAllRooms(roomsData);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchRooms();
  }, []);

  const filteredRooms = allRooms.filter((room) =>
    room.city?.toLowerCase().includes(searchCity.toLowerCase()),
  );

  console.log("ROOMS DATA =", allRooms);

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white px-6 py-12">
      <div className="text-center mb-12">
        <p className="text-purple-400 uppercase tracking-[4px] mb-3">
          NestMatch Rooms
        </p>

        <h1 className="text-5xl font-bold">Discover Your Next Home</h1>

        <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
          Browse rooms that fit your budget and lifestyle.
        </p>
      </div>

      <div className="max-w-6xl mx-auto mb-12">
        <div className="bg-[#151515] border border-gray-800 rounded-3xl p-6">
          <input
            type="text"
            placeholder="Search City..."
            value={searchCity}
            onChange={(e) => setSearchCity(e.target.value)}
            className="w-full bg-[#222] px-4 py-3 rounded-xl outline-none"
          />
        </div>
      </div>

      {loading ? (
        <div className="text-center text-xl">Loading Rooms...</div>
      ) : (
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredRooms.length > 0 ? (
            filteredRooms.map((room) => (
              <RoomCard
                key={room.id}
                id={room.id}
                title={room.title}
                city={room.city}
                rent={room.rent}
                type={room.type}
                image={room.image}
                wifi={room.wifi}
                furnished={room.furnished}
                parking={room.parking}
              />
            ))
          ) : (
            <div className="col-span-full text-center py-16">
              <h2 className="text-3xl font-bold mb-3">No Rooms Found 😔</h2>

              <p className="text-gray-400">Try searching another city.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Rooms;
