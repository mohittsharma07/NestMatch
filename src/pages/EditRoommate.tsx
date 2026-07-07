import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { doc, getDoc, updateDoc } from "firebase/firestore";

import { db } from "../firebase";

const EditRoommate = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [roommate, setRoommate] = useState<any>(null);

  useEffect(() => {
    const fetchRoommate = async () => {
      if (!id) return;

      const docRef = doc(db, "roommates", id);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        const data = docSnap.data();

        setRoommate(data);

        setName(data.name || "");
        setAge(String(data.age || ""));
        setCity(data.city || "");
        setBudget(String(data.budget || ""));
        setContact(data.contact || "");
        setAbout(data.about || "");
      }
    };

    fetchRoommate();
  }, [id]);
  const [name, setName] = useState(roommate?.name || "");
  const [age, setAge] = useState(roommate?.age || "");
  const [city, setCity] = useState(roommate?.city || "");
  const [budget, setBudget] = useState(roommate?.budget || "");
  const [contact, setContact] = useState(roommate?.contact || "");
  const [about, setAbout] = useState(roommate?.about || "");

  const handleUpdate = async () => {
    if (!id) return;

    try {
      await updateDoc(doc(db, "roommates", id), {
        name,
        age: Number(age),
        city,
        budget: Number(budget),
        contact,
        about,
      });

      alert("Profile Updated Successfully ✅");

      navigate(`/roommate/${id}`);
    } catch (error) {
      console.error(error);
      alert("Update Failed ❌");
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white p-8">
      <div className="max-w-xl mx-auto bg-[#151515] p-8 rounded-3xl">
        <h1 className="text-4xl font-bold mb-8">Edit Roommate</h1>

        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Name"
          className="w-full bg-[#222] p-3 rounded-xl mb-4"
        />

        <input
          value={age}
          onChange={(e) => setAge(e.target.value)}
          placeholder="Age"
          className="w-full bg-[#222] p-3 rounded-xl mb-4"
        />

        <input
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="City"
          className="w-full bg-[#222] p-3 rounded-xl mb-4"
        />

        <input
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
          placeholder="Budget"
          className="w-full bg-[#222] p-3 rounded-xl mb-4"
        />

        <input
          value={contact}
          onChange={(e) => setContact(e.target.value)}
          placeholder="Contact"
          className="w-full bg-[#222] p-3 rounded-xl mb-4"
        />

        <textarea
          value={about}
          onChange={(e) => setAbout(e.target.value)}
          placeholder="About"
          rows={4}
          className="w-full bg-[#222] p-3 rounded-xl mb-6"
        />

        <button
          onClick={handleUpdate}
          className="w-full bg-blue-600 hover:bg-blue-700 py-3 rounded-xl"
        >
          Update Profile
        </button>
      </div>
    </div>
  );
};

export default EditRoommate;
