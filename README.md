# 🛒 Load More Products Component

A modern, high-performance **Load More Products** component built with **React**, **TypeScript**, and **Shadcn UI**. This project demonstrates efficient data fetching, state management, and a responsive UI grid using **Shadcn UI**.

![Preview](./public/preview.png)

## 🚀 Live Demo

Check out the live demo here: [https://react-load-more-button.pages.dev/](https://react-load-more-button.pages.dev/)

## ✨ Features

- **Dynamic Pagination**: Fetches products in chunks of 10 from the DummyJSON API.
- **Persistent State**: Intelligently merges newly loaded products with existing ones to avoid duplicates.
- **Responsive Grid**: Fluid layout that adapts seamlessly from mobile (2 columns) to desktop (4 columns).
- **Premium UI/UX**: Leverages **Shadcn UI** for a sleek, modern aesthetic with soft shadows and refined typography.
- **Smart Logic**: Automatically disables the "Load More" button when the API limit (100 products) is reached or while fetching data.
- **Visual Feedback**: Real-time loading indicator and elegant aspect-ratio scaling for product images.

## 🛠️ Built With

- **React 19**
- **TypeScript**
- **Tailwind CSS**
- **Vite**
- **Shadcn UI**
- **Lucide React**
- **DummyJSON API**

## 🏁 Getting Started

### Installation

1. **Clone the repository:**

   ```bash
   git clone https://github.com/your-username/react-load-more-button.git
   ```

2. **Navigate to the project directory:**

   ```bash
   cd react-load-more-button
   ```

3. **Install dependencies:**

   ```bash
   npm install
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

## 📖 Documentation

### Usage Example

```tsx
import LoadMoreButton from "./components/load-more-button";

const App = () => {
  return (
    <main>
      <LoadMoreButton />
    </main>
  );
};

export default App;
```

### Component Structure

The project follows a modular structure where the core logic is encapsulated within the `load-more-button` component folder.

```text
src/
├── components/
│   ├── load-more-button/
│   │   ├── index.tsx         # Main component logic
│   │   └── dataInterface.ts   # Type definitions
│   └── ui/                   # Shadcn UI primitives
├── App.tsx                   # Root component
└── index.css                 # Global styles
```

### Technical Implementation

The component uses a `useCallback` hook to memoize the fetch function and an `useEffect` to trigger data loading. State is managed using React's `useState` to track products, loading status, and page count.

| State      | Type        | Description                                         |
| :--------- | :---------- | :-------------------------------------------------- |
| `products` | `Product[]` | Array of fetched product objects.                   |
| `loading`  | `boolean`   | Indicates if a fetch operation is in progress.      |
| `count`    | `number`    | Tracks the number of "pages" loaded for pagination. |

---

Made with ❤️ by Yehia
