import { useRef, useState } from "react";
import "./fpvcarinterface.css";

export default function FPVCarInterface() {
  const audioRef = useRef(null);
  const [battery] = useState(100);  
  const [started, setStarted] = useState(false);
  const [speed, setSpeed] = useState(0);
  const [direction, setDirection] = useState("STOP");

  const startRace = () => {
    audioRef.current?.play().catch(() => {});
    setStarted(true);
  };

  const controlCar = (action) => {
    if (action === "forward") {
      setDirection("FORWARD");
      setSpeed((s) => s + 10);
    }

    if (action === "back") {
      setDirection("BACKWARD");
      setSpeed((s) => Math.max(0, s - 10));
    }

    if (action === "left") setDirection("LEFT");
    if (action === "right") setDirection("RIGHT");

    if (action === "stop") {
      setDirection("STOP");
      setSpeed(0);
    }
  };

  return (
    <div className="fpv-container">
      {/* CAMERA BACKGROUND */}
      <img className="bg" src="/car-bg.jpg" />

      {/* START SCREEN */}
      {!started && (
        <div className="start-screen">
          <button className="start-btn" onClick={startRace}>
            START RACE
          </button>
        </div>
      )}

      {/* DASHBOARD (AFTER START) */}
      {started && (
        <div className="dashboard">

          {/* HUD */}
          <div className="hud">
            <p>Speed: {speed} km/h</p>
            <p>Direction: {direction}</p>
            <p>Camera: LIVE FEED</p>
            <p>Battery: {battery}%</p>
          </div>

          {/* CONTROLS */}
          <div className="controls">

            <button onClick={() => controlCar("forward")}>⬆</button>

            <div className="row">
              <button onClick={() => controlCar("left")}>⬅</button>
              <button className="stop" onClick={() => controlCar("stop")}>⛔</button>
              <button onClick={() => controlCar("right")}>➡</button>
            </div>

            <button onClick={() => controlCar("back")}>⬇</button>

          </div>
        </div>
      )}

      <audio ref={audioRef} src="/start-sound.mp3" />
    </div>
  );
}