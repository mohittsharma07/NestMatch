import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { collection, getDocs } from "firebase/firestore";

import { db } from "../firebase";

const MatchFinder = () => {
  useEffect(() => {
    const fetchRoommates = async () => {
      try {
        const snapshot = await getDocs(collection(db, "roommates"));

        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        setRoommates(data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchRoommates();
  }, []);

  const [city, setCity] = useState("");
  const [budget, setBudget] = useState("");
  const [food, setFood] = useState("");
  const [lifestyle, setLifestyle] = useState("");
  const [occupation, setOccupation] = useState("");
  const [sleep, setSleep] = useState("");
  const [smoking, setSmoking] = useState("");
  const [drinking, setDrinking] = useState("");
  const [roommates, setRoommates] = useState<any[]>([]);
  const [matches, setMatches] = useState<any[]>([]);
  const [searched, setSearched] = useState(false);

  const findMatches = () => {
    setSearched(true);

    const filtered = roommates
      .filter((person) => {
        if (city.trim() === "") {
          return true;
        }

        return person.city.toLowerCase().includes(city.toLowerCase().trim());
      })
      .map((person) => {
        let score = 0;

        if (budget !== "" && person.budget <= Number(budget)) {
          score += 10;
        }

        if (food !== "" && person.food === food) {
          score += 20;
        }

        if (lifestyle !== "" && person.lifestyle === lifestyle) {
          score += 20;
        }

        if (occupation !== "" && person.occupation === occupation) {
          score += 10;
        }

        if (sleep !== "" && person.sleep === sleep) {
          score += 15;
        }

        if (smoking !== "" && person.smoking === smoking) {
          score += 15;
        }

        if (drinking !== "" && person.drinking === drinking) {
          score += 10;
        }

        return {
          ...person,
          match: score,
        };
      })
      .filter((person) => person.match >= 30)
      .sort((a, b) => b.match - a.match);

    setMatches(filtered);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white px-6 py-12">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-5xl font-bold text-center mb-10">Match Finder</h1>

        <div className="bg-[#151515] p-8 rounded-3xl border border-gray-800">
          <div className="grid gap-5">
            <input
              type="text"
              placeholder="🔍 Search City"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full bg-[#222] border border-gray-700 focus:border-purple-500 px-4 py-3 rounded-xl outline-none transition"
            />

            <input
              type="number"
              placeholder="Your Budget"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              className="bg-[#222] px-4 py-3 rounded-xl outline-none"
            />

            <select
              value={food}
              onChange={(e) => setFood(e.target.value)}
              className="bg-[#222] px-4 py-3 rounded-xl"
            >
              <option value="">Food Preference</option>
              <option value="Vegetarian">Vegetarian</option>
              <option value="Non-Vegetarian">Non-Vegetarian</option>
            </select>

            <select
              value={lifestyle}
              onChange={(e) => setLifestyle(e.target.value)}
              className="bg-[#222] px-4 py-3 rounded-xl"
            >
              <option value="">Lifestyle</option>

              <option value="Study Focused">Study Focused</option>

              <option value="Night Owl">Night Owl</option>

              <option value="Fitness">Fitness</option>

              <option value="Working Professional">Working Professional</option>
            </select>

            <select
              value={occupation}
              onChange={(e) => setOccupation(e.target.value)}
              className="bg-[#222] px-4 py-3 rounded-xl"
            >
              <option value="">Occupation</option>
              <option value="Student">Student</option>
              <option value="Working">Working</option>
              <option value="Any">Any</option>
            </select>

            <select
              value={sleep}
              onChange={(e) => setSleep(e.target.value)}
              className="bg-[#222] px-4 py-3 rounded-xl"
            >
              <option value="">Sleep Schedule</option>
              <option value="Morning Person">Morning Person</option>
              <option value="Night Owl">Night Owl</option>
              <option value="Flexible">No Preference</option>
            </select>

            <select
              value={smoking}
              onChange={(e) => setSmoking(e.target.value)}
              className="bg-[#222] px-4 py-3 rounded-xl"
            >
              <option value="">Smoking</option>
              <option value="No">No</option>
              <option value="Occasionally">Occasionally</option>
              <option value="Yes">Yes</option>
            </select>

            <select
              value={drinking}
              onChange={(e) => setDrinking(e.target.value)}
              className="bg-[#222] px-4 py-3 rounded-xl"
            >
              <option value="">Drinking</option>
              <option value="No">No</option>
              <option value="Occasionally">Occasionally</option>
              <option value="Yes">Yes</option>
            </select>

            <button
              onClick={findMatches}
              className="bg-purple-600 hover:bg-purple-700 py-3 rounded-xl font-semibold"
            >
              Find Matches
            </button>
          </div>
        </div>

        {matches.length > 0 && (
          <div className="grid md:grid-cols-2 gap-6 mt-10">
            {matches.map((person) => (
              <div
                key={person.id}
                className="bg-[#151515] border border-gray-800 rounded-3xl p-6"
              >
                <div className="text-center">
                  <div className="w-20 h-20 rounded-full bg-purple-600 flex items-center justify-center text-3xl font-bold mx-auto">
                    {person.name.charAt(0)}
                  </div>

                  <h2 className="text-2xl font-bold mt-4">{person.name}</h2>

                  <p className="text-green-400 text-3xl font-bold mt-2">
                    {person.match}%
                  </p>

                  <p className="text-gray-400">{person.age} Years</p>

                  <p className="text-gray-400 mt-1">📍 {person.city}</p>

                  <p className="text-green-400 text-2xl font-bold mt-3">
                    ₹{person.budget}
                  </p>
                </div>

                <div className="mt-6">
                  <div className="flex justify-between mb-2">
                    <span>Compatibility</span>
                    <span>{person.match}%</span>
                  </div>

                  <div className="w-full h-3 bg-gray-700 rounded-full">
                    <div
                      className="h-3 bg-green-400 rounded-full"
                      style={{
                        width: `${person.match}%`,
                      }}
                    ></div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mt-5">
                  <span className="bg-gray-700 px-3 py-1 rounded-full">
                    🍽️ {person.food}
                  </span>

                  <span className="bg-gray-700 px-3 py-1 rounded-full">
                    🏡 {person.lifestyle}
                  </span>

                  <span className="bg-gray-700 px-3 py-1 rounded-full">
                    😴 {person.sleep}
                  </span>

                  <span className="bg-gray-700 px-3 py-1 rounded-full">
                    🚭 Smoking: {person.smoking}
                  </span>

                  <span className="bg-gray-700 px-3 py-1 rounded-full">
                    🍺 Drinking: {person.drinking}
                  </span>
                </div>

                <Link
                  to={`/roommate/${person.id}`}
                  className="block w-full mt-6 bg-purple-600 hover:bg-purple-700 py-3 rounded-xl text-center"
                >
                  View Profile
                </Link>
              </div>
            ))}
          </div>
        )}

        {searched && matches.length === 0 && (
          <div className="text-center mt-10 text-gray-400">
            No matches found. Try different filters.
          </div>
        )}
      </div>
    </div>
  );
};

export default MatchFinder;
