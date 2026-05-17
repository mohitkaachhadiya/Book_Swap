import React, { useContext, useState } from "react";
import { toast } from "react-toastify";
import Navbar from "../componet/Navbar";
import { useNavigate } from "react-router-dom";
import { Appcontex } from "../contex/Appcontex";
import { BOOK_CONDITIONS, BOOK_GENRES } from "../constants/appConfig";
import { bookService } from "../services/bookService";

const initialForm = {
  title: "",
  author: "",
  description: "",
  condition: "",
  genre: "",
  imageUrl: "",
  status: "Available",
  ProImgPublicId: "",
};

const AddBook = () => {
  const { user } = useContext(Appcontex);
  const navigate = useNavigate();
  const [form, setForm] = useState(initialForm);
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const updateField = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("image", file);
    setUploading(true);
    try {
      const { data } = await bookService.uploadImage(formData);
      updateField("imageUrl", data.imageUrl);
      updateField("ProImgPublicId", data.publicId);
      toast.success("Image uploaded successfully");
    } catch (error) {
      toast.error(error.message || "Image upload failed");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user?._id) return toast.error("Please login first");
    if (!form.imageUrl) return toast.error("Please upload a book image");

    setSubmitting(true);
    try {
      const { data } = await bookService.create(form);
      if (data.success) {
        toast.success(data.message);
        setForm(initialForm);
        navigate("/books");
      }
    } catch (error) {
      toast.error(error.message || "Failed to add book");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Navbar />
      <h5 onClick={() => navigate("/home")} style={{ backgroundColor: "#fffbf0", padding: "10px 0px 0px 40px", textDecoration: "underline", cursor: "pointer" }}>return to Home</h5>
      <div className="addbook-contanier">
        <form className="add-form" onSubmit={handleSubmit}>
          <div className="form-img" style={{ backgroundImage: form.imageUrl ? `url(${form.imageUrl})` : "none" }}>
            <h3>BOOK SWAP</h3>
            <input type="file" accept="image/*" onChange={handleFileChange} required />
            {uploading && <p>Uploading...</p>}
          </div>
          <div className="field">
            <p style={{ fontSize: "12px", fontWeight: "bold" }}>Note: click left page for image</p>
            <div><label>Title*</label><input className="inputbook" value={form.title} onChange={(e) => updateField("title", e.target.value)} required /></div>
            <div><label>Author*</label><input className="inputbook" value={form.author} onChange={(e) => updateField("author", e.target.value)} required /></div>
            <div>
              <label>Condition*</label>
              <select className="inputbook" value={form.condition} onChange={(e) => updateField("condition", e.target.value)} required>
                <option value="" hidden>select</option>
                {BOOK_CONDITIONS.map((condition) => <option key={condition} value={condition}>{condition}</option>)}
              </select>
            </div>
            <div>
              <label>Genre</label>
              <select className="inputbook" value={form.genre} onChange={(e) => updateField("genre", e.target.value)}>
                <option value="" hidden>select</option>
                {BOOK_GENRES.map((genre) => <option key={genre} value={genre}>{genre}</option>)}
              </select>
            </div>
            <div>
              <label>Status</label>
              <select className="inputbook" value={form.status} onChange={(e) => updateField("status", e.target.value)}>
                <option value="Available">Available</option>
                <option value="Reserved">Reserved</option>
                <option value="Exchanged">Exchanged</option>
              </select>
            </div>
            <div><label>Description</label><textarea className="inputbookk" rows="10" cols="37" value={form.description} onChange={(e) => updateField("description", e.target.value)} /></div>
            <button disabled={submitting || uploading} className="add-book" type="submit">{submitting ? "Saving..." : "Add Book"}</button>
          </div>
        </form>
      </div>
    </>
  );
};

export default AddBook;
