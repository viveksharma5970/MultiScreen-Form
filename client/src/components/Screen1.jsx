import { useState } from "react";

export const Screen1 = ({setScreen, setMainData }) => {
    const [screen1Data, setScreen1Data] = useState({
        name: "",
        email: "",
        mobile: "",
        dob: "",
        gender: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setScreen1Data((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleNext = () => {
        const allFilled = Object.values(screen1Data).every(val => val.trim() !== "");
    
    if (!allFilled) {
        alert("Please fill in all fields before proceeding.");
        return;
    }
        setMainData((prev) => ({
            ...prev,
            "personal details": screen1Data,
        }));
        setScreen((prev) => prev + 1);
    };

    return (
        <>
            <h3 className="text-xl font-semibold text-amber-700 mb-4">Personal Details</h3>
            <div className="space-y-4">
                <input
                    type="text"
                    name="name"
                    id="name"
                    value={screen1Data.name}
                    onChange={handleChange}
                    placeholder="Full Name"
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
                <input
                    type="email"
                    name="email"
                    id="email"
                    value={screen1Data.email}
                    onChange={handleChange}
                    placeholder="Email"
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
                <input
                    type="tel"
                    name="mobile"
                    id="mobile"
                    value={screen1Data.mobile}
                    onChange={handleChange}
                    placeholder="Mobile Number"
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
                <input
                    type="date"
                    name="dob"
                    id="dob"
                    value={screen1Data.dob}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
                <select
                    name="gender"
                    id="gender"
                    value={screen1Data.gender}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-amber-400"
                >
                    <option value="">Select Gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                </select>

                <div className="flex justify-end">
                    <button
                        type="button"
                        onClick={handleNext}
                        className="mt-4 px-6 py-2 bg-amber-500 text-white rounded-lg hover:bg-amber-600 transition"
                    >
                        Next
                    </button>
                </div>
            </div>
        </>
    );
};
