// ទិន្នន័យ user និង order ដែលគ្រប់ទំព័រប្រើរួមគ្នា
const USER_KEY = "electronic_current_user";
const ORDERS_KEY = "electronic_orders";

function read(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function write(key, value, eventName) {
  localStorage.setItem(key, JSON.stringify(value));
  window.dispatchEvent(new Event(eventName));
}

export const getCurrentUser = () => read(USER_KEY, null);

export function saveCurrentUser(user) {
  // update បញ្ជី user ដែល Login.jsx ប្រើ ដើម្បីកុំឱ្យ profile បាត់
  const users = read("electronic_users", []).map((u) =>
    u.email === user.email
      ? { ...u, name: user.name, phone: user.phone, address: user.address }
      : u
  );
  localStorage.setItem("electronic_users", JSON.stringify(users));
  write(USER_KEY, user, "userUpdated");
}

export function signOut() {
  localStorage.removeItem(USER_KEY);
  window.dispatchEvent(new Event("userUpdated"));
}

export const getOrders = (email) =>
  read(ORDERS_KEY, []).filter((o) => o.userEmail === email);

// items = ទំនិញក្នុង cart
export function addOrder(items) {
  const user = getCurrentUser();
  if (!user || !items?.length) return null;

  const order = {
    id: `ES-${Date.now()}`,
    userEmail: user.email,
    date: new Date().toLocaleDateString("en-CA"), // YYYY-MM-DD
    status: "Processing",
    items: items.map((i) => ({
      name: i.name ?? i.title,
      qty: Number(i.qty ?? i.quantity ?? 1),
      price: Number(String(i.price).replace(/[^0-9.]/g, "")),
    })),
  };

  write(ORDERS_KEY, [order, ...read(ORDERS_KEY, [])], "ordersUpdated");
  return order;
}

export function cancelOrder(id) {
  const orders = read(ORDERS_KEY, []).map((o) =>
    o.id === id && o.status === "Processing" ? { ...o, status: "Cancelled" } : o
  );
  write(ORDERS_KEY, orders, "ordersUpdated");
}