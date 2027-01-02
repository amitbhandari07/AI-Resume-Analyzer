
function About() {
  return (
    <div className="min-h-screen bg-gray-100 px-6 py-12">
      <div className="mx-auto max-w-4xl rounded-xl border border-gray-200 bg-white p-8 shadow-sm">

        <h1 className="mb-6 text-4xl font-bold text-gray-800">
          About Us
        </h1>

        <p className="mb-5 text-lg leading-8 text-gray-600">
          AI Resume Analyzer helps students and job seekers
          improve their resumes using Artificial Intelligence.
        </p>

        <h2 className="mb-3 text-2xl font-bold text-gray-800">
          Our Mission
        </h2>

        <p className="mb-5 leading-7 text-gray-600">
          Our mission is to help users create better resumes
          and improve their career opportunities.
        </p>

        <h2 className="mb-3 text-2xl font-bold text-gray-800">
          Our Features
        </h2>

        <ul className="list-inside list-disc space-y-2 text-gray-600">
          <li>AI-powered resume analysis</li>
          <li>Resume improvement suggestions</li>
          <li>Career guidance</li>
        </ul>

      </div>
    </div>
  );
}

export default About;
