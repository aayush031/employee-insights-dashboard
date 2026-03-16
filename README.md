# Employee Insights Dashboard

## Project Overview

This project is a **4-screen Employee Insights Dashboard** built using **React and Tailwind CSS**.  
The goal of the project is to demonstrate strong understanding of:

- DOM manipulation
- State synchronization
- Performance optimization
- Custom virtualization
- Canvas image processing

The application allows users to authenticate, view employee data efficiently, perform identity verification, and visualize employee analytics.

---

# Tech Stack

- React
- React Router
- Context API
- Tailwind CSS
- Leaflet (Map)
- HTML5 Canvas
- SVG (Custom Charts)

---

# Hard Constraints Compliance

## Zero UI Libraries

No UI component libraries were used such as:

- Material UI
- Ant Design
- Bootstrap

All UI components were built using **Tailwind CSS and custom components**.

---

## Zero Virtualization Libraries

Libraries such as:

- react-window
- react-virtualized

were **not used**.

A **custom virtualization system** was implemented manually.

---

## Intentional Vulnerability

The project intentionally contains **one performance bug** as required.

### Bug Type
Stale Closure due to missing dependency in `useEffect`.

### Location
```
src/components/grid/VirtualizedGrid.jsx
```

### Code

```javascript
useEffect(() => {

    const handleScroll = () => {
        if (!containerRef.current) return;

        const scrollPosition = containerRef.current.scrollTop;
        setScrollTop(scrollPosition);
    };

    const container = containerRef.current;

    if (!container) return;

    container.addEventListener("scroll", handleScroll);

    return () => {
        container.removeEventListener("scroll", handleScroll);
    };

}, []);
```

### Why it is a Bug

The dependency array is empty which may cause a **stale closure problem** when state changes.

This bug was intentionally left in the project as required by the assignment.

---

# Features

## A. Secure Authentication

### Credentials

```
Username: testuser
Password: Test123
```

### Implementation

Authentication is implemented using **Context API**.

Features include:

- Persistent login using `localStorage`
- Protected routes
- Redirect to login if unauthorized
- Session persists after page refresh

---

# B. High Performance Grid (Employee List)

## API Endpoint

```
POST https://backend.jotish.in/backend_dev/gettabledata.php
```

Payload:

```json
{
  "username": "test",
  "password": "123456"
}
```

---

## Custom Virtualization

Large datasets are handled using **custom virtualization**.

Only the visible rows and a small buffer are rendered.

---

## Virtualization Math

Row height:

```
40px
```

Viewport height:

```
500px
```

Visible rows calculation:

```
visibleRows = viewportHeight / rowHeight
```

Example:

```
500 / 40 ≈ 12 rows
```

Start index:

```
startIndex = scrollTop / rowHeight
```

End index:

```
endIndex = startIndex + visibleRows + buffer
```

Buffer:

```
5 rows
```

Rendered rows:

```
data.slice(startIndex, endIndex)
```

Scroll offset:

```
offsetY = startIndex * rowHeight
```

Rows are positioned using:

```
transform: translateY(offsetY)
```

This ensures high performance even with large datasets.

---

# C. Identity Verification

## Dynamic Routing

Employee details page:

```
/details/:id
```

---

## Camera API

The application uses the **browser camera API**.

Steps:

1. Access camera using `navigator.mediaDevices.getUserMedia`
2. Display video stream
3. Capture image using canvas

---

## Signature Overlay

After capturing the photo:

- A **Canvas layer** is added
- User can draw a signature using **mouse or touch**

---

## Image Merge (Blob/Base64)

Photo and signature are merged using **Canvas API**.

### Process

1. Create canvas
2. Draw captured photo
3. Draw signature on top
4. Export merged image

### Code Logic

```javascript
const canvas = document.createElement("canvas");
const ctx = canvas.getContext("2d");

ctx.drawImage(photoImg, 0, 0);
ctx.drawImage(signatureImg, 20, photoImg.height + 10, 300, 100);

const merged = canvas.toDataURL("image/png");
setFinalImage(merged);
```

The result is a **single merged audit image**.

---

# D. Data Visualization (Analytics Page)

## Audit Image

The final merged **Audit Image** (Photo + Signature) is displayed on the analytics page.

---

## Custom SVG Chart

Salary distribution per city is visualized using **raw SVG elements**.

Example elements:

```
<svg>
<rect />
<text />
</svg>
```

No chart libraries such as Chart.js or D3 were used.

---

## Geospatial Mapping

Cities are displayed on a map using **Leaflet**.

### City to Coordinate Mapping

Since the API only provides **city names**, a coordinate mapping was created.

File:

```
src/utils/cityCoordinates.js
```

Example:

```javascript
export const cityCoordinates = {
  Delhi: [28.6139, 77.2090],
  Mumbai: [19.0760, 72.8777],
  Bangalore: [12.9716, 77.5946],
  Chennai: [13.0827, 80.2707]
}
```

Flow:

```
Employee City → Coordinates → Leaflet Marker
```

---

# Application Screens

### 1. Login Page
Secure authentication with persistent session.

### 2. Employee List
Virtualized grid rendering employees efficiently.

### 3. Employee Details
Camera capture and signature verification.

### 4. Analytics Dashboard
Displays audit image, salary distribution chart, and city map.

---

# Project Structure

```
src
 ├── components
 │   ├── grid
 │   ├── camera
 │   ├── charts
 │
 ├── pages
 │   ├── Login
 │   ├── EmployeeList
 │   ├── EmployeeDetails
 │   ├── Analytics
 │
 ├── context
 │   └── AuthContext
 │
 ├── utils
 │   └── cityCoordinates
 │
 ├── routes
 │   └── ProtectedRoute
```

---

# Running the Project

```
npm install
npm run dev
```

---

# Deliverables

### Source Code
GitHub repository with meaningful commits.

### Screen Recording
Video walkthrough including:

- Login
- Virtualized list
- Camera + signature
- Image merge
- Salary chart
- Map visualization

### Explainer Section (60 seconds)

Explain:

- Image merging logic
- Scroll offset calculation in virtualization

---

# Conclusion

This project demonstrates:

- Custom virtualization
- Canvas-based image processing
- SVG data visualization
- Geospatial mapping
- React state management and performance optimization
