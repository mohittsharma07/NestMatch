import { useEffect, useState } from "react";
import RoommateCard from "../components/RoommateCard";
import { Link } from "react-router-dom";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";

const Roommates = () => {
  const [allRoommates, setAllRoommates] = useState<any[]>([]);
  const [filteredRoommates, setFilteredRoommates] = useState<any[]>([]);

  const [city, setCity] = useState("");
  const [food, setFood] = useState("");
  const [lifestyle, setLifestyle] = useState("");

  useEffect(() => {
    const fetchRoommates = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "roommates"));

        const roommatesData = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        setAllRoommates(roommatesData);
        setFilteredRoommates(roommatesData);
      } catch (error) {
        console.error(error);
      }
    };

    fetchRoommates();
  }, []);

  const handleSearch = () => {
    let filtered = allRoommates;

    if (city.trim() !== "") {
      filtered = filtered.filter((r) =>
        r.city?.toLowerCase().includes(city.toLowerCase()),
      );
    }

    if (food !== "") {
      filtered = filtered.filter((r) => r.food === food);
    }

    if (lifestyle !== "") {
      filtered = filtered.filter((r) => r.lifestyle === lifestyle);
    }

    setFilteredRoommates(filtered);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white px-6 py-12">
      <div className="text-center mb-12">
        <p className="text-purple-400 uppercase tracking-widest mb-3">
          FIND COMPATIBLE PEOPLE
        </p>

        <h1 className="text-5xl font-bold">Find Your Roommate</h1>

        <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
          Discover verified roommates based on lifestyle, budget, city and
          living preferences.
        </p>
      </div>

      <div className="flex justify-center mb-10">
        <Link
          to="/add-roommate"
          className="bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded-xl font-semibold transition"
        >
          Post Your Profile
        </Link>
      </div>

      <div className="max-w-6xl mx-auto mb-12">
        <div className="bg-[#151515] border border-gray-800 rounded-2xl p-6 grid md:grid-cols-4 gap-4">
          <input
            type="text"
            placeholder="Search City..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="bg-[#222] px-4 py-3 rounded-xl outline-none"
          />

          <select
            value={food}
            onChange={(e) => setFood(e.target.value)}
            className="bg-[#222] px-4 py-3 rounded-xl outline-none"
          >
            <option value="">Food Preference</option>
            <option value="Vegetarian">Vegetarian</option>
            <option value="Non-Vegetarian">Non-Vegetarian</option>
            <option value="Any">Any</option>
          </select>

          <select
            value={lifestyle}
            onChange={(e) => setLifestyle(e.target.value)}
            className="bg-[#222] px-4 py-3 rounded-xl outline-none"
          >
            <option value="">Lifestyle</option>
            <option value="Study Focused">Study Focused</option>
            <option value="Night Owl">Night Owl</option>
            <option value="Fitness">Fitness</option>
            <option value="Working Professional">Working Professional</option>
          </select>

          <button
            onClick={handleSearch}
            className="bg-purple-600 hover:bg-purple-700 rounded-xl font-semibold"
          >
            Search
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredRoommates.length > 0 ? (
          filteredRoommates.map((roommate) => (
            <RoommateCard
              key={roommate.id}
              id={roommate.id}
              name={roommate.name}
              age={roommate.age}
              city={roommate.city}
              budget={roommate.budget}
              lifestyle={roommate.lifestyle}
              food={roommate.food}
              habit={roommate.habit || ""}
            />
          ))
        ) : (
          <div className="col-span-3 text-center text-gray-400 text-xl">
            No Roommates Found 😔
          </div>
        )}
      </div>
    </div>
  );
};

export default Roommates;
