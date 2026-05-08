import React, { useEffect, useState } from "react";
import axios from "axios";

const UserDetails = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState(""); // ✅ search state
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get("https://dummyjson.com/users")
      .then((res) => {
        setUsers(res.data.users);
        setLoading(false);
      })
      .catch((e) => {
        setError(e);
        setLoading(false);
      });
  }, []);

  // ✅ Filter logic
  const filteredUsers = users.filter((user) =>
    `${user.firstName} ${user.lastName}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  if (loading)
    return (
      <h2 className="text-blue-600 text-center py-60 text-5xl">
        Loading...
      </h2>
    );

  if (error)
    return (
      <h2 className="text-red-600 text-center py-60 text-5xl">
        Error fetching data
      </h2>
    );

  return (
    <div className="px-4 py-10 bg-gray-100 min-h-screen">
      <h1 className="text-2xl md:text-3xl font-bold text-center mb-8">
        Users List
      </h1>

      {/* ✅ Search Input */}
      <form className="flex justify-center items-center">
        <input
          type="search"
          placeholder="Search by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full max-w-md h-12 px-4 mb-10 border-2 rounded-xl outline-none focus:border-purple-500"
        />
      </form>

      {/* ✅ Users Grid */}
      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {filteredUsers.length > 0 ? (
          filteredUsers.map((user) => (
            <div
              key={user.id}
              className="bg-white rounded-2xl shadow-md p-5 hover:shadow-xl transition duration-300"
            >
              <img
                src={user.image}
                alt=""
                className="w-16 h-16 rounded-full mx-auto mb-4 object-cover"
              />
              <h3 className="text-lg font-semibold text-center text-gray-800">
                {user.firstName} {user.lastName}
              </h3>
              <p className="text-sm text-gray-500 text-center mt-2">
                {user.email}
              </p>
              <p className="text-xs text-center text-gray-400 mt-2">
                {user.title}
              </p>
            </div>
          ))
        ) : (
          <p className="text-center col-span-full text-gray-500 text-lg">
            No users found
          </p>
        )}
      </div>
    </div>
  );
};

export default UserDetails;