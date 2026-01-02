import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";

const UserTable = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [city, setCity] = useState("All");
  const [status, setStatus] = useState("All");
  const [sort, setSort] = useState("none");
  const [loading, setLoading] = useState(true);

  // Fetch API
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await axios.get(
          "https://jsonplaceholder.typicode.com/users"
        );
        setUsers(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  // Generate status (mock)
  const getStatus = (id) => (id % 2 === 0 ? "Inactive" : "Active");

  // Get unique cities
  const cities = useMemo(() => {
    return ["All", ...new Set(users.map((u) => u.address.city))];
  }, [users]);

  // Filter + Search + Sort
  const filteredUsers = useMemo(() => {
    let data = [...users];

    // Search
    if (search) {
      data = data.filter((u) =>
        u.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    // City Filter
    if (city !== "All") {
      data = data.filter((u) => u.address.city === city);
    }

    // Status Filter
    if (status !== "All") {
      data = data.filter((u) => getStatus(u.id) === status);
    }

    // Sort
    if (sort === "az") {
      data.sort((a, b) => a.name.localeCompare(b.name));
    }
    if (sort === "za") {
      data.sort((a, b) => b.name.localeCompare(a.name));
    }

    return data;
  }, [users, search, city, status, sort]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-lg">
        Loading users...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-7xl mx-auto bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">
          User Management
        </h2>

        {/* Controls */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          {/* Search */}
          <input
            type="text"
            placeholder="Search name"
            className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
            onChange={(e) => setSearch(e.target.value)}
          />

          {/* City */}
          <select
            className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
            onChange={(e) => setCity(e.target.value)}
          >
            {cities.map((c, i) => (
              <option key={i} value={c}>
                {c + " "+ "City"}
              </option>
            ))}
          </select>

          {/* Status */}
          <select
            className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="All">All Status</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full border border-gray-200 rounded-lg overflow-hidden">
            <thead className="bg-indigo-600 text-white">
              <tr>
                <th className="px-4 py-3">ID</th>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">City</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredUsers.map((user, index) => {
                const userStatus = getStatus(user.id);

                return (
                  <tr
                    key={user.id}
                    className="border-b hover:bg-gray-50 transition"
                  >
                    <td className="px-4 py-3">{index + 1}</td>
                    <td className="px-4 py-3 font-medium">{user.name}</td>
                    <td className="px-4 py-3 text-gray-600">{user.email}</td>
                    <td className="px-4 py-3">
                      <span className="px-3 py-1 rounded-full text-sm bg-indigo-100 text-indigo-600">
                        {user.address.city}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`px-3 py-1 rounded-full text-sm ${
                          userStatus === "Active"
                            ? "bg-green-100 text-green-600"
                            : "bg-red-100 text-red-600"
                        }`}
                      >
                        {userStatus}
                      </span>
                    </td>
                  </tr>
                );
              })}

              {filteredUsers.length === 0 && (
                <tr>
                  <td colSpan="5" className="text-center py-6 text-gray-500">
                    No users found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default UserTable;
