import { useState } from "react";
import { Screen1 } from "./components/Screen1";
import { Screen2 } from "./components/Screen2";
import { Screen3 } from "./components/Screen3";
import { Modal } from "./components/Modal";

export const Form = () => {
    const [screen, setScreen] = useState(1);
    const [data, setData] = useState({});
    const [showModal, setShowModal] = useState(false);

    const handleFinalSubmit = () => {
        console.log("Submitted Data:", data);
        setShowModal(true);
    };

    const closeModal = () => {
        setShowModal(false);
        setScreen(1);
        setData({});
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center">
            <div className="w-full max-w-2xl bg-white rounded-2xl shadow-lg p-8 space-y-6">
                <h1 className="text-3xl font-semibold text-center text-amber-600">Multi-Step Form</h1>

                {screen === 1 && <Screen1 setScreen={setScreen} setMainData={setData} />}
                {screen === 2 && <Screen2 setScreen={setScreen} setMainData={setData} />}
                {screen === 3 && <Screen3 setScreen={setScreen} setMainData={setData} onSubmit={handleFinalSubmit} />}

                <div className="flex justify-center gap-2 pt-4">
                    {[1, 2, 3].map((step) => (
                        <span
                            key={step}
                            className={`h-3 w-3 rounded-full ${screen === step ? "bg-amber-500" : "bg-gray-300"}`}
                        ></span>
                    ))}
                </div>
            </div>
            
            {showModal && (
                <Modal message="Data submitted successfully!" onClose={closeModal} />
            )}
        </div>
    );
};
