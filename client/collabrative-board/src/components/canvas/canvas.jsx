import { Component } from "react";
import io from "socket.io-client";
import "./style.css";

class Canvas extends Component {
  socket = io("http://localhost:5000");
  ctx = null;
  canvas = null;
  timeout = null;

  componentDidMount() {
    this.setupCanvas();
    this.setupSocket();
  }

  componentDidUpdate(prevProps) {
    if (!this.ctx) return;

    if (
      prevProps.color !== this.props.color ||
      prevProps.size !== this.props.size
    ) {
      this.applyBrushSettings();
    }
  }

  componentWillUnmount() {
    this.socket.off("drawing");
  }

  setupCanvas = () => {
    const canvas = document.getElementById("board");
    const sketch = document.getElementById("sketch");

    if (!canvas || !sketch) return;

    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");

    const rect = sketch.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;

    this.applyBrushSettings();

    let drawing = false;
    let last = { x: 0, y: 0 };

    const getMousePos = (e) => {
      const r = canvas.getBoundingClientRect();
      return {
        x: e.clientX - r.left,
        y: e.clientY - r.top,
      };
    };

    const drawLine = (x1, y1, x2, y2) => {
      this.ctx.beginPath();
      this.ctx.moveTo(x1, y1);
      this.ctx.lineTo(x2, y2);
      this.ctx.stroke();
    };

    canvas.addEventListener("mousedown", (e) => {
      drawing = true;
      last = getMousePos(e);
    });

    canvas.addEventListener("mousemove", (e) => {
      if (!drawing) return;
      const pos = getMousePos(e);

      drawLine(last.x, last.y, pos.x, pos.y);

      last = pos;

      // throttle socket emit
      if (this.timeout) clearTimeout(this.timeout);
      this.timeout = setTimeout(() => {
        this.socket.emit("drawing", canvas.toDataURL());
      }, 200);
    });

    canvas.addEventListener("mouseup", () => (drawing = false));
    canvas.addEventListener("mouseleave", () => (drawing = false));
  };

  setupSocket = () => {
    this.socket.on("drawing", (data) => {
      if (!this.ctx || !this.canvas) return;

      const image = new Image();

      image.onload = () => {
        this.ctx.clearRect(
          0,
          0,
          this.canvas.width,
          this.canvas.height
        );
        this.ctx.drawImage(image, 0, 0);

        // 🔥 RE-APPLY BRUSH SETTINGS AFTER DRAW
        this.applyBrushSettings();
      };

      image.src = data;
    });
  };

  applyBrushSettings = () => {
    this.ctx.lineJoin = "round";
    this.ctx.lineCap = "round";
    this.ctx.strokeStyle = this.props.color;
    console.log('Applying brush settings:');
    console.log('Color:', this.props.color, 'Size:', this.props.size);
    this.ctx.lineWidth = this.props.size;
  };

  render() {
    return (
      <div
        id="sketch"
        className="canvas"
        style={{ height: "400px", border: "1px solid #ccc" }}
      >
        <canvas id="board" className="board"></canvas>
      </div>
    );
  }
}

export default Canvas;
