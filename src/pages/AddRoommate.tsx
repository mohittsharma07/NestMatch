import { useState } from "react";
import { collection, addDoc } from "firebase/firestore";
import { auth, db } from "../firebase";

const AddRoommate = () => {
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [age, setAge] = useState("");
  const [budget, setBudget] = useState("");
  const [gender, setGender] = useState("");
  const [occupation, setOccupation] = useState("");
  const [lifestyle, setLifestyle] = useState("");
  const [food, setFood] = useState("");
  const [about, setAbout] = useState("");
  const [contact, setContact] = useState("");
  const [sleep, setSleep] = useState("");
  const [smoking, setSmoking] = useState("");
  const [drinking, setDrinking] = useState("");

  const handleSubmit = async () => {
    if (
      !name ||
      !city ||
      !age ||
      !budget ||
      !gender ||
      !occupation ||
      !lifestyle ||
      !food ||
      !sleep ||
      !smoking ||
      !drinking ||
      !about ||
      !contact
    ) {
      alert("Please fill all fields");
      return;
    }

    const user = auth.currentUser;

    if (!user) {
      alert("Please login first");
      return;
    }

    const newRoommate = {
      name,
      age: Number(age),
      city,
      budget: Number(budget),
      gender,
      occupation,
      lifestyle,
      food,
      sleep,
      smoking,
      drinking,
      about,
      contact,

      ownerId: user.uid,
      createdAt: Date.now(),
    };

    try {
      await addDoc(collection(db, "roommates"), newRoommate);

      alert("Roommate Requirement Posted Successfully ✅");
    } catch (error) {
      console.error(error);
      alert("Failed to add roommate ❌");
      return;
    }

    setName("");
    setCity("");
    setAge("");
    setBudget("");
    setGender("");
    setOccupation("");
    setLifestyle("");
    setFood("");
    setSleep("");
    setSmoking("");
    setDrinking("");
    setAbout("");
    setContact("");
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white px-6 py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-10">
          Need A Roommate
        </h1>

        <div className="bg-[#151515] p-8 rounded-3xl border border-gray-800">
          <div className="space-y-5">
            <input
              type="text"
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-[#222] px-4 py-3 rounded-xl outline-none"
            />

            <input
              type="text"
              placeholder="City"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full bg-[#222] px-4 py-3 rounded-xl outline-none"
            />

            <input
              type="number"
              placeholder="Your Age"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              className="w-full bg-[#222] px-4 py-3 rounded-xl outline-none"
            />

            <input
              type="number"
              placeholder="Expected Budget"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              className="w-full bg-[#222] px-4 py-3 rounded-xl outline-none"
            />

            <select
              value={gender}
              onChange={(e) => setGender(e.target.value)}
              className="w-full bg-[#222] px-4 py-3 rounded-xl outline-none"
            >
              <option value="">Gender Preference</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Any">Any</option>
            </select>

            <select
              value={occupation}
              onChange={(e) => setOccupation(e.target.value)}
              className="w-full bg-[#222] px-4 py-3 rounded-xl outline-none"
            >
              <option value="">Occupation</option>
              <option value="Student">Student</option>
              <option value="Working">Working</option>
              <option value="Any">Any</option>
            </select>

            <select
              value={lifestyle}
              onChange={(e) => setLifestyle(e.target.value)}
              className="w-full bg-[#222] px-4 py-3 rounded-xl outline-none"
            >
              <option value="">Lifestyle</option>
              <option value="Study Focused">Study Focused</option>
              <option value="Night Owl">Night Owl</option>
              <option value="Fitness">Fitness</option>
              <option value="Any">Any</option>
            </select>

            <select
              value={food}
              onChange={(e) => setFood(e.target.value)}
              className="w-full bg-[#222] px-4 py-3 rounded-xl outline-none"
            >
              <option value="">Food Preference</option>
              <option value="Vegetarian">Vegetarian</option>
              <option value="Non-Vegetarian">Non-Vegetarian</option>
              <option value="Any">Any</option>
            </select>

            <textarea
              placeholder="About Yourself"
              value={about}
              onChange={(e) => setAbout(e.target.value)}
              className="w-full bg-[#222] px-4 py-3 rounded-xl outline-none min-h-[120px]"
            />

            <select
              value={sleep}
              onChange={(e) => setSleep(e.target.value)}
              className="w-full bg-[#222] px-4 py-3 rounded-xl outline-none"
            >
              <option value="">Sleep Schedule</option>
              <option value="Morning Person">Morning Person</option>
              <option value="Night Owl">Night Owl</option>
              <option value="Flexible">Flexible</option>
            </select>

            <select
              value={smoking}
              onChange={(e) => setSmoking(e.target.value)}
              className="w-full bg-[#222] px-4 py-3 rounded-xl outline-none"
            >
              <option value="">Smoking</option>
              <option value="No">No</option>
              <option value="Occasionally">Occasionally</option>
              <option value="Yes">Yes</option>
            </select>

            <select
              value={drinking}
              onChange={(e) => setDrinking(e.target.value)}
              className="w-full bg-[#222] px-4 py-3 rounded-xl outline-none"
            >
              <option value="">Drinking</option>
              <option value="No">No</option>
              <option value="Occasionally">Occasionally</option>
              <option value="Yes">Yes</option>
            </select>

            <input
              type="text"
              placeholder="Contact Number"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              className="w-full bg-[#222] px-4 py-3 rounded-xl outline-none"
            />

            <button
              onClick={handleSubmit}
              className="w-full bg-blue-600 hover:bg-blue-700 py-3 rounded-xl font-semibold"
            >
              Post Requirement
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddRoommate;
