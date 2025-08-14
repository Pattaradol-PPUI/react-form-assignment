import { useState } from "react";
import { movies } from "../constants/movielist";

export function Form() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [selectedMovie, setSelectedMovie] = useState("");
  const [comment, setComment] = useState("");
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validateForm = () => {
    const newErrors = {};

    if (!name.trim()) newErrors.name = "โปรดใส่ชื่อของคุณ";
    if (!email.trim()) {
      newErrors.email = "โปรดใส่อีเมลของคุณ";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "รูปแบบอีเมลไม่ถูกต้อง";
    }
    if (!selectedMovie) newErrors.movie = "กรุณาเลือกหนังที่คุณชอบ";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      setSubmitted(true);
    }
  };

  const handleReset = () => {
    setName("");
    setEmail("");
    setSelectedMovie("");
    setComment("");
    setErrors({});
    setSubmitted(false);
  };

  if (submitted) {
    return (
      <div className="max-w-md mx-auto p-6 bg-gradient-to-br from-white to-gray-100 shadow-xl rounded-2xl">
        <h2 className="text-2xl font-bold mb-6 text-center text-green-600">✅ ลงทะเบียนสำเร็จ!</h2>
        <div className="space-y-2 text-gray-700">
          <p><strong>ชื่อ:</strong> {name}</p>
          <p><strong>อีเมล:</strong> {email}</p>
          <p><strong>หนังที่ชอบ:</strong> {selectedMovie}</p>
          {comment && <p><strong>ความคิดเห็น:</strong> {comment}</p>}
        </div>
        <button
          onClick={handleReset}
          className="mt-6 w-full px-4 py-2 bg-blue-500 hover:bg-blue-600 transition text-white font-medium rounded-lg shadow"
        >
          🔄 ทำแบบสำรวจใหม่
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-md mx-auto p-6 bg-gradient-to-br from-white to-gray-50 shadow-lg rounded-2xl"
    >
      <h1 className="text-3xl font-extrabold mb-6 text-center text-blue-600">🎬 แบบสำรวจภาพยนตร์</h1>

      {/* Name */}
      <div className="mb-5">
        <label className="block font-semibold mb-1 text-gray-700">ชื่อ</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full border border-gray-300 p-3 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition"
        />
        {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
      </div>

      {/* Email */}
      <div className="mb-5">
        <label className="block font-semibold mb-1 text-gray-700">อีเมล</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border border-gray-300 p-3 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition"
        />
        {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
      </div>

      {/* Movies */}
      <div className="mb-5">
        <label className="block font-semibold mb-2 text-gray-700">เลือกหนังที่คุณชอบ</label>
        <div className="space-y-2">
          {movies.map((movie) => (
            <label
              key={movie.title}
              className={`flex items-center p-2 rounded-lg cursor-pointer border transition ${
                selectedMovie === movie.title ? "bg-blue-100 border-blue-400" : "border-gray-300 hover:bg-gray-100"
              }`}
            >
              <input
                type="radio"
                name="movie"
                value={movie.title}
                checked={selectedMovie === movie.title}
                onChange={(e) => setSelectedMovie(e.target.value)}
                className="mr-3"
              />
              {movie.title} ({movie.year}) - {movie.director}
            </label>
          ))}
        </div>
        {errors.movie && <p className="text-red-500 text-sm mt-1">{errors.movie}</p>}
      </div>

      {/* Comment */}
      <div className="mb-5">
        <label className="block font-semibold mb-1 text-gray-700">ความคิดเห็น (ไม่จำเป็น)</label>
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          className="w-full border border-gray-300 p-3 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition"
        />
      </div>

      {/* Buttons */}
      <div className="flex gap-3">
        <button
          type="submit"
          className="flex-1 px-4 py-3 bg-green-500 hover:bg-green-600 transition text-white font-medium rounded-lg shadow"
        >
          📤 ส่งแบบสำรวจ
        </button>
        <button
          type="button"
          onClick={handleReset}
          className="flex-1 px-4 py-3 bg-gray-300 hover:bg-gray-400 transition font-medium rounded-lg shadow"
        >
          🔄 รีเซ็ต
        </button>
      </div>
    </form>
  );
}
