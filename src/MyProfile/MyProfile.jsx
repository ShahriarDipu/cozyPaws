import React, { use, useContext, useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  User,
  Mail,
  Camera,
  Calendar,
  Shield,
  Heart,
  Settings,
  Edit2,
  Save,
  X,
} from "lucide-react";
import { Footer } from "../Footer/Footer";

import { Navigate } from "react-router";
import Navbar from "../Navbar/Navbar";
import toast from "react-hot-toast";
import { AuthContext } from "../Context/AuthContext";

export default function MyProfile() {
 

  const { user, updateUserProfile,loading } = use(AuthContext);

  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [editName, setEditName] = useState("");
  const [editPhoto, setEditPhoto] = useState("");

  useEffect(() => {
    if (user) {
      setEditName(user.displayName || "");
      setEditPhoto(user.photoURL || "");
    }
  }, [user]);
if (loading) {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <span className="text-lg font-semibold">Loading profile...</span>
    </div>
  );
}

  if (!user) {
    return <Navigate to="/loginRegister" replace />;
  }

  const { displayName, email, photoURL, metadata } = user;
  const currentName = isEditing
  ? editName
  : editName || displayName;

const currentPhoto = isEditing
  ? editPhoto
  : editPhoto || photoURL;


  const handleSave = async () => {
    setIsSaving(true);
    try {
     await updateUserProfile({
  displayName: editName,
  photoURL: editPhoto,
});

      toast.success("Profile updated successfully!");
      setIsEditing(false);
    } catch (error) {
      toast.error("Failed to update profile");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white py-12 relative">
        {/* TOP GRADIENT */}
        <div className="absolute top-0 left-0 right-0 h-64 bg-gradient-to-r from-sky-500 to-blue-600" />

        <div className="max-w-4xl mx-auto px-4 relative z-10 mb-10">

          {/* HEADER */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center pt-32"
          >
            <div className="relative inline-block">
            {currentPhoto ? (
  <img
    src={currentPhoto}
    alt="Profile"
    className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-xl"
  />
) : (
  <div className="w-32 h-32 rounded-full bg-gradient-to-br from-sky-400 to-blue-600 text-white flex items-center justify-center text-4xl font-bold border-4 border-white shadow-xl">
    {currentName?.charAt(0) || "U"}
  </div>
)}
              {isEditing && (
                <div className="absolute bottom-0 right-0 p-2 bg-sky-600 rounded-full">
                  <Camera className="w-5 h-5 text-white" />
                </div>
              )}
            </div>

          <h1 className="text-3xl font-bold mt-4">
  {currentName || "User"}
</h1>
            <p className="mt-1">{email}</p>
          </motion.div>

          {/* PROFILE INFO */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-8 bg-white rounded-2xl shadow-xl"
          >
            {/* HEADER */}
            <div className="border-b px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <User className="w-5 h-5 text-sky-600" />
                <h2 className="text-lg font-semibold">Profile Information</h2>
              </div>

              {!isEditing ? (
                <button
                  onClick={() => setIsEditing(true)}
                  className="flex items-center gap-2 text-sky-600 hover:text-sky-700"
                >
                  <Edit2 className="w-4 h-4" />
                  Edit
                </button>
              ) : (
                <div className="flex gap-2">
                  <button
                    onClick={() => setIsEditing(false)}
                    className="p-2 rounded-lg hover:bg-slate-100"
                  >
                    <X className="w-4 h-4" />
                  </button>
                  <button
                    onClick={handleSave}
                    disabled={isSaving}
                    className="flex items-center gap-2 px-3 py-1 rounded-lg bg-sky-600 text-white hover:bg-sky-700"
                  >
                    <Save className="w-4 h-4" />
                    {isSaving ? "Saving..." : "Save"}
                  </button>
                </div>
              )}
            </div>

            {/* CONTENT */}
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">

              <InfoBox
                icon={<User className="w-5 h-5 text-sky-600" />}
                label="Name"
                value={
                  isEditing ? (
                    <input
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className="border rounded px-2 py-1 w-full"
                    />
                  ) : (
                    displayName || "Not provided"
                  )
                }
              />

           <InfoBox
  icon={<Camera className="w-5 h-5 text-sky-600" />}
  label="Photo URL"
  value={
    isEditing ? (
  
      <input
        value={editPhoto}
        onChange={(e) => setEditPhoto(e.target.value)}
        className="border rounded px-2 py-1 w-full"
      />

    ) : (
      editPhoto || "Not provided"
    )
  }
/>

              <InfoBox
                icon={<Mail className="w-5 h-5 text-sky-600" />}
                label="Email"
                value={email}
              />

              <InfoBox
                icon={<Calendar className="w-5 h-5 text-sky-600" />}
                label="Member Since"
                value={new Date(metadata.creationTime).toDateString()}
              />

              <InfoBox
                icon={<Shield className="w-5 h-5 text-sky-600" />}
                label="Account Status"
                value="Active"
                highlight
              />
            </div>
          </motion.div>

          {/* STATS */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6"
          >
            <StatBox
              icon={<Heart className="w-6 h-6 text-pink-600" />}
              title="Favorites"
              value="0"
              bg="bg-pink-100"
            />
            <StatBox
              icon={<Calendar className="w-6 h-6 text-sky-600" />}
              title="Bookings"
              value="0"
              bg="bg-sky-100"
            />
            <StatBox
              icon={<Settings className="w-6 h-6 text-amber-600" />}
              title="Status"
              value="Active"
              bg="bg-amber-100"
            />
          </motion.div>

        </div>

        <Footer />
      </div>
    </>
  );
}

/* ===== Helpers ===== */

function InfoBox({ icon, label, value, highlight }) {
  return (
    <div className="p-4 bg-slate-50 rounded-xl">
      <div className="flex items-center gap-3 mb-2">
        <div className="p-2 bg-sky-100 rounded-lg">{icon}</div>
        <span className="text-sm text-slate-500">{label}</span>
      </div>
      <div
        className={`text-lg font-semibold ml-11 break-all whitespace-normal overflow-hidden ${
          highlight ? "text-green-600" : "text-slate-900"
        }`}
      >
        {value}
      </div>
    </div>
  );
}

function StatBox({ icon, title, value, bg }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 flex items-center gap-4">
      <div className={`p-3 rounded-xl ${bg}`}>{icon}</div>
      <div>
        <p className="text-2xl font-bold">{value}</p>
        <p className="text-sm text-slate-500">{title}</p>
      </div>
    </div>
  );
}
