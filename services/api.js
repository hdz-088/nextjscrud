const BASE_URL = "https://68938eb7c49d24bce86b2aab.mockapi.io/users";

// Get all users
export const getUsers = async () => {
  const res = await fetch(BASE_URL);
  return res.json();
};

// Get single user
export const getUserById = async (id) => {
  const res = await fetch(`${BASE_URL}/${id}`);
  return res.json();
};

// Create new user
export const createUser = async (data) => {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

// Update existing user
export const updateUser = async (id, data) => {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

// Delete user
export const deleteUser = async (id) => {
  const res = await fetch(`${BASE_URL}/${id}`, { method: "DELETE" });
  return res.json();
};
