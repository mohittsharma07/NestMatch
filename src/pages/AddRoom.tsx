import { useState } from "react";
import { collection, addDoc } from "firebase/firestore";
import { auth, db } from "../firebase";

const AddRoom = () => {
  const [roomName, setRoomName] = useState("");
  const [ownerName, setOwnerName] = useState("");
  const [city, setCity] = useState("");
  const [rent, setRent] = useState("");
  const [capacity, setCapacity] = useState("");
  const [roomType, setRoomType] = useState("");
  const [description, setDescription] = useState("");
  const [contact, setContact] = useState("");
  const [image, setImage] = useState("");

  const [wifi, setWifi] = useState(false);
  const [furnished, setFurnished] = useState(false);
  const [parking, setParking] = useState(false);

  const [genderPreference, setGenderPreference] = useState("");
  const [occupation, setOccupation] = useState("");
  const [smoking, setSmoking] = useState("");
  const [drinking, setDrinking] = useState("");
  const [foodHabit, setFoodHabit] = useState("");
  const [pets, setPets] = useState("");
  const [foodIncluded, setFoodIncluded] = useState(false);
  const [sleepSchedule, setSleepSchedule] = useState("");

  const handleImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const data = new FormData();

    data.append("file", file);
    data.append("upload_preset", "nestmatch");

    try {
      const res = await fetch(
        "https://api.cloudinary.com/v1_1/dcplm9uwo/image/upload",
        {
          method: "POST",
          body: data,
        },
      );

      const result = await res.json();

      setImage(result.secure_url);
    } catch (error) {
      console.error(error);
      alert("Image upload failed");
    }
  };

  const handlePublish = async () => {
    if (
      !roomName ||
      !ownerName ||
      !city ||
      !rent ||
      !roomType ||
      !description ||
      !contact ||
      !capacity
    ) {
      alert("Please fill all fields");
      return;
    }

    const newRoom = {
      title: roomName,
      city,
      rent: Number(rent),
      capacity: Number(capacity),
      type: roomType as "Shared" | "Private",
      image:
        image ||
        "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1200",
      description,
      ownerName,
      contact,
      wifi,
      furnished,
      parking,
      genderPreference,
      occupation,
      smoking,
      drinking,
      foodHabit,
      pets,
      foodIncluded,
      sleepSchedule,

      ownerId: auth.currentUser?.uid,
      createdAt: Date.now(),
    };

    try {
      const docRef = await addDoc(collection(db, "rooms"), newRoom);

      console.log("Room ID:", docRef.id);

      alert("Room Added Successfully✅");
    } catch (error: any) {
      console.log(error.code);
      console.log(error.message);
      console.log(error);

      alert("error.message");
      return;
    }

    setRoomName("");
    setOwnerName("");
    setCity("");
    setRent("");
    setCapacity("");
    setRoomType("");
    setDescription("");
    setContact("");
    setImage("");

    setWifi(false);
    setFurnished(false);
    setParking(false);
    setFoodIncluded(false);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white px-4 md:px-6 py-12">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-10">
          Add New Room
        </h1>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Form */}
          <div className="bg-[#151515] p-6 md:p-8 rounded-3xl border border-gray-800">
            <div className="space-y-5">
              <div className="grid md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Room Title"
                  value={roomName}
                  onChange={(e) => setRoomName(e.target.value)}
                  className="w-full bg-[#222] px-4 py-3 rounded-xl outline-none border border-gray-700"
                />

                <input
                  type="text"
                  placeholder="Owner Name"
                  value={ownerName}
                  onChange={(e) => setOwnerName(e.target.value)}
                  className="w-full bg-[#222] px-4 py-3 rounded-xl outline-none border border-gray-700"
                />

                <input
                  type="text"
                  placeholder="City"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full bg-[#222] px-4 py-3 rounded-xl outline-none border border-gray-700"
                />

                <input
                  type="number"
                  placeholder="Monthly Rent"
                  value={rent}
                  onChange={(e) => setRent(e.target.value)}
                  className="w-full bg-[#222] px-4 py-3 rounded-xl outline-none border border-gray-700"
                />

                <input
                  type="number"
                  placeholder="Number of Roommates"
                  value={capacity}
                  onChange={(e) => setCapacity(e.target.value)}
                  className="w-full bg-[#222] px-4 py-3 rounded-xl outline-none border border-gray-700"
                />

                <select
                  value={roomType}
                  onChange={(e) => setRoomType(e.target.value)}
                  className="w-full bg-[#222] px-4 py-3 rounded-xl outline-none border border-gray-700 md:col-span-2"
                >
                  <option value="">Select Room Type</option>
                  <option value="Shared">Shared</option>
                  <option value="Private">Private</option>
                </select>
              </div>

              <textarea
                placeholder="Room Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-[#222] px-4 py-3 rounded-xl outline-none border border-gray-700 min-h-[120px]"
              />

              <input
                type="text"
                placeholder="Contact Number"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                className="w-full bg-[#222] px-4 py-3 rounded-xl outline-none border border-gray-700"
              />

              <div className="grid md:grid-cols-2 gap-4">
                <select
                  value={genderPreference}
                  onChange={(e) => setGenderPreference(e.target.value)}
                  className="w-full bg-[#222] text-white px-4 py-3 rounded-xl outline-none border border-gray-700"
                >
                  <option value="">Gender Preference</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Any">Any</option>
                </select>

                <select
                  value={occupation}
                  onChange={(e) => setOccupation(e.target.value)}
                  className="w-full bg-[#222] text-white px-4 py-3 rounded-xl outline-none border border-gray-700"
                >
                  <option value="">Occupation</option>
                  <option value="Student">Student</option>
                  <option value="Working Professional">Working</option>
                  <option value="Any">Any</option>
                </select>

                <select
                  value={smoking}
                  onChange={(e) => setSmoking(e.target.value)}
                  className="w-full bg-[#222] text-white px-4 py-3 rounded-xl outline-none border border-gray-700"
                >
                  <option value="">Smoking Preference</option>
                  <option value="Allowed">Allowed</option>
                  <option value="Not Allowed">Not Allowed</option>
                </select>

                <select
                  value={drinking}
                  onChange={(e) => setDrinking(e.target.value)}
                  className="w-full bg-[#222] text-white px-4 py-3 rounded-xl outline-none border border-gray-700"
                >
                  <option value="">Drinking Preference</option>
                  <option value="Allowed">Allowed</option>
                  <option value="Not Allowed">Not Allowed</option>
                </select>

                <select
                  value={foodHabit}
                  onChange={(e) => setFoodHabit(e.target.value)}
                  className="w-full bg-[#222] text-white px-4 py-3 rounded-xl outline-none border border-gray-700"
                >
                  <option value="">Food Habit</option>
                  <option value="Vegetarian">Vegetarian</option>
                  <option value="Non-Vegetarian">Non-Vegetarian</option>
                  <option value="Any">Any</option>
                </select>

                <select
                  value={pets}
                  onChange={(e) => setPets(e.target.value)}
                  className="w-full bg-[#222] text-white px-4 py-3 rounded-xl outline-none border border-gray-700"
                >
                  <option value="">Pets</option>
                  <option value="Allowed">Allowed</option>
                  <option value="Not Allowed">Not Allowed</option>
                </select>

                <select
                  value={sleepSchedule}
                  onChange={(e) => setSleepSchedule(e.target.value)}
                  className="w-full bg-[#222] text-white px-4 py-3 rounded-xl outline-none border border-gray-700 md:col-span-2"
                >
                  <option value="">Sleep Schedule</option>
                  <option value="Early Sleeper">Early Sleeper</option>
                  <option value="Night Owl">Night Owl</option>
                  <option value="Any">Flexible</option>
                </select>
              </div>

              {/* Amenities */}

              <div className="grid md:grid-cols-4 gap-3">
                <label className="flex items-center gap-3 bg-[#222] p-3 rounded-xl cursor-pointer">
                  <input
                    type="checkbox"
                    checked={wifi}
                    onChange={(e) => setWifi(e.target.checked)}
                  />
                  WiFi
                </label>

                <label className="flex items-center gap-3 bg-[#222] p-3 rounded-xl cursor-pointer">
                  <input
                    type="checkbox"
                    checked={furnished}
                    onChange={(e) => setFurnished(e.target.checked)}
                  />
                  Furnished
                </label>

                <label className="flex items-center gap-3 bg-[#222] p-3 rounded-xl cursor-pointer">
                  <input
                    type="checkbox"
                    checked={parking}
                    onChange={(e) => setParking(e.target.checked)}
                  />
                  Parking
                </label>

                <label className="flex items-center gap-3 bg-[#222] p-3 rounded-xl cursor-pointer">
                  <input
                    type="checkbox"
                    checked={foodIncluded}
                    onChange={(e) => setFoodIncluded(e.target.checked)}
                  />
                  Food Included
                </label>
              </div>

              <input
                type="file"
                accept="image/*"
                onChange={handleImage}
                className="w-full bg-[#222] px-4 py-3 rounded-xl border border-gray-700"
              />

              <button
                onClick={handlePublish}
                className="w-full bg-purple-600 hover:bg-purple-700 py-3 rounded-xl font-semibold transition-all duration-300"
              >
                Publish Room
              </button>
            </div>
          </div>

          {/* Live Preview */}

          <div className="bg-[#151515] p-6 md:p-8 rounded-3xl border border-gray-800">
            <h2 className="text-2xl font-bold mb-6">Live Preview</h2>

            <div className="bg-[#1E1E1E] rounded-2xl overflow-hidden">
              <div className="h-64 overflow-hidden">
                <img
                  src={
                    image ||
                    "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1200"
                  }
                  alt="Room"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold">
                  {roomName || "Room Title"}
                </h3>

                <p className="text-yellow-400 mt-2">
                  👤 {ownerName || "Owner Name"}
                </p>

                <p className="text-gray-400 mt-2">📍 {city || "City"}</p>

                <p className="text-green-400 text-2xl font-bold mt-3">
                  ₹{rent || "0"} / month
                </p>

                <div className="mt-4">
                  <span className="bg-purple-500/20 text-purple-400 px-3 py-1 rounded-full text-sm">
                    {roomType || "Room Type"}
                  </span>
                </div>

                <p className="text-gray-300 mt-5 leading-relaxed">
                  {description || "Room Description"}
                </p>

                <p className="text-blue-400 mt-4">
                  📞 {contact || "Contact Number"}
                </p>

                <div className="flex flex-wrap gap-2 mt-5">
                  {wifi && (
                    <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-lg">
                      📶 WiFi
                    </span>
                  )}

                  {furnished && (
                    <span className="bg-blue-500/20 text-blue-400 px-3 py-1 rounded-lg">
                      🛏️ Furnished
                    </span>
                  )}

                  {parking && (
                    <span className="bg-yellow-500/20 text-yellow-400 px-3 py-1 rounded-lg">
                      🚗 Parking
                    </span>
                  )}

                  {foodIncluded && (
                    <span className="bg-red-500/20 text-red-400 px-3 py-1 rounded-lg">
                      🍛 Food Included
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-3 mt-6">
                  {genderPreference && (
                    <div className="bg-[#252525] p-3 rounded-xl">
                      <p className="text-gray-400 text-sm">Gender</p>
                      <p>{genderPreference}</p>
                    </div>
                  )}

                  {occupation && (
                    <div className="bg-[#252525] p-3 rounded-xl">
                      <p className="text-gray-400 text-sm">Occupation</p>
                      <p>{occupation}</p>
                    </div>
                  )}

                  {smoking && (
                    <div className="bg-[#252525] p-3 rounded-xl">
                      <p className="text-gray-400 text-sm">Smoking</p>
                      <p>{smoking}</p>
                    </div>
                  )}

                  {drinking && (
                    <div className="bg-[#252525] p-3 rounded-xl">
                      <p className="text-gray-400 text-sm">Drinking</p>
                      <p>{drinking}</p>
                    </div>
                  )}

                  {foodHabit && (
                    <div className="bg-[#252525] p-3 rounded-xl">
                      <p className="text-gray-400 text-sm">Food Habit</p>
                      <p>{foodHabit}</p>
                    </div>
                  )}

                  {pets && (
                    <div className="bg-[#252525] p-3 rounded-xl">
                      <p className="text-gray-400 text-sm">Pets</p>
                      <p>{pets}</p>
                    </div>
                  )}

                  {sleepSchedule && (
                    <div className="bg-[#252525] p-3 rounded-xl col-span-2">
                      <p className="text-gray-400 text-sm">Sleep Schedule</p>
                      <p>{sleepSchedule}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddRoom;
