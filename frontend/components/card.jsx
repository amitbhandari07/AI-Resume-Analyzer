function Card() {
  return (
    <div className="card bg-gray-100 border border-gray-300 rounded-xl p-6 shadow-md hover:shadow-lg transition duration-300 text-center">

      <h2 className="text-xl font-bold text-gray-900 mb-3">
        Resume Analysis
      </h2>

      <p className="text-gray-600 mb-5">
        Get AI-powered feedback on your resume.
      </p>

      <button
        type="button"
        className="bg-gray-800 text-white px-5 py-3 rounded-lg hover:bg-gray-600 transition duration-300 font-semibold"
      >
        View Details
      </button>

    </div>
  );
}

export default Card;