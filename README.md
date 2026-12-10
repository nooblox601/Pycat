# 🐱 PyCat

### Python Runtime for TurboWarp

**PyCat** is a Python runtime extension for [TurboWarp](https://turbowarp.org/), powered by [Pyodide](https://pyodide.org/).

It allows you to execute real Python code directly inside TurboWarp using WebAssembly.

---

## 🚀 Features

- 🐍 Real Python interpreter powered by Pyodide.
- ⚡ WebAssembly execution.
- 📟 Python output console.
- 🧩 Custom TurboWarp extension.
- 🔄 JavaScript ↔ Python integration (planned).
- 📚 Python libraries support.
- 🛠️ Error handling.
- 🌐 Browser-based execution.

## 📦 Installation

1. Open [TurboWarp Editor](https://turbowarp.org/editor).
2. Open the Extensions menu.
3. Select **Custom Extension**.
4. Enter the PyCat extension URL:

```text
https://nooblox601.github.io/PyCat/extension.js
```

5. Enable **Run extension without sandbox**.
6. Load the extension.

## 💻 Example

```python
import math
import random

print("Hello from PyCat!")

number = random.randint(1, 100)

print("Random number:", number)
print("Square root:", math.sqrt(144))
```

## 🧱 Architecture

PyCat uses the following technologies:

| Technology | Purpose |
|---|---|
| JavaScript | TurboWarp extension |
| Python | Programming language |
| Pyodide | Python runtime |
| WebAssembly | Python execution |
| TurboWarp API | Scratch integration |

## 📁 Project Structure

```text
PyCat/
├── extension.js
├── README.md
├── LICENSE
│
├── src/
│   ├── runtime.js
│   ├── interpreter.js
│  
