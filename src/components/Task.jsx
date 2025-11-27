// Task.jsx
import React, { useState } from "react";
import "./Task.css";

function Task() {
  // 7. Conditional Rendering with Ternary Operator
  const isLoggedIn = true;

  // 8. List with Conditional Rendering (highlight completed tasks)
  const tasks = [
    { id: 1, title: "Learn React", completed: true },
    { id: 2, title: "Practice JavaScript", completed: false },
    { id: 3, title: "Build a project", completed: true },
  ];

  // 9. Rendering Empty Lists
  const emptyList = [];

  // 10. Multiple Returns Based on Condition (time-based greeting)
  const currentHour = new Date().getHours();
  const getGreeting = () => {
    if (currentHour < 12) return "Morning";
    if (currentHour < 18) return "Afternoon";
    return "Evening";
  };

  // 11. List with Click Event
  const items = ["Item A", "Item B", "Item C"];

  const handleItemClick = (item) => {
    alert(`You clicked on ${item}`);
  };

  // 12. Toggle List Items
  const [showList, setShowList] = useState(true);

  const toggleList = () => {
    setShowList((prev) => !prev);
  };

  // 13. Filtered List Rendering (only even numbers)
  const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  const evenNumbers = numbers.filter((num) => num % 2 === 0);

  return (
    <div className="task-container">
      <h2>React List & Conditional Rendering Tasks (7–13)</h2>

      {/* 7. Conditional Rendering with Ternary Operator */}
      <section>
        <h3>7. Ternary Operator (isLoggedIn)</h3>
        <p>{isLoggedIn ? "Welcome" : "Please Log In"}</p>
      </section>

      {/* 8. List with Conditional Rendering */}
      <section>
        <h3>8. Tasks (Highlight Completed)</h3>
        <ul>
          {tasks.map((task) => (
            <li
              key={task.id}
              className={task.completed ? "completed-task" : ""}
            >
              {task.title} {task.completed && "(Done)"}
            </li>
          ))}
        </ul>
      </section>

      {/* 9. Rendering Empty Lists */}
      <section>
        <h3>9. Rendering Empty List</h3>
        {emptyList.length === 0 ? (
          <p>No items available</p>
        ) : (
          <ul>
            {emptyList.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        )}
      </section>

      {/* 10. Multiple Returns Based on Condition */}
      <section>
        <h3>10. Time-based Greeting</h3>
        <p>Good {getGreeting()}!</p>
        <small>(Current hour: {currentHour})</small>
      </section>

      {/* 11. List with Click Event */}
      <section>
        <h3>11. Clickable Items</h3>
        <ul>
          {items.map((item) => (
            <li
              key={item}
              className="clickable-item"
              onClick={() => handleItemClick(item)}
            >
              {item}
            </li>
          ))}
        </ul>
      </section>

      {/* 12. Toggle List Items */}
      <section>
        <h3>12. Toggle List</h3>
        <button onClick={toggleList}>
          {showList ? "Hide List" : "Show List"}
        </button>
        {showList && (
          <ul>
            <li>Toggle Item 1</li>
            <li>Toggle Item 2</li>
            <li>Toggle Item 3</li>
          </ul>
        )}
      </section>

      {/* 13. Filtered List Rendering */}
      <section>
        <h3>13. Even Numbers Only</h3>
        <p>Original numbers: {numbers.join(", ")}</p>
        <p>Even numbers:</p>
        <ul>
          {evenNumbers.map((num) => (
            <li key={num}>{num}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export default Task;
