import React, { useContext, useEffect, useState } from "react";
import { toast } from "react-toastify";
import { assets } from "../src/assets/assets";
import Navbar from "../componet/Navbar";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import { Appcontex } from "../contex/Appcontex";
import EmptyState from "../components/common/EmptyState";
import Loader from "../components/common/Loader";
import SwapRequestCard from "../components/swap/SwapRequestCard";
import { authService } from "../services/authService";
import { bookService } from "../services/bookService";
import { swapService } from "../services/swapService";

const Profile = () => {
  const { user, setuser } = useContext(Appcontex);
  const [profile, setProfile] = useState(user);
  const [myBooks, setMyBooks] = useState([]);
  const [swapRequests, setSwapRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: "", contactInfo: "", location: "", bio: "", favoriteGenres: "" });

  const hydrateForm = (nextProfile) => {
    setForm({
      name: nextProfile?.name || "",
      contactInfo: nextProfile?.contactInfo || "",
      location: nextProfile?.location || "",
      bio: nextProfile?.bio || "",
      favoriteGenres: nextProfile?.favoriteGenres?.join(", ") || "",
    });
  };

  const loadProfile = async () => {
    setLoading(true);
    try {
      const [profileRes, booksRes, requestsRes] = await Promise.all([
        authService.me(),
        bookService.mine(),
        swapService.incoming(),
      ]);
      setProfile(profileRes.data.user);
      setuser(profileRes.data.user);
      localStorage.setItem("user", JSON.stringify(profileRes.data.user));
      setMyBooks(booksRes.data.books || []);
      setSwapRequests(requestsRes.data.requests || []);
      hydrateForm(profileRes.data.user);
    } catch (error) {
      toast.error(error.message || "Failed to load profile");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProfile();
  }, []);

  const saveProfile = async () => {
    try {
      const payload = {
        ...form,
        favoriteGenres: form.favoriteGenres.split(",").map((genre) => genre.trim()).filter(Boolean),
      };
      const { data } = await authService.updateMe(payload);
      setProfile(data.user);
      setuser(data.user);
      localStorage.setItem("user", JSON.stringify(data.user));
      setEditing(false);
      toast.success(data.message);
    } catch (error) {
      toast.error(error.message || "Failed to update profile");
    }
  };

  const respond = async (id, status) => {
    try {
      const { data } = await swapService.respond(id, status);
      if (data.success) {
        toast.success(data.message);
        await loadProfile();
      }
    } catch (error) {
      toast.error(error.message || "Failed to respond");
    }
  };

  if (loading) return <><Navbar /><Loader message="Loading profile..." /></>;

  return (
    <>
      <Navbar />
      <div className="profile-page">
        <div className="account">
          <div className="user-circle"><img src={assets.userprofile} alt={profile?.name || "User"} /></div>
          <div className="bio">
            <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
              <h1>{profile?.name}</h1>
              <SettingsOutlinedIcon onClick={() => setEditing((value) => !value)} style={{ cursor: "pointer" }} />
            </div>
            <hr />
            {editing ? (
              <div className="profile-edit-form">
                <input value={form.name} onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))} placeholder="Name" />
                <input value={form.contactInfo} onChange={(e) => setForm((prev) => ({ ...prev, contactInfo: e.target.value }))} placeholder="Contact" />
                <input value={form.location} onChange={(e) => setForm((prev) => ({ ...prev, location: e.target.value }))} placeholder="Location" />
                <input value={form.favoriteGenres} onChange={(e) => setForm((prev) => ({ ...prev, favoriteGenres: e.target.value }))} placeholder="Favorite genres, comma separated" />
                <textarea value={form.bio} onChange={(e) => setForm((prev) => ({ ...prev, bio: e.target.value }))} placeholder="About me" />
                <button className="accept" onClick={saveProfile}>Save</button>
              </div>
            ) : (
              <div style={{ display: "grid", gridTemplateColumns: "150px 1fr", rowGap: "10px", columnGap: "20px" }}>
                <h4>Email:</h4><p>{profile?.email}</p>
                <h4>Contact:</h4><p>{profile?.contactInfo || "Not added"}</p>
                <h4>Location:</h4><p>{profile?.location || "Not added"}</p>
                <h4>Activity:</h4><p>Joined {profile?.createdAt ? new Date(profile.createdAt).toLocaleDateString() : "recently"}</p>
                <h4>Favorite Books:</h4><p>{profile?.favoriteGenres?.join(", ") || "Not added"}</p>
                <h4>About me:</h4><p>{profile?.bio || "No bio yet"}</p>
              </div>
            )}
          </div>

          <div className="swap-requests-container">
            <h3>Incoming Swap Requests</h3>
            {swapRequests.length ? swapRequests.map((request) => (
              <SwapRequestCard key={request._id} request={request} onAccept={(id) => respond(id, "Accepted")} onReject={(id) => respond(id, "Rejected")} />
            )) : <EmptyState title="No pending requests" description="Requests for your books will appear here." />}
          </div>
        </div>
        <hr />
        <div className="popular-books">
          <h2>My Books</h2>
          {myBooks.length ? (
            <div className="book-cards">
              {myBooks.map((book) => (
                <div key={book._id} className="book-card">
                  <img src={book.imageUrl} className="book-image" alt={book.title} />
                  <h4>{book.title}</h4>
                  <p>{book.author}</p>
                  <p>{book.status}</p>
                </div>
              ))}
            </div>
          ) : <EmptyState title="No books listed" description="Add a book to start swapping." />}
        </div>
      </div>
    </>
  );
};

export default Profile;
