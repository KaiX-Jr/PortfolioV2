type Vec2 = readonly [number, number];
type Vec3 = readonly [number, number, number];

export interface RisographFrame {
  width: number;
  height: number;
  focus: Vec2;
  pointer: Vec2;
  offset: Vec2;
  passDelta: Vec2;
  paperA: Vec2;
  paperB: Vec2;
  zoom: number;
  time: number;
  dpr: number;
  lensRadius: number;
  orangeFill: number;
  mode: number;
  roughness: number;
  scroll: number;
  passX: number;
  burst: number;
  seed: number;
  inkStrength: number;
  paper: Vec3;
  inkA: Vec3;
  inkB: Vec3;
}

export type RisographWorkerRequest =
  | { type: "init"; canvas: OffscreenCanvas; image: ImageBitmap; vertex: string; fragment: string }
  | { type: "draw"; frame: RisographFrame };

export type RisographWorkerResponse = "ready" | "drawn" | "failed";

export async function createRisographRenderer(
  canvas: HTMLCanvasElement | OffscreenCanvas,
  image: HTMLImageElement | ImageBitmap,
  vertex: string,
  fragment: string,
  signal?: AbortSignal,
) {
  const gl = canvas.getContext("webgl2", {
    antialias: false,
    alpha: false,
    powerPreference: "high-performance",
  }) as WebGL2RenderingContext | null;
  if (!gl) return null;

  const program = gl.createProgram();
  const vs = gl.createShader(gl.VERTEX_SHADER);
  const fs = gl.createShader(gl.FRAGMENT_SHADER);
  const buffer = gl.createBuffer();
  const texture = gl.createTexture();
  const dispose = () => {
    gl.deleteProgram(program);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    gl.deleteBuffer(buffer);
    gl.deleteTexture(texture);
  };
  if (!program || !vs || !fs || !buffer || !texture) {
    dispose();
    return null;
  }

  const parallel = gl.getExtension("KHR_parallel_shader_compile");
  gl.shaderSource(vs, vertex);
  gl.shaderSource(fs, fragment);
  gl.compileShader(vs);
  gl.compileShader(fs);
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);

  while (!signal?.aborted && parallel && !gl.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR)) {
    await new Promise<void>((resolve) => setTimeout(resolve, 16));
  }
  if (signal?.aborted || !gl.getProgramParameter(program, gl.LINK_STATUS)) {
    dispose();
    return null;
  }

  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, "p");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, "naturalWidth" in image);
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.uniform1i(gl.getUniformLocation(program, "uA"), 0);
  gl.uniform1f(gl.getUniformLocation(program, "uLens"), 1);
  gl.uniform2f(
    gl.getUniformLocation(program, "uVid"),
    "naturalWidth" in image ? image.naturalWidth : image.width,
    "naturalHeight" in image ? image.naturalHeight : image.height,
  );

  const locations = Object.fromEntries([
    "uRes", "uFocus", "uPtr", "uOff", "uPassD", "uPaperA", "uPaperB", "uZoom", "uTime", "uDpr",
    "uLensR", "uOFill", "uMode", "uRough", "uScroll", "uPassX", "uBurst", "uSeed", "uInkK", "uPaper", "uInkA", "uInkB",
  ].map((name) => [name, gl.getUniformLocation(program, name)]));

  let viewportWidth = 0;
  let viewportHeight = 0;
  return {
    dispose,
    draw(frame: RisographFrame) {
      if (viewportWidth !== frame.width || viewportHeight !== frame.height) {
        viewportWidth = frame.width;
        viewportHeight = frame.height;
        canvas.width = frame.width;
        canvas.height = frame.height;
        gl.viewport(0, 0, frame.width, frame.height);
      }
      gl.uniform2f(locations.uRes, frame.width, frame.height);
      gl.uniform2f(locations.uFocus, ...frame.focus);
      gl.uniform2f(locations.uPtr, ...frame.pointer);
      gl.uniform2f(locations.uOff, ...frame.offset);
      gl.uniform2f(locations.uPassD, ...frame.passDelta);
      gl.uniform2f(locations.uPaperA, ...frame.paperA);
      gl.uniform2f(locations.uPaperB, ...frame.paperB);
      gl.uniform1f(locations.uZoom, frame.zoom);
      gl.uniform1f(locations.uTime, frame.time);
      gl.uniform1f(locations.uDpr, frame.dpr);
      gl.uniform1f(locations.uLensR, frame.lensRadius);
      gl.uniform1f(locations.uOFill, frame.orangeFill);
      gl.uniform1f(locations.uMode, frame.mode);
      gl.uniform1f(locations.uRough, frame.roughness);
      gl.uniform1f(locations.uScroll, frame.scroll);
      gl.uniform1f(locations.uPassX, frame.passX);
      gl.uniform1f(locations.uBurst, frame.burst);
      gl.uniform1f(locations.uSeed, frame.seed);
      gl.uniform1f(locations.uInkK, frame.inkStrength);
      gl.uniform3f(locations.uPaper, ...frame.paper);
      gl.uniform3f(locations.uInkA, ...frame.inkA);
      gl.uniform3f(locations.uInkB, ...frame.inkB);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
  };
}
