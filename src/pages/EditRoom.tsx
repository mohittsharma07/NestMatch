import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { db } from "../firebase";

const EditRoom = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [city, setCity] = useState("");
  const [rent, setRent] = useState("");
  const [contact, setContact] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRoom = async () => {
      if (!id) return;

      try {
        const docRef = doc(db, "rooms", id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          const data = docSnap.data();

          setTitle(data.title || "");
          setCity(data.city || "");
          setRent(String(data.rent || ""));
          setContact(data.contact || "");
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchRoom();
  }, [id]);

  const handleUpdate = async () => {
    if (!id) return;

    try {
      await updateDoc(doc(db, "rooms", id), {
        title,
        city,
        rent: Number(rent),
        contact,
      });

      alert("Room Updated Successfully ✅");

      navigate(`/room-details/${id}`);
    } catch (error) {
      console.error(error);
      alert("Failed To Update Room ❌");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0A0A0A] text-white">
        <h1 className="text-3xl font-bold">Loading...</h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white p-10">
      <div className="max-w-xl mx-auto bg-[#151515] p-8 rounded-3xl border border-gray-800">
        <h1 className="text-4xl font-bold mb-8">Edit Room</h1>

        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Room Title"
          className="w-full bg-[#222] p-3 rounded-xl mb-4 outline-none"
        />

        <input
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="City"
          className="w-full bg-[#222] p-3 rounded-xl mb-4 outline-none"
        />

        <input
          type="number"
          value={rent}
          onChange={(e) => setRent(e.target.value)}
          placeholder="Rent"
          className="w-full bg-[#222] p-3 rounded-xl mb-4 outline-none"
        />

        <input
          value={contact}
          onChange={(e) => setContact(e.target.value)}
          placeholder="Contact Number"
          className="w-full bg-[#222] p-3 rounded-xl mb-6 outline-none"
        />

        <button
          onClick={handleUpdate}
          className="w-full bg-blue-600 hover:bg-blue-700 py-3 rounded-xl font-semibold transition"
        >
          Update Room
        </button>
      </div>
    </div>
  );
};

export default EditRoom;
