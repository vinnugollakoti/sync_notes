import { useState } from "react";
import "./Form.css";

const Form = () => {
  const [meetName, setMeetName] = useState("");
  const [meetLink, setMeetLink] = useState("");
  const [participants, setParticipants] = useState([
    { name: "", gmail: "" },
  ]);

  const addParticipant = () => {
    setParticipants([...participants, { name: "", gmail: "" }]);
  };

  const updateParticipant = (index, field, value) => {
    const updated = [...participants];
    updated[index][field] = value;
    setParticipants(updated);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      g_meet_name: meetName,
      meet_link: meetLink,
      participants,
    };

    await fetch("http://localhost:3000/form", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    alert("Form saved");
  };

  return (
    <div className="form-container">
      <h2>Google Meet Form</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Meeting Name"
          value={meetName}
          onChange={(e) => setMeetName(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Meet Link"
          value={meetLink}
          onChange={(e) => setMeetLink(e.target.value)}
          required
        />

        <h4>Participants</h4>

        {participants.map((p, i) => (
          <div key={i} className="participant-row">
            <input
              type="text"
              placeholder="Name"
              value={p.name}
              onChange={(e) =>
                updateParticipant(i, "name", e.target.value)
              }
              required
            />

            <input
              type="email"
              placeholder="Gmail"
              value={p.gmail}
              onChange={(e) =>
                updateParticipant(i, "gmail", e.target.value)
              }
              required
            />
          </div>
        ))}

        <button type="button" onClick={addParticipant} className="add-btn">
          + Add Participant
        </button>

        <button type="submit">Save Form</button>
      </form>
    </div>
  );
};

export default Form;
