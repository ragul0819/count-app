import { useState, useRef } from "react";

function App() {
  const [count, setCount] = useState(0);
  const clickRef = useRef(0);

  const handleClick = () => {
    clickRef.current++;
    setCount(clickRef.current);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Click Counter</h2>

      <h3>Count : {count}</h3>

      <button onClick={handleClick}>
        Click Me
      </button>
    </div>
  );
}

export default App;