import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";

function App() {
  return (
    <div className="card">
      <Avatar />
      <div className="data">
        <Intro />
        <Skillset skills="HTML" />
      </div>
    </div>
  );
}

const Avatar = () => {
  return <img className="avatar" src="/profile.jpg" alt="Avatar" />;
};

const Intro = () => {
  return (
    <div className="data">
      <h1>Marvelous Reuben</h1>
      <p>
        Full-stack developer and a designer, when not coding, you can find me
        hiking or reading a good book.
      </p>
    </div>
  );
};

const Skillset = () => {
  return (
    <div className="skill-list">
      <Skills skill="React" emoji="👌" color="blue" />
      <Skills skill="Node.js" emoji="🙌" color="green" />
      <Skills skill="MongoDB" emoji="👌" color="yellow" />
      <Skills skill="Express.js" emoji="👌" color="red" />
    </div>
  );
};

const Skills = (props) => {
  return (
    <div className="skill" style={{ backgroundColor: props.color }}>
      <span>{props.skill}</span>
      <span>{props.emoji}</span>
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
