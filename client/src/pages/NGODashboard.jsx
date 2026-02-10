import Header from "../components/Header";

export default function NGODashboard() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900">
      <Header />

      <div className="pt-24 px-6 max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">
          Welcome, {user?.name || "NGO"}
        </h1>

        <p className="mb-4">
          This is your NGO Dashboard. Here you can manage your donations, view
          users, and track contributions.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="font-semibold mb-2">Manage Donations</h2>
            <p>View and update all donations received.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="font-semibold mb-2">Track Contributions</h2>
            <p>Check the status of all donations made to your NGO.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="font-semibold mb-2">Profile Settings</h2>
            <p>Update your NGO information and contact details.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
