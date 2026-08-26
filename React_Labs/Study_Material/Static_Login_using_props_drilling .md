# ReactJS – Static Login with Property Drilling
## Lab 19

This practical demonstrates a **static login system in ReactJS** using:

- `useState()`
- Props
- Property Drilling
- Conditional Rendering
- Event Handling
- Bootstrap UI

The main component flow is:

```text
AppContent → Login
           → Dashboard → UserProfile
```

---

# 1. Basic Idea

This application has a simple login system.

The user enters:

```text
Username: admin
Password: 1234
```

If the credentials are correct:

```text
Login → Dashboard
```

If the credentials are incorrect:

```text
Login → Error Message
```

After successful login, the username is stored in the `currentUser` state of `AppContent`.

The `currentUser` value and `handleLogout` function are then passed to child components using props.

This is called **Property Drilling**.

---

# 2. What is Property Drilling?

**Property Drilling** means passing data or functions from a parent component to a child component using props.

In this lab:

```text
AppContent
    |
    | currentUser
    | handleLogout
    ↓
Dashboard
    |
    | currentUser
    | handleLogout
    ↓
UserProfile
```

So the data travels from:

```text
AppContent → Dashboard → UserProfile
```

### Easy Memory Trick

> **Parent owns the state → props carry the data → child uses the data.**

---

# 3. Component Structure

```mermaid
flowchart TD
    A[AppContent<br/>currentUser + setCurrentUser + handleLogin + handleLogout]
    B[Login<br/>Username + Password]
    C[Dashboard<br/>Display User + Logout]
    D[UserProfile<br/>Display User + Logout]

    A -->|handleLogin| B
    A -->|currentUser + handleLogout| C
    C -->|currentUser + handleLogout| D
```

---

# 4. Folder Structure

```text
Lab19/
│
├── src/
│   ├── AppContent.jsx
│   ├── Login.jsx
│   ├── Dashboard.jsx
│   └── UserProfile.jsx
│
└── package.json
```

If Bootstrap is used, make sure Bootstrap CSS is included in the project.

---

# 5. Main Workflow

The complete workflow is:

```text
Application Starts
        ↓
currentUser = null
        ↓
Login Page is displayed
        ↓
User enters username and password
        ↓
Click Login
        ↓
Are credentials correct?
     /        \
   Yes         No
    ↓           ↓
currentUser   Error message
= "admin"     displayed
    ↓
Dashboard displayed
    ↓
Username displayed
    ↓
currentUser + handleLogout
passed to UserProfile
    ↓
Click Logout
    ↓
currentUser = null
    ↓
Login Page displayed again
```

---

# 6. Complete Property Drilling Flow

The complete flow is:

```mermaid
flowchart LR
    A[AppContent<br/>State]
    B[Dashboard]
    C[UserProfile]

    A -->|currentUser| B
    A -->|handleLogout| B
    B -->|currentUser| C
    B -->|handleLogout| C
```

### State Ownership

```text
AppContent
    ↓
owns currentUser
```

### Data Flow

```text
AppContent
    ↓
Dashboard
    ↓
UserProfile
```

### Function Flow

```text
AppContent
    ↓
handleLogout
    ↓
Dashboard
    ↓
UserProfile
```

---

# 7. Complete Login Flow

```mermaid
flowchart TD
    A[Application Starts]
    B[currentUser = null]
    C[Login Page]
    D[Enter Username and Password]
    E[Click Login]
    F{Credentials Correct?}
    G[handleLogin username]
    H[setCurrentUser username]
    I[Dashboard]
    J[Invalid username or password]
    K[Click Logout]
    L[setCurrentUser null]

    A --> B
    B --> C
    C --> D
    D --> E
    E --> F
    F -->|Yes| G
    G --> H
    H --> I
    F -->|No| J
    I --> K
    K --> L
    L --> C
```

# 8. Final Summary

This Lab 19 demonstrates a simple **static authentication system with property drilling**.

The important concept is that the login state is maintained in the parent component:

```text
AppContent
```

The Login component receives a function:

```text
handleLogin
```

After successful login, `currentUser` contains the username.

The parent then displays the Dashboard.

The Dashboard receives:

```text
currentUser
handleLogout
```

and drills them to:

```text
UserProfile
```

Therefore, the complete concept is:

```text
State in Parent
      ↓
Props to Child
      ↓
Property Drilling
      ↓
Child calls Parent Function
      ↓
Parent State Updates
      ↓
UI Re-renders
```

> **Remember: State is owned by the parent, props carry data/functions downward, and child components use those props.**
