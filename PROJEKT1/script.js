


//shader pls działaj 
const VERT = `
  precision highp float;
  attribute vec3 aPosition;
  attribute vec3 aNormal;
  uniform mat4 uModelViewMatrix;
  uniform mat4 uProjectionMatrix;
  uniform mat3 uNormalMatrix;
  uniform float uTime;
  uniform float uDisp;
  varying vec3 vNormal;
  varying vec3 vPos;
  varying vec3 vView;

  void main() {
    float d = sin(aPosition.x * 0.035 + uTime * 1.2)
            - sin(aPosition.y * 0.035 + uTime * 0.9)
            - sin(aPosition.z * 0.035 + uTime * 1.5);
    vec3 p = aPosition + aNormal * d * 38.0 * uDisp;
    vec4 mv = uModelViewMatrix * vec4(p, 1.0);
    vNormal = normalize(uNormalMatrix * aNormal);
    vPos = p;
    vView = -mv.xyz;
    gl_Position = uProjectionMatrix * mv;
  }
`;

const FRAG = `
  precision highp float;
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vPos;
  varying vec3 vView;

  vec3 rainbow(float t) {
    return 0.5 + 0.5 * cos(6.28318 * (t + vec3(0.0, 0.33, 0.67)));
  }

  void main() {
    vec3 n = normalize(vNormal);
    vec3 v = normalize(vView);
    float fres = pow(1.0 - max(dot(n, v), 0.0), 2.2);
    float diff = max(dot(n, normalize(vec3(0.4, 0.7, 0.6))), 0.0);

    float t = atan(vPos.y, vPos.x) / 6.28318 + fres * 0.15;
    vec3 col = rainbow(t);

    col = col * (0.6 + 0.6 * diff);
    col += fres * vec3(0.35, 0.3, 0.5);
    gl_FragColor = vec4(col, 1.0);
  }
`;

let sh, box;

function setup() {
    box = document.getElementById('figura');
    const c = createCanvas(box.clientWidth, box.clientHeight, WEBGL);
    c.parent(box);
    pixelDensity(Math.min(2, window.devicePixelRatio || 1));
    noStroke();
    sh = createShader(VERT, FRAG);
}

function windowResized() {
    resizeCanvas(box.clientWidth, box.clientHeight);
}

function draw() {
    clear();
    const t = millis() / 1000;
    const s = Math.min(1, width / 460);

    shader(sh);
    sh.setUniform('uTime', 2.0);
    sh.setUniform('uDisp', 0.0);
    scale(s);

    push();
    rotateX(0.5);
    rotateY(t * 0.7);
    torus(135, 24, 96, 32);
    pop();
}
