import "./App.css";

import { useEffect, useState } from "react";
import API from "./api";

function App() {
  const [contacts, setContacts] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: ""
  });

  const loadContacts = async () => {
    const res = await API.get("/");
    setContacts(res.data);
  };

  useEffect(() => {
    loadContacts();
  }, []);

  const addContact = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.phone) {
      alert("Fill all fields");
      return;
    }

    await API.post("/", form);
    setForm({ name: "", email: "", phone: "" });
    loadContacts();
  };

  const deleteContact = async (id) => {
    await API.delete(`/${id}`);
    loadContacts();
  };

  return (
  <div>
    <div className="header"> Contact Manager</div>

    <div className="container">
      
      {}
      <div className="form-box">
        <form onSubmit={addContact}>
          
          <input
            placeholder="Name"
            value={form.name}
            onChange={(e)=>setForm({...form,name:e.target.value})}
          />

          <input
            placeholder="Email"
            value={form.email}
            onChange={(e)=>setForm({...form,email:e.target.value})}
          />

          <input
            placeholder="Phone"
            value={form.phone}
            onChange={(e)=>setForm({...form,phone:e.target.value})}
          />

          <button>Add Contact</button>
        </form>
      </div>

      {/* CONTACT LIST */}
      {contacts.map((c) => (
        <div className="contact-card" key={c._id}>
          <h3>{c.name}</h3>
          <p>{c.email}</p>
          <p>{c.phone}</p>
          <button onClick={()=>deleteContact(c._id)}>Delete</button>
        </div>
      ))}

    </div>

    <div className="footer">© 2026 Contact Manager</div>
  </div>
 );
}

export default App;