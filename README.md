# 🖼️ Image Trail

A fun, interactive effect where images "follow" your mouse cursor around the screen, leaving a trail behind it. Built with [React](https://react.dev/), [TypeScript](https://www.typescriptlang.org/), and [GSAP](https://gsap.com/) for the animation.

This project is beginner-friendly — even if you've never run a React app before, the steps below will get it working on your computer.

![License](https://img.shields.io/badge/license-MIT-blue.svg)

## ✨ What does it do?

Move your mouse over the page and images pop up along the path your cursor takes, then fade away — like a comet trail made of pictures. There are **8 different animation styles** you can switch between using the numbered buttons at the top of the page.

The component (`<ImageTrail />`) was originally created by [React Bits](https://reactbits.dev/), a library of free, open-source animated React components.

## 📋 Before you start

You need one thing installed on your computer: **Node.js** (this lets you run JavaScript projects and gives you the `npm` command used to install and run this project).

1. Go to [nodejs.org](https://nodejs.org/) and download the **LTS** version.
2. Run the installer and click through with the default options.
3. Check it worked by opening a terminal (Command Prompt, PowerShell, or Terminal app) and typing:

   ```bash
   node -v
   npm -v
   ```

   If you see version numbers printed (e.g. `v20.19.0`), you're ready to go.

## 🚀 Getting started

**1. Download this project**

If you have `git` installed:

```bash
git clone https://github.com/gowthamr03/image-trail.git
cd image-trail
```

Don't have `git`? Click the green **Code** button on this page → **Download ZIP**, then unzip it and open that folder in your terminal.

**2. Install the project's dependencies**

This downloads all the packages (like React and GSAP) the project needs to run:

```bash
npm install
```

This might take a minute the first time. You'll see a new `node_modules` folder appear — that's normal, it's just where the downloaded packages live.

**3. Start the app**

```bash
npm run dev
```

Your terminal will print a local address, usually:

```
Local: http://localhost:5173/
```

**4. Open it in your browser**

Copy that address into your browser (or Ctrl/Cmd+click it in the terminal). Move your mouse around the page and watch the images trail behind your cursor. Click the numbers `1`–`8` at the top to try each animation style.

To stop the app, go back to your terminal and press `Ctrl + C`.

## 🗂️ Project structure

```
ImageTrail/
├── src/
│   ├── components/
│   │   └── ImageTrail.tsx   ← the reusable trail component
│   ├── App.tsx              ← the demo page (image list + variant buttons)
│   ├── main.tsx             ← app entry point
│   └── index.css            ← Tailwind CSS import
├── index.html
├── package.json             ← project info & dependencies
└── vite.config.ts           ← build tool configuration
```

## 🎨 Using the component in your own project

```tsx
import ImageTrail from './components/ImageTrail'

<div style={{ height: '500px', position: 'relative', overflow: 'hidden' }}>
  <ImageTrail
    items={[
      'https://picsum.photos/id/287/300/300',
      'https://picsum.photos/id/1001/300/300',
      // ...add as many image URLs as you like
    ]}
    variant={1}
  />
</div>
```

| Prop      | Type       | Default | Description                                               |
| --------- | ---------- | ------- | ----------------------------------------------------------- |
| `items`   | `string[]` | `[]`    | Image URLs to animate in the trail.                        |
| `variant` | `number`   | `1`     | A number from 1 to 8 — each one is a different animation style. |

## 🛠️ Built with

- [React](https://react.dev/) — UI library
- [TypeScript](https://www.typescriptlang.org/) — adds type safety to JavaScript
- [Vite](https://vite.dev/) — fast dev server and build tool
- [Tailwind CSS](https://tailwindcss.com/) — utility-based styling
- [GSAP](https://gsap.com/) — animation library that powers the trail effect

## 📄 License

This project is licensed under the [MIT License](LICENSE) — free to use, modify, and share.
