import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";
import { Link, useNavigate } from "react-router-dom";

const Home = () => {
  const [roomCount, setRoomCount] = useState(0);
  const [roommateCount, setRoommateCount] = useState(0);
  const [cityCount, setCityCount] = useState(0);

  const navigate = useNavigate();

  const [rooms, setRooms] = useState<any[]>([]);
  const [roommates, setRoommates] = useState<any[]>([]);
  const [selectedLifestyle, setSelectedLifestyle] = useState("");

  useEffect(() => {
    const fetchStats = async () => {
      const roomSnapshot = await getDocs(collection(db, "rooms"));

      const roommateSnapshot = await getDocs(collection(db, "roommates"));

      setRooms(
        roomSnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })),
      );

      setRoommates(
        roommateSnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })),
      );

      setRoomCount(roomSnapshot.size);
      setRoommateCount(roommateSnapshot.size);

      const cities = new Set<string>();

      roomSnapshot.forEach((doc) => {
        const data: any = doc.data();
        if (data.city) cities.add(data.city);
      });

      roommateSnapshot.forEach((doc) => {
        const data: any = doc.data();
        if (data.city) cities.add(data.city);
      });

      setCityCount(cities.size);
      roommateSnapshot.docs.forEach((doc) => {
  console.log(doc.data().name, "=>", doc.data().lifestyle);
});
    };

    fetchStats();
  }, []);

  return (
    <div className="bg-[#0A0A0A] text-white">
      {/* HERO SECTION */}

      <section className="min-h-screen flex items-center justify-center px-4 sm:px-6">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-purple-400 text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-wider uppercase mb-6">
            NestMatch
          </p>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold leading-tight">
            Find People,
            <br />
            Not Just Places.
          </h1>

          <p className="text-gray-400 text-base sm:text-lg md:text-xl mt-8 max-w-3xl mx-auto">
            Discover compatible roommates, explore rooms, and make smarter
            housing decisions based on lifestyle, budget, and daily habits.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate("/match-finder")}
              className="border border-purple-500 hover:bg-purple-700 transition px-8 py-4 rounded-xl font-semibold"
            >
              Start Matching
            </button>

            <button
              onClick={() => navigate("/rooms")}
              className="border border-purple-500 hover:bg-purple-600 transition px-8 py-4 rounded-xl font-semibold"
            >
              Explore Rooms
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
            <div>
              <h3 className="text-4xl font-bold text-purple-400">
                {roomCount}
              </h3>

              <p className="text-gray-400">Rooms</p>
            </div>

            <div>
              <h3 className="text-4xl font-bold text-purple-400">
                {roommateCount}
              </h3>

              <p className="text-gray-400">Students</p>
            </div>

            <div>
              <h3 className="text-4xl font-bold text-purple-400">
                {cityCount}
              </h3>

              <p className="text-gray-400">Cities</p>
            </div>

            <div>
              <h3 className="text-4xl font-bold text-purple-400">92%</h3>

              <p className="text-gray-400">Match Accuracy</p>
            </div>
          </div>
        </div>
      </section>
      {/* COMPATIBILITY PREVIEW */}

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-20 md:py-24">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-14">
          Compatibility Preview
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {roommates
            .filter((r) =>
              selectedLifestyle ? r.lifestyle === selectedLifestyle : true,
            )
            .slice(0, 3)
            .map((roommate) => (
              <Link
                key={roommate.id}
                to={`/roommate/${roommate.id}`}
                className="bg-[#151515] p-6 md:p-8 rounded-3xl border border-gray-800 hover:border-purple-500 transition"
              >
                <h3 className="text-2xl font-semibold mb-4">{roommate.name}</h3>

                <div className="w-full bg-gray-800 h-3 rounded-full overflow-hidden">
                  <div
                    className="bg-green-500 h-3 rounded-full"
                    style={{
                      width: `${roommate.match || 80}%`,
                    }}
                  />
                </div>

                <p className="mt-4 text-green-400 font-bold">
                  {roommate.match || 80}% Match
                </p>
              </Link>
            ))}
        </div>
      </section>

      {/* LIFESTYLE MATCHING */}

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-14">
          Lifestyle Matching
        </h2>

        <div className="flex flex-wrap justify-center gap-4">
  {["Study Focused", "Night Owl", "Fitness"].map((lifestyle) => (
    <button
      key={lifestyle}
      onClick={() => setSelectedLifestyle(lifestyle)}
      className={`px-6 py-3 rounded-full transition ${
        selectedLifestyle === lifestyle
          ? "bg-purple-600"
          : "bg-[#151515] hover:bg-purple-700"
      }`}
    >
      {lifestyle}
    </button>
  ))}
</div>
      </section>
      {/* FEATURED ROOMS */}

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-20 md:py-24">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-14">
          Featured Rooms
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {rooms.slice(0, 3).map((room) => (
            <Link
              key={room.id}
              to={`/room-details/${room.id}`}
              className="bg-[#151515] rounded-3xl p-6 md:p-8 border border-gray-800 hover:border-purple-500 transition"
            >
              <h3 className="text-2xl font-semibold">{room.title}</h3>

              <p className="text-gray-400 mt-3">{room.city}</p>

              <p className="text-green-400 text-xl font-bold mt-5">
                ₹{room.rent} / month
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* BUDGET SPLIT */}

      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-20 md:py-24">
        <div className="bg-[#151515] border border-gray-800 rounded-3xl p-6 md:p-10 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">
            Budget Split Preview
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <p className="text-gray-400">Total Rent</p>

              <h3 className="text-3xl font-bold mt-2">
                ₹{rooms.length ? rooms[0].rent : 0}
              </h3>
            </div>

            <div>
              <p className="text-gray-400">Roommates</p>

              <h3 className="text-3xl font-bold mt-2">
                {rooms.length ? rooms[0].capacity : 0}
              </h3>
            </div>

            <div>
              <p className="text-gray-400">Per Person</p>

              <h3 className="text-3xl font-bold text-green-400 mt-2">
                ₹
                {rooms.length > 0 && Number(rooms[0].capacity) > 0
                  ? Math.floor(
                      Number(rooms[0].rent) / Number(rooms[0].capacity),
                    )
                  : 0}
              </h3>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
