# Three.js Cube Movement (React + Vite)

A simple Three.js project built with React that renders a wireframe cube and allows movement using the keyboard arrow keys.

> This project uses the official Three.js library directly and does not use React Three Fiber (`@react-three/fiber`).

## Features

- Render a wireframe cube with Three.js
- Move the cube using the arrow keys
- Animation loop with `requestAnimationFrame`
- Keyboard event handling
- Proper cleanup of event listeners and WebGL resources

## Controls

| Key | Action |
|------|--------|
| Left Arrow | Move Left |
| Right Arrow | Move Right |
| Up Arrow | Move Up |
| Down Arrow | Move Down |

## Technologies

- React
- Vite
- Three.js

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/your-username/your-repository.git
```

### 2. Navigate to the project directory

```bash
cd your-repository
```

### 3. Install dependencies

```bash
npm install
```

### 4. Install Three.js

```bash
npm install three
```

### 5. Start the development server

```bash
npm run dev
```

Open your browser and visit:

```
http://localhost:5173
```

## Project Structure

```text
src/
├── App.jsx
└── main.jsx
```

## Package Used

```bash
npm install three
```

This project uses the official Three.js package directly and does not use:

- `@react-three/fiber`
- `@react-three/drei`

## How It Works

- Creates a Three.js scene
- Sets up a perspective camera
- Initializes a WebGL renderer
- Adds a wireframe cube to the scene
- Listens for keyboard events
- Updates the cube position inside the animation loop
- Cleans up the renderer and event listeners when the component unmounts

## License

This project is licensed under the MIT License.