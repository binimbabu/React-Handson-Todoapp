import { useState } from "react";

function App() {
  let [value, setValue] = useState("");
  let [list, setList] = useState([]);

  function handleAdd() {
    setList([...list, { id: Date.now(), text: value }]);
    setValue("");
  }
  function removeItem(id) {
    return setList((list) => list.filter((l) => l.id !== id));
  }

  return (
    <div>
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <button onClick={handleAdd}>Add</button>
      <ul>
        {list.map((l) => {
          return (
            <li key={l.id}>
              {l.text}
              <button onClick={() => removeItem(l.id)}>Remove</button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default App;
