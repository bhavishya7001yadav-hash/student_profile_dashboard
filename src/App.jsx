import "./App.css";

import homelander from "./assets/homelander.jfif";
import solderboy from "./assets/solderboy.jfif";

function App() {
  return (
    <div className="container">
      <h1>Student Profile Dashboard</h1>

      <div className="cards">
        <div className="card">
          <img src={homelander} alt="Homelander" />

          <h2>bishesh singh chauhan</h2>

          <p>Course: B.Tech CSE</p>

          <p>Year: 1st Year</p>

          <p>CGPA: 8.5</p>
        </div>

        <div className="card">
          <img src={solderboy} alt="Soldier Boy" />

          <h2>bhavshya yadav</h2>

          <p>Course: B.Tech CSE</p>

          <p>Year: 1st Year</p>

          <p>CGPA: 8.4</p>
        </div>
      </div>
    </div>
  );
}

export default App;