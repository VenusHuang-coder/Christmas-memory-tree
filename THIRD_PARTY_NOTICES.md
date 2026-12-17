# Third-party notices

The following components retain their respective notices. No license for the original project code is granted by this file.

- Three.js r160, including the postprocessing modules. Copyright © 2010–2023 three.js authors. [MIT](licenses/Three-MIT.txt). [Source](https://github.com/mrdoob/three.js/tree/r160).
- MediaPipe Tasks Vision 0.10.14, including the WebAssembly runtime and loader. Google LLC and the MediaPipe Authors. [Apache License 2.0](licenses/Apache-2.0.txt). [Source](https://github.com/google-ai-edge/mediapipe).
- MediaPipe Hand Landmarker, float16 v1. Unmodified [Google model bundle](https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task) embedded for offline use. [Google model documentation](https://ai.google.dev/edge/mediapipe/solutions/vision/hand_landmarker). SHA-256 fbc2a30080c3c557093b5ddfc334698132eb341044ccee322ccf8bcf3607cde1. The [matching bundle record](https://huggingface.co/ipsilondev/mediapipe-hand-landmarker) lists Apache-2.0. This attribution is based on that secondary record and is not an independent license grant from Google.

The build embeds this notice and the license texts in the standalone HTML. Vite and esbuild are development tools. The default audio is synthesized locally by scripts/chimes.mjs without external sound recordings.
