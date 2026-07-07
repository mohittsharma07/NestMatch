import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import Rooms from "./pages/Rooms";
import Roommates from "./pages/Roommates";
import MatchFinder from "./pages/MatchFinder";
import AddRoom from "./pages/AddRoom";
import RoomDetails from "./pages/RoomDetails";
import About from "./pages/About";
import SavedRooms from "./pages/SavedRooms";
import EditRoom from "./pages/EditRoom";
import AddRoommate from "./pages/AddRoommate";
import RoommateDetail from "./pages/RoommateDetail";
import EditRoommate from "./pages/EditRoommate";
import SavedRoommates from "./pages/SavedRoommates";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-950 text-white">
        <Routes>
          {/* PUBLIC ROUTES */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* PROTECTED ROUTES*/}
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <>
                  <Navbar />
                  <Home />
                  <Footer />
                </>
              </ProtectedRoute>
            }
          />

          <Route
            path="/rooms"
            element={
              <ProtectedRoute>
                <>
                  <Navbar />
                  <Rooms />
                  <Footer />
                </>
              </ProtectedRoute>
            }
          />

          <Route
            path="/roommates"
            element={
              <ProtectedRoute>
                <>
                  <Navbar />
                  <Roommates />
                  <Footer />
                </>
              </ProtectedRoute>
            }
          />

          <Route
            path="/match-finder"
            element={
              <ProtectedRoute>
                <>
                  <Navbar />
                  <MatchFinder />
                  <Footer />
                </>
              </ProtectedRoute>
            }
          />

          <Route
            path="/add-room"
            element={
              <ProtectedRoute>
                <>
                  <Navbar />
                  <AddRoom />
                  <Footer />
                </>
              </ProtectedRoute>
            }
          />

          <Route
            path="/room-details/:id"
            element={
              <ProtectedRoute>
                <>
                  <Navbar />
                  <RoomDetails />
                  <Footer />
                </>
              </ProtectedRoute>
            }
          />

          <Route
            path="/about"
            element={
              <ProtectedRoute>
                <>
                  <Navbar />
                  <About />
                  <Footer />
                </>
              </ProtectedRoute>
            }
          />

          <Route
            path="/saved-rooms"
            element={
              <ProtectedRoute>
                <>
                  <Navbar />
                  <SavedRooms />
                  <Footer />
                </>
              </ProtectedRoute>
            }
          />

          <Route
            path="/edit-room/:id"
            element={
              <ProtectedRoute>
                <>
                  <Navbar />
                  <EditRoom />
                  <Footer />
                </>
              </ProtectedRoute>
            }
          />

          <Route
            path="/add-roommate"
            element={
              <ProtectedRoute>
                <>
                  <Navbar />
                  <AddRoommate />
                  <Footer />
                </>
              </ProtectedRoute>
            }
          />

          <Route
            path="/roommate/:id"
            element={
              <ProtectedRoute>
                <>
                  <Navbar />
                  <RoommateDetail />
                  <Footer />
                </>
              </ProtectedRoute>
            }
          />

          <Route
            path="/edit-roommate/:id"
            element={
              <ProtectedRoute>
                <>
                  <Navbar />
                  <EditRoommate />
                  <Footer />
                </>
              </ProtectedRoute>
            }
          />

          <Route
            path="/saved-roommates"
            element={
              <ProtectedRoute>
                <>
                  <Navbar />
                  <SavedRoommates />
                  <Footer />
                </>
              </ProtectedRoute>
            }
          />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <>
                  <Navbar />
                  <Dashboard />
                  <Footer />
                </>
              </ProtectedRoute>
            }
          />

          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <>
                  <Navbar />
                  <Profile />
                  <Footer />
                </>
              </ProtectedRoute>
            }
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
