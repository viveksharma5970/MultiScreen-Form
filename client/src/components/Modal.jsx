export const Modal = ({ message, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg shadow-xl max-w-sm text-center">
        <h2 className="text-xl font-semibold text-green-600 mb-2">Success!</h2>
        <p className="mb-4">{message}</p>
        <button
          onClick={onClose}
          className="bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-lg"
        >
          Close
        </button>
      </div>
    </div>
  );
};
