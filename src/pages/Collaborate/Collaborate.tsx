import { useState } from "react";
import "./collaborate.css";

/* ✅ TYPE DEFINITIONS */
type FormData = {
  name: string;
  email: string;
  message: string;
};

type FormErrors = {
  name?: string;
  email?: string;
  message?: string;
};

export default function Collaborate() {
  /* ✅ PROPERLY TYPED STATE */
  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});

  /* ✅ VALIDATION */
  const validate = () => {
    const newErrors: FormErrors = {};

    if (!form.name.trim()) newErrors.name = "Name is required";

    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = "Invalid email";
    }

    if (!form.message.trim()) newErrors.message = "Message is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /* ✅ SUBMIT */
  const handleSubmit = () => {
    if (!validate()) return;

    const mailtoLink = `mailto:founder@lhideacraft.com?subject=Collaboration Request from ${form.name}&body=Name: ${form.name}%0AEmail: ${form.email}%0A%0AMessage:%0A${form.message}`;

    window.location.href = mailtoLink;
  };

  return (
    <section className="collaborate">
      <div className="collab-container">

        <h2>Collaborate With Us</h2>
        <p>
          We welcome partnerships, ideas, and collaborations aligned with our mission.
        </p>

        <div className="form">

          {/* NAME */}
          <input
            type="text"
            placeholder="Your Name"
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
          />
          {errors.name && <span>{errors.name}</span>}

          {/* EMAIL */}
          <input
            type="email"
            placeholder="Email Address"
            value={form.email}
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
          />
          {errors.email && <span>{errors.email}</span>}

          {/* MESSAGE */}
         {/* MESSAGE */}
<textarea
  placeholder="Your Message"
  rows={5}
  value={form.message}
  onChange={(e) =>
    setForm({ ...form, message: e.target.value })
  }
/>

          {/* ACTIONS */}
          <div className="form-actions">
            <button className="submit-btn" onClick={handleSubmit}>
              Submit
            </button>

            <button
              className="cancel-btn"
              onClick={() =>
                setForm({ name: "", email: "", message: "" })
              }
            >
              Cancel
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}