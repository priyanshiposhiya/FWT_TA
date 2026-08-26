# ReactJS – Prop Drilling
## Question 1 and Question 2

This note covers **Question A** and **Question B** from the given practical question.
The code is kept **simple**, uses normal React props, and follows the component structure:

`App → A → B → C → D → E → F`

---

# 1. Basic Idea: Prop Drilling

**Prop drilling** means passing data from a parent component to a deeply nested child through intermediate components.

For these questions:

- `App` owns the `name` state.
- `A`, `B`, `C`, `D`, and `E` pass the required props.
- `F` finally displays the `name` value.
- `setName` is passed down when a child needs to update the state in `App`.

## Simple Flow

```mermaid
flowchart TD
    App[App<br/>name + setName]
    A[A]
    B[B]
    C[C]
    D[D]
    E[E]
    F[F<br/>Display name]

    App -->|name, setName| A
    A -->|name, setName| B
    B -->|name| C
    C -->|name| D
    D -->|name| E
    E -->|name| F
```

### Remember

> **State is in App → props travel down → F displays the value.**

---

# 2. Question A

## Requirement

Create these components:

- `F` prints the `name` state from `App`.
- `E` contains `F`.
- `D` contains `E`.
- `C` contains `D`.
- `B` contains `C`, a textbox, and a button.
- When the button in `B` is clicked, the value of the textbox is used to update `name` in `App`.
- `A` contains `B`.
- `App` contains `A`.

## Component Graph

```mermaid
flowchart TD
    App[App<br/>useState name]
    A[A]
    B[B<br/>Textbox + Button]
    C[C]
    D[D]
    E[E]
    F[F<br/>Print name]

    App -->|name + setName| A
    A -->|name + setName| B
    B -->|name| C
    C -->|name| D
    D -->|name| E
    E -->|name| F
```

## Question A – Data Update Flow

```mermaid
flowchart LR
    T[Textbox in B]
    BTN[Button in B]
    SET[setName]
    APP[App state: name]
    F[F displays name]

    T -->|text| BTN
    BTN -->|setName(text)| SET
    SET --> APP
    APP -->|new name| F
```

### Easy Explanation

1. `App` creates `name` and `setName` using `useState()`.
2. `App` sends `name` and `setName` to `A`.
3. `A` sends them to `B`.
4. `B` has the textbox.
5. When the button is clicked, `B` calls `setName(text)`.
6. `App` state changes.
7. The new `name` travels down to `C → D → E → F`.
8. `F` displays the new name.

## Question A – Folder Structure

```text
Question-A/
├── App.jsx
├── A.jsx
├── B.jsx
├── C.jsx
├── D.jsx
├── E.jsx
└── F.jsx
```

## Question A – Code

### App.jsx

```jsx
import React, { useState } from "react";
import A from "./A";

function App() {
  const [name, setName] = useState("");

  return (
    <div>
      <h1>Question A</h1>
      <A name={name} setName={setName} />
    </div>
  );
}

export default App;
```

### A.jsx

```jsx
import React from "react";
import B from "./B";

function A({ name, setName }) {
  return (
    <div>
      <h2>A Component</h2>
      <B name={name} setName={setName} />
    </div>
  );
}

export default A;
```

### B.jsx

```jsx
import React, { useState } from "react";
import C from "./C";

function B({ name, setName }) {
  const [text, setText] = useState("");

  return (
    <div>
      <h2>B Component</h2>

      <input
        type="text"
        placeholder="Enter name"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button onClick={() => setName(text)}>
        Set Name
      </button>

      <C name={name} />
    </div>
  );
}

export default B;
```

### C.jsx

```jsx
import React from "react";
import D from "./D";

function C({ name }) {
  return (
    <div>
      <h2>C Component</h2>
      <D name={name} />
    </div>
  );
}

export default C;
```

### D.jsx

```jsx
import React from "react";
import E from "./E";

function D({ name }) {
  return (
    <div>
      <h2>D Component</h2>
      <E name={name} />
    </div>
  );
}

export default D;
```

### E.jsx

```jsx
import React from "react";
import F from "./F";

function E({ name }) {
  return (
    <div>
      <h2>E Component</h2>
      <F name={name} />
    </div>
  );
}

export default E;
```

### F.jsx

```jsx
import React from "react";

function F({ name }) {
  return (
    <div>
      <h2>F Component</h2>
      <h3>Name: {name}</h3>
    </div>
  );
}

export default F;
```

---

# 3. Question B

## Requirement

Create these components:

- `F` prints the `name` state from `App`.
- `E` contains `F`.
- `D` contains `E`.
- `C` contains `D`.
- `B` contains `C` and a button.
- `A` contains `B` and the textbox.
- When the button in `B` is clicked, `B` uses the textbox value from `A` to update `name` in `App`.
- `App` contains `A`.

## Component Graph

```mermaid
flowchart TD
    App[App<br/>name + setName]
    A[A<br/>Textbox]
    B[B<br/>Button]
    C[C]
    D[D]
    E[E]
    F[F<br/>Display name]

    App -->|name + setName| A
    A -->|name + setName + text| B
    B -->|name| C
    C -->|name| D
    D -->|name| E
    E -->|name| F
```

