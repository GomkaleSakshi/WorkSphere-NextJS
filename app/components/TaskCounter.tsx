"use client";

import { useState } from "react";

function TaskCounter() {
const [count, setCount] = useState(18);

  return (
    <div className="task-counter">
      <h3>Completed Tasks</h3>
      <h2>{count}</h2>
      <button onClick={() => setCount(count + 1)}>
        + Complete Task
      </button>
    </div>
  );
}

export default TaskCounter;