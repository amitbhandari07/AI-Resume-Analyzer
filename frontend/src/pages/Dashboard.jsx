
function Dashboard() {
  const cards = [
    {
      title: "Resume Score",
      content: <p className="text-3xl font-bold text-gray-800">85/100</p>,
    },
    {
      title: "Skill Detection",
      content: (
        <>
          <h4 className="font-semibold">Technical Skills</h4>
          <ul className="list-disc pl-5">
            <li>HTML</li>
            <li>CSS</li>
            <li>JavaScript</li>
            <li>Node.js</li>
          </ul>
          <h4 className="mt-2 font-semibold">Professional Skills</h4>
          <ul className="list-disc pl-5">
            <li>Communication</li>
            <li>Problem Solving</li>
            <li>Teamwork</li>
          </ul>
        </>
      ),
    },
    {
      title: "Your Strengths",
      content: (
        <ul className="list-disc pl-5">
          <li>Strong Technical Skills</li>
          <li>Good Communication</li>
          <li>Problem Solving Ability</li>
        </ul>
      ),
    },
    {
      title: "Areas to Improve",
      content: (
        <ul className="list-disc pl-5">
          <li>Add more Project Experience</li>
          <li>Improve Technical Skills</li>
          <li>Enhance Communication Skills</li>
        </ul>
      ),
    },
    {
      title: "AI Suggestions",
      content: (
        <ul className="list-disc pl-5">
          <li>Improve your resume content.</li>
          <li>Add relevant technical skills.</li>
          <li>Include more project experience.</li>
        </ul>
      ),
    },
    {
      title: "Job Matching",
      content: (
        <ul className="list-disc pl-5">
          <li>Frontend Developer</li>
          <li>Web Developer</li>
          <li>JavaScript Developer</li>
        </ul>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 px-5 py-8 sm:px-10">
      <h1 className="mb-8 text-center text-3xl font-bold text-gray-800">
        Resume Analysis Dashboard
      </h1>

      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-2">
        {cards.map((card, index) => (
          <div
            key={index}
            className="min-h-40 rounded-xl border border-gray-300 bg-gray-200 p-6 shadow-sm transition hover:shadow-md"
          >
            <h2 className="mb-3 text-xl font-bold text-gray-800">
              {card.title}
            </h2>
            <div className="text-sm text-gray-700">
              {card.content}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
