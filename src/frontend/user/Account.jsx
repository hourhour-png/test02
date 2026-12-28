import { useEffect, useState } from "react";
import { NavLink, Navigate, Route, Routes, useLocation, useOutletContext, Outlet } from "react-router-dom";
import { getCurrentUser, saveCurrentUser, getOrders, cancelOrder } from "./store";
import "./account.css";

const STEPS = ["Processing", "Shipped", "Delivered"];
const isActive = (o) => o.status === "Processing" || o.status === "Shipped";
const total = (o) => o.items.reduce((sum, i) => sum + i.qty * i.price, 0);

function AccountLayout() {
  const location = useLocation();
  const [user, setUser] = useState(getCurrentUser);
  const [, setVersion] = useState(0);

  // update ភ្លាមពេល sign out, កែ profile ឬ order ផ្លាស់ប្ដូរ
  useEffect(() => {
    const refresh = () => {
      setUser(getCurrentUser());
      setVersion((v) => v + 1);
    };
    const events = ["userUpdated", "ordersUpdated", "storage"];
    events.forEach((e) => window.addEventListener(e, refresh));
    return () => events.forEach((e) => window.removeEventListener(e, refresh));
  }, []);

  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />;

  const orders = getOrders(user.email);

  return (
    <div className="account">
      <h1>My account</h1>
      <nav className="tabs">
        <NavLink to="/account/profile">My profile</NavLink>
        <NavLink to="/account/orders">My orders</NavLink>
        <NavLink to="/account/history">History</NavLink>
      </nav>
      <Outlet context={{ user, orders }} />
    </div>
  );
}

const emptyProfile = { name: "", email: "", phone: "", address: "" };

function Profile() {
  const { user } = useOutletContext();
  const [draft, setDraft] = useState({ ...emptyProfile, ...user });
  const [editing, setEditing] = useState(false);

  const change = (e) => setDraft({ ...draft, [e.target.name]: e.target.value });

  const edit = () => {
    setDraft({ ...emptyProfile, ...user });
    setEditing(true);
  };

  const save = (e) => {
    e.preventDefault();
    saveCurrentUser(draft);
    setEditing(false);
  };

  const cancel = () => {
    setDraft({ ...emptyProfile, ...user });
    setEditing(false);
  };

  return (
    <form className="card" onSubmit={save}>
      {[
        ["name", "Full name", "text"],
        ["email", "Email", "email"],
        ["phone", "Phone", "tel"],
        ["address", "Delivery address", "text"],
      ].map(([key, label, type]) => (
        <label key={key}>
          {label}
          <input name={key} type={type} value={draft[key] ?? ""} onChange={change}
                 disabled={!editing || key === "email"}
                 required={key === "name"} />
        </label>
      ))}

      <div className="actions">
        {editing ? (
          <>
            <button key="save" type="submit">Save changes</button>
            <button key="cancel" type="button" className="secondary" onClick={cancel}>Cancel</button>
          </>
        ) : (
          <button key="edit" type="button" onClick={edit}>Edit profile</button>
        )}
      </div>
    </form>
  );
}

function OrderCard({ order, children }) {
  return (
    <article className="card">
      <header>
        <strong>{order.id}</strong>
        <span className={`status ${order.status.toLowerCase()}`}>{order.status}</span>
      </header>
      <p className="muted">Ordered {order.date}</p>
      <ul>
        {order.items.map((i, n) => (
          <li key={`${i.name}-${n}`}>
            <span>{i.name} × {i.qty}</span>
            <span>${(i.qty * i.price).toFixed(2)}</span>
          </li>
        ))}
      </ul>
      <p className="total">Total: ${total(order).toFixed(2)}</p>
      {children}
    </article>
  );
}

function MyOrders() {
  const { orders } = useOutletContext();
  const active = orders.filter(isActive);

  const confirmCancel = (id) => {
    if (window.confirm(`Cancel order ${id}?`)) cancelOrder(id);
  };

  if (active.length === 0) return <p>You have no open orders. Past orders are in History.</p>;

  return active.map((order) => (
    <OrderCard key={order.id} order={order}>
      <ol className="track">
        {STEPS.map((step, n) => (
          <li key={step} className={n <= STEPS.indexOf(order.status) ? "done" : ""}>{step}</li>
        ))}
      </ol>
      {order.status === "Processing" && (
        <button className="secondary" onClick={() => confirmCancel(order.id)}>Cancel order</button>
      )}
    </OrderCard>
  ));
}

function History() {
  const { orders } = useOutletContext();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const text = search.trim().toLowerCase();

  const list = orders.filter(
    (o) =>
      !isActive(o) &&
      (filter === "All" || o.status === filter) &&
      (o.id.toLowerCase().includes(text) ||
        o.items.some((i) => i.name.toLowerCase().includes(text)))
  );

  return (
    <>
      <div className="filters">
        <input placeholder="Search by order number or product" aria-label="Search history"
               value={search} onChange={(e) => setSearch(e.target.value)} />
        <select aria-label="Filter by status" value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option>All</option>
          <option>Delivered</option>
          <option>Cancelled</option>
        </select>
      </div>
      {list.length === 0 && <p>No orders match. Try another search or filter.</p>}
      {list.map((order) => <OrderCard key={order.id} order={order} />)}
    </>
  );
}

export default function Account() {
  return (
    <Routes>
      <Route element={<AccountLayout />}>
        <Route index element={<Navigate to="/account/profile" replace />} />
        <Route path="profile" element={<Profile />} />
        <Route path="orders" element={<MyOrders />} />
        <Route path="history" element={<History />} />
      </Route>
    </Routes>
  );
}