## Question B – Update Flow

```mermaid
flowchart LR
    A[A<br/>Textbox]
    TEXT[text value]
    B[B<br/>Button]
    SET[setName]
    APP[App<br/>name state]
    F[F<br/>Display]

    A -->|text| TEXT
    TEXT --> B
    B -->|setName(text)| SET
    SET --> APP
    APP -->|new name| F
```

### Easy Explanation

1. `App` creates `name` and `setName`.
2. `App` sends them to `A`.
3. `A` has the textbox and stores its value in `text`.
4. `A` sends `text` to `B`.
5. `B` has the button.
6. On button click, `B` calls `setName(text)`.
7. `App` updates its `name` state.
8. The new `name` goes through `C → D → E → F`.
9. `F` displays the new value.

## Question B – Folder Structure

```text
Question-B/
├── App.jsx
├── A.jsx
├── B.jsx
├── C.jsx
├── D.jsx
├── E.jsx
└── F.jsx
```

## Question B – Code

### App.jsx

```jsx
import React, { useState } from "react";
import A from "./A";

function App() {
  const [name, setName] = useState("");

  return (
    <div>
      <h1>Question B</h1>
      <A name={name} setName={setName} />
    </div>
  );
}

export default App;
```

### A.jsx

```jsx
import React, { useState } from "react";
import B from "./B";

function A({ name, setName }) {
  const [text, setText] = useState("");

  return (
    <div>
      <h2>A Component</h2>

      <input
        type="text"
        placeholder="Enter name"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <B name={name} setName={setName} text={text} />
    </div>
  );
}

export default A;
```

### B.jsx

```jsx
import React from "react";
import C from "./C";

function B({ name, setName, text }) {
  return (
    <div>
      <h2>B Component</h2>

      <button onClick={() => setName(text)}>
        Set Name
      </button>

      <C name={name} />
    </div>
  );
}

export default B;
```

### C.jsx

```jsx
import React from "react";
import D from "./D";

function C({ name }) {
  return (
    <div>
      <h2>C Component</h2>
      <D name={name} />
    </div>
  );
}

export default C;
```

### D.jsx

```jsx
import React from "react";
import E from "./E";

function D({ name }) {
  return (
    <div>
      <h2>D Component</h2>
      <E name={name} />
    </div>
  );
}

export default D;
```

### E.jsx

```jsx
import React from "react";
import F from "./F";

function E({ name }) {
  return (
    <div>
      <h2>E Component</h2>
      <F name={name} />
    </div>
  );
}

export default E;
```

### F.jsx

```jsx
import React from "react";

function F({ name }) {
  return (
    <div>
      <h2>F Component</h2>
      <h3>Name: {name}</h3>
    </div>
  );
}

export default F;
```

---

# 4. Question A vs Question B

| Point | Question A | Question B |
|---|---|---|
| Textbox | `B` | `A` |
| Button | `B` | `B` |
| Text value stored in | `B` | `A` |
| `setName()` called from | `B` | `B` |
| Final display | `F` | `F` |
| Main idea | Textbox and button are both in `B` | Textbox is in `A`, button is in `B` |

---

# 5. Most Important Prop Flow for Exam

## Question A

```text
App
 ↓ name, setName
A
 ↓ name, setName
B  ← textbox + button
 ↓ name
C
 ↓ name
D
 ↓ name
E
 ↓ name
F  → display name
```

## Question B

```text
App
 ↓ name, setName
A  ← textbox
 ↓ name, setName, text
B  ← button
 ↓ name
C
 ↓ name
D
 ↓ name
E
 ↓ name
F  → display name
```

## One-Line Difference

> **Question A:** Textbox is in `B`.
>
> **Question B:** Textbox is in `A`, and its value is passed to `B`.

---

# 6. How to Run

If these files are inside a React/Vite project:

```bash
npm install
npm run dev
```

Then use the required `App.jsx` and component files for Question A or Question B.

---

# 7. Quick Viva Questions

### Q1. What is prop drilling?

Prop drilling is passing data through intermediate components to reach a deeply nested component.

### Q2. Where is the `name` state created?

In `App` using `useState()`.

### Q3. What is `setName`?

`setName` is the state update function returned by `useState()`.

### Q4. Why is `setName` passed to child components?

So a child such as `B` can update the `name` state that belongs to `App`.

### Q5. Which component displays the final name?

`F`.

### Q6. What is the main difference between A and B?

In **Question A**, the textbox is in `B`.
In **Question B**, the textbox is in `A` and its value is passed to `B`.

---

# 8. Final Memory Trick 🧠

```text
QUESTION A
Textbox → B
Button  → B

QUESTION B
Textbox → A
Button  → B

B updates App
F displays App's name
```

**Remember:**

`App → A → B → C → D → E → F`

Data goes **down through props**.
The update function `setName` goes down to the component that needs to update the state.
