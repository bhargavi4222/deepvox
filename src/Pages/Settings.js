import { useState } from 'react';
const Settings = () => {
  const [profile, setProfile] = useState({ name: '', email: '' });
  const [passwords, setPasswords] = useState({
    current: '',
    new: '',
    confirm: ''
  });

  const handleProfileChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handlePasswordChange = (e) => {
    setPasswords({ ...passwords, [e.target.name]: e.target.value });
  };

  const handleProfileSubmit = (e) => {
    e.preventDefault();
    alert(`Profile updated!\nName: ${profile.name}\nEmail: ${profile.email}`);
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    if (passwords.new !== passwords.confirm) {
      alert("New passwords do not match.");
      return;
    }
    alert("Password changed successfully.");
  };

  return (
    <div className="p-5 max-w-xl mx-auto font-sans text-gray-900 dark:text-gray-100">
      <h2 className="text-2xl font-semibold mb-6">Settings</h2>

      {/* Profile Update Form */}
      <form onSubmit={handleProfileSubmit} className="mb-8 border border-gray-300 dark:border-gray-600 p-5 rounded-md bg-gray-100 dark:bg-gray-800">
        <h3 className="text-lg font-medium mb-4">Update Profile</h3>

        <div className="mb-4">
          <label className="block mb-1 font-medium">Name:</label>
          <input
            type="text"
            name="name"
            value={profile.name}
            onChange={handleProfileChange}
            required
            className="w-full p-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 rounded"
          />
        </div>

        <div className="mb-4">
          <label className="block mb-1 font-medium">Email:</label>
          <input
            type="email"
            name="email"
            value={profile.email}
            onChange={handleProfileChange}
            required
            className="w-full p-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 rounded"
          />
        </div>

        <button
          type="submit"
          className="px-5 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
        >
          Update Profile
        </button>
      </form>

      {/* Password Change Form */}
      <form onSubmit={handlePasswordSubmit} className="border border-gray-300 dark:border-gray-600 p-5 rounded-md bg-gray-100 dark:bg-gray-800">
        <h3 className="text-lg font-medium mb-4">Change Password</h3>

        <div className="mb-4">
          <label className="block mb-1 font-medium">Current Password:</label>
          <input
            type="password"
            name="current"
            value={passwords.current}
            onChange={handlePasswordChange}
            required
            className="w-full p-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 rounded"
          />
        </div>

        <div className="mb-4">
          <label className="block mb-1 font-medium">New Password:</label>
          <input
            type="password"
            name="new"
            value={passwords.new}
            onChange={handlePasswordChange}
            required
            className="w-full p-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 rounded"
          />
        </div>

        <div className="mb-4">
          <label className="block mb-1 font-medium">Confirm New Password:</label>
          <input
            type="password"
            name="confirm"
            value={passwords.confirm}
            onChange={handlePasswordChange}
            required
            className="w-full p-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 rounded"
          />
        </div>

        <button
          type="submit"
          className="px-5 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
        >
          Change Password
        </button>
      </form>
    </div>
  );
};

export default Settings;
