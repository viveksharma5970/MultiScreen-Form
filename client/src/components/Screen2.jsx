import { useState } from "react";

export const Screen2 = ({ setScreen, setMainData }) => {
    const [screen2Data, setScreen2Data] = useState({
        currentStreet: "",
        currentCity: "",
        currentState: "",
        currentZip: "",
        currentCountry: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setScreen2Data((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleNext = () => {
        const allFilled = Object.values(screen2Data).every(val => val.trim() !== "");
        if (!allFilled) {
            alert("Please fill in all address fields before proceeding.");
            return;
        }
        setMainData((prev) => ({
            ...prev,
            address: screen2Data,
        }));
        setScreen((prev) => prev + 1);
    };

    return (
        <>
            <h3 className="text-xl font-semibold text-amber-700 mb-4">Personal Address</h3>
            <div className="space-y-4">
                <input
                    type="text"
                    name="currentStreet"
                    id="currentStreet"
                    value={screen2Data.currentStreet}
                    onChange={handleChange}
                    placeholder="Street Address"
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
                <input
                    type="text"
                    name="currentCity"
                    id="currentCity"
                    value={screen2Data.currentCity}
                    onChange={handleChange}
                    placeholder="City"
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
                <input
                    type="text"
                    name="currentState"
                    id="currentState"
                    value={screen2Data.currentState}
                    onChange={handleChange}
                    placeholder="State"
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
                <input
                    type="text"
                    name="currentZip"
                    id="currentZip"
                    value={screen2Data.currentZip}
                    onChange={handleChange}
                    placeholder="PIN/ZIP Code"
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
                <input
                    type="text"
                    name="currentCountry"
                    id="currentCountry"
                    value={screen2Data.currentCountry}
                    onChange={handleChange}
                    placeholder="Country"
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
                        type="button"
                        onClick={handleNext}
                        className="px-6 py-2 bg-amber-500 text-white rounded-lg hover:bg-amber-600 transition"
                    >
                        Next
                    </button>
                </div>
            </div>
        </>
    );
};
