import "./App.css";
import tasbeh from "../public/tasbeh.png";
import masjid from "../public/masjid.png";
import clickSound from "/public/click.wav";
import { useState, useEffect } from "react";

function App() {
  const [count, setCount] = useState(0);
  const [total, setTotal] = useState(0);
  const [sound, setSound] = useState(false);

  const totalClicks = () => {
    let newValue = count + 1;
    if (newValue > 99) newValue = 0;

    setCount(newValue);
    setTotal(total + 1);

    if (sound) document.getElementById("www").play();
  };

  useEffect(() => {
    const interval = setInterval(() => {
      let h = new Date().getHours();
      let m = new Date().getMinutes();
      h = h < 10 ? "0" + h : h;
      m = m < 10 ? "0" + m : m;
      document.querySelector(".time").textContent = `${h}:${m}`;
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const restartCount = () => {
    setCount(0);
    setTotal(0);
  };

  return (
    <div className="phone">
      <header>
        <nav className="top">
          <h4 className="time"></h4>
          <span className="icons">
            <i onClick={restartCount} className="fa-solid fa-rotate-right"></i>
            <i
              onClick={() => setSound(!sound)}
              className={
                sound ? "fa-solid fa-volume-high" : "fa-solid fa-volume-xmark"
              }
            ></i>
          </span>
        </nav>

        <nav className="click-counts">
          <div>
            <img className="animat-img" src={tasbeh} alt="" />
            <p className="jami">Jami: {total}</p>
          </div>

          {/* ✅ Dumaloq border progress */}
          <div
            className="round"
            style={{
              background: `conic-gradient(green ${(count / 99) * 100}%, transparent 0%)`,
            }}
          >
            <span>{count}/99</span>
          </div>
        </nav>
      </header>

      <main>
        <div className="clicker">
          <button onClick={totalClicks} id="btn">
            {count}
          </button>
          <audio id="www" src={clickSound} style={{ display: "none" }}></audio>
        </div>
        <img width={375} src={masjid} alt="" />
      </main>
    </div>
  );
}

export default App;
