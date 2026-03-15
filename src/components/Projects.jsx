const Projects = () => {
  return (
    <section id="projects" className="py-24 px-6 max-w-6xl mx-auto">
      <h2 className="text-4xl font-bold mb-12">Projects</h2>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="bg-gray-900 p-6 rounded-xl">
          <h3 className="text-xl font-semibold">Leave Management UI</h3>
          <p className="text-gray-400 mt-2">
            A modern employee leave system UI with automation workflow.
          </p>
        </div>

        <div className="bg-gray-900 p-6 rounded-xl">
          <h3 className="text-xl font-semibold">Finance Dashboard</h3>
          <p className="text-gray-400 mt-2">
            A responsive analytics dashboard for tracking finances.
          </p>
        </div>

        <div className="bg-gray-900 p-6 rounded-xl">
          <h3 className="text-xl font-semibold">Task Manager</h3>
          <p className="text-gray-400 mt-2">
            Productivity app UI designed for simplicity and focus.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Projects;
