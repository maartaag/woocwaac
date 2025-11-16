let ax = 0,
  ay = 0,
  az = 0;
let vx = 0,
  vy = 0;
let xpos, ypos;
let friction = 0.98;
let accelScale = 1.2;

let osc, env;
let started = false;
let wasVertical = false;

let ballImg, easterImg;
let mode = "oscillator";
let modeBtn;

let audio1, audio2, easterAudio;

let particles = [];

function preload() {
  ballImg = loadImage("bola.jpg");
  easterImg = loadImage("psyduck.png"); // tu imagen especial
  audio1 = loadSound("groan-tube-1.mp3");
  audio2 = loadSound("groan-tube-2.mp3");
  easterAudio = loadSound("psy1.mp3");
}

function setup() {
  // noCanvas();
  createEnableButton();
}

function createEnableButton() {
  let btn = createButton("Enable Motion + Audio");
  btn.position(windowWidth / 2 - 80, windowHeight / 2 - 20);
  btn.size(240, 80);
  btn.style("font-size", "16px");
  btn.mousePressed(async () => {
    osc = new p5.Oscillator("sine");
    osc.start();
    osc.amp(0);

    env = new p5.Envelope();
    env.setADSR(0.05, 0.3, 0.1, 0.5);
    env.setRange(0.5, 0);

    if (
      typeof DeviceMotionEvent !== "undefined" &&
      typeof DeviceMotionEvent.requestPermission === "function"
    ) {
      try {
        const resp = await DeviceMotionEvent.requestPermission();
        if (resp === "granted") startMotion();
      } catch (err) {
        console.error(err);
      }
    } else {
      startMotion();
    }

    btn.remove();
    createCanvas(windowWidth, windowHeight);
    xpos = width / 2;
    ypos = height / 2;
    started = true;

    modeBtn = createButton("Mode: Oscillator");
    modeBtn.position(windowWidth - 160, 20);
    modeBtn.size(180, 40);
    modeBtn.mousePressed(() => {
      if (mode === "oscillator") {
        mode = "audio";
        modeBtn.html("Mode: Audio");
      } else if (mode === "audio") {
        mode = "easter";
        modeBtn.html("Mode: Easter Egg");
      } else {
        mode = "oscillator";
        modeBtn.html("Mode: Oscillator");
      }
    });
  });
}

function draw() {
  if (!started) return;
  background(0);

  const { sx, sy } = mapMotionToScreen(ax || 0, ay || 0);
  vx += sx * accelScale;
  vy += -sy * accelScale;
  vx *= friction;
  vy *= friction;
  xpos += vx;
  ypos += vy;

  // --- tamaño distinto según modo ---
  let r = mode === "easter" ? 80 : 40;

  // Colisiones
  if (xpos > width - r) {
    xpos = width - r;
    vx *= -0.8;
  }
  if (xpos < r) {
    xpos = r;
    vx *= -0.8;
  }
  if (ypos > height - r) {
    ypos = height - r;
    vy *= -0.8;
  }
  if (ypos < r) {
    ypos = r;
    vy *= -0.8;
  }

  // --- Easter Egg particles ---
  if (mode === "easter") {
    particles.push(new Particle(xpos, ypos));
    for (let i = particles.length - 1; i >= 0; i--) {
      particles[i].update();
      particles[i].show();
      if (particles[i].finished()) {
        particles.splice(i, 1);
      }
    }
  }

  // --- Draw ball image ---
  imageMode(CENTER);
  if (mode === "easter") {
    image(easterImg, xpos, ypos, r * 2, r * 2);
  } else {
    image(ballImg, xpos, ypos, r * 2, r * 2);
  }

  // --- Sound trigger ---
  let isVertical = ay < 7 && ay > -7;
  if (isVertical && !wasVertical) {
    if (mode === "oscillator") {
      let freq = map(sin(frameCount * 0.1), -1, 1, 200, 600);
      osc.freq(freq);
      env.play(osc);
    } else if (mode === "audio") {
      if (!audio1.isPlaying()) audio1.play();
      else audio2.play();
    } else if (mode === "easter") {
      easterAudio.play();
    }
  }
  wasVertical = isVertical;
}

// --- Particle class ---
class Particle {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.alpha = 255;
  }
  update() {
    this.y += random(-1, 1);
    this.x += random(-1, 1);
    this.alpha -= 5;
  }
  finished() {
    return this.alpha < 0;
  }
  show() {
    noStroke();
    fill(255, 255, 0, this.alpha);
    ellipse(this.x, this.y, 8);
  }
}

function startMotion() {
  window.addEventListener(
    "devicemotion",
    (e) => {
      const a = e.accelerationIncludingGravity || e.acceleration;
      if (!a) return;
      ax = a.x || 0;
      ay = a.y || 0;
      az = a.z || 0;
    },
    true
  );
}

function getScreenAngle() {
  if (screen.orientation && typeof screen.orientation.angle === "number") {
    return screen.orientation.angle;
  }
  if (typeof window.orientation === "number") {
    return window.orientation;
  }
  return 0;
}

function rotate2D(x, y, deg) {
  const rad = (deg * Math.PI) / 180;
  const cosA = Math.cos(rad);
  const sinA = Math.sin(rad);
  return { x: x * cosA - y * sinA, y: x * sinA + y * cosA };
}

function mapMotionToScreen(axDev, ayDev) {
  const ang = getScreenAngle();
  const r = rotate2D(axDev, ayDev, ang);
  return { sx: r.x, sy: r.y };
}
