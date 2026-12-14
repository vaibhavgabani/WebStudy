import { useEffect, useState } from "react";
import axios from "axios";
const API_URL = "http://localhost:8000/Bye/";

const App = () =>{
  const [Bye,setBye] = useState([]);
  const [newName,setNewName] = useState("");
  const [error,setError] = useState("");

  const getAllBye = async ()=>{
    try {
      const res = await axios.get(API_URL);
      setBye(res.data);
    } catch {
      setError("Could not load messages. Check that the backend is running.");
    }
  }

  const addBye = async (event) => {
    event.preventDefault();
    const Name = newName.trim();
    if (!Name) {
      setError("Enter a name before adding a message.");
      return;
    }

    try {
      const res = await axios.post(API_URL, { Name });
      setBye((currentBye) => [...currentBye, res.data]);
      setNewName("");
      setError("");
    } catch {
      setError("Could not add the message. Check that the backend is running.");
    }
  };

  const deleteBye = async (id) => {
    try {
      await axios.delete(`${API_URL}${id}`);
      setBye((currentBye) => currentBye.filter((message) => message._id !== id));
      setError("");
    } catch {
      setError("Could not delete the message. Check that the backend is running.");
    }
  };

  useEffect(()=>{
    getAllBye();
  },[]);

  return(<>

    <div>
      All bye messages
      <form onSubmit={addBye}>
        <input
          value={newName}
          onChange={(event) => setNewName(event.target.value)}
          placeholder="Enter a name"
          aria-label="Message name"
        />
        <button type="submit">Add</button>
      </form>
      {error && <p role="alert">{error}</p>}
      <table>
        <thead>
          <tr>
            <th>id</th>
            <th>name</th>
            <th>Delete</th>
          </tr>
        </thead>
        <tbody>
          {Bye.map((e) => (
            <tr key={e._id}>
              <td>{e._id}</td>
              <td>{e.Name}</td>
              <td><button type="button" onClick={() => deleteBye(e._id)}>Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </>);
}

export default App;