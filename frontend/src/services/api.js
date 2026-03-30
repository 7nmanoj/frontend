const API_BASE = "/api";

export const getUsers = async () => {
  const res = await fetch(`${API_BASE}/users`);
  return res.json();
};

export const getProducts = async () => {
  const res = await fetch(`${API_BASE}/products`);
  return res.json();
};

export const createOrder = async (data) => {
  const res = await fetch(`${API_BASE}/orders`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
  return res.json();
};