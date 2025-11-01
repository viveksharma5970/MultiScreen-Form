import { useState } from "react";

export const Screen3 = ({ setScreen, setMainData, onSubmit }) => {
  const [screen3Data, setScreen3Data] = useState({
    qualification: "",
    field: "",
    institute: "",
    university: "",
    passingYear: "",
    marks: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setScreen3Data((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const allFilled = Object.values(screen3Data).every((val) => val.trim() !== "");
    if (!allFilled) {
      alert("Please fill in all educational details before submitting.");
      return;
    }

    // Update main data
    const fullFormData = (prev) => ({
      ...prev,
      "educational details": screen3Data,
    });

    setMainData((prev) => {
      const completeData = fullFormData(prev);

      // Send to backend
      fetch("http://localhost:8000/todo", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(completeData),
      })
      onSubmit();
    });
  };

  return (
    <>
      <h3 className="text-xl font-semibold text-amber-700 mb-4">Educational Details</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <select
          name="qualification"
          id="qualification"
          value={screen3Data.qualification}
          onChange={handleChange}
          required
          className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-amber-400"
        >
          <option value="">Select Highest Qualification</option>
          <option value="10th">10th</option>
          <option value="12th">12th</option>
          <option value="bachelor">Bachelor’s</option>
          <option value="master">Master’s</option>
          <option value="phd">PhD</option>
        </select>

        <input
          type="text"
          name="field"
          id="field"
          value={screen3Data.field}
          onChange={handleChange}
          placeholder="Field of Study / Specialization"
          required
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400"
        />

        <input
          type="text"
          name="institute"
          id="institute"
          value={screen3Data.institute}
          onChange={handleChange}
          placeholder="School / College Name"
          required
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400"
        />

        <input
          type="text"
          name="university"
          id="university"
          value={screen3Data.university}
          onChange={handleChange}
          placeholder="Board / University"
          required
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400"
        />

        <input
          type="number"
          name="passingYear"
          id="passingYear"
          value={screen3Data.passingYear}
          onChange={handleChange}
          placeholder="Year of Passing"
          required
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400"
        />

        <input
          type="text"
          name="marks"
          id="marks"
          value={screen3Data.marks}
          onChange={handleChange}
          placeholder="Marks / CGPA / Percentage"
          required
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400"
        />

        <div className="flex justify-between pt-4">
          <button
            type="button"
            onClick={() => setScreen((prev) => prev - 1)}
            className="px-6 py-2 bg-gray-300 text-gray-800 rounded-lg hover:bg-gray-400 transition"
          >
            Back
          </button>
          <button
            type="submit"
            className="px-6 py-2 bg-amber-500 text-white rounded-lg hover:bg-amber-600 transition"
          >
            Submit
          </button>
        </div>
      </form>
    </>
  );
};
