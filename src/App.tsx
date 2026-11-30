import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";

// Dev-only art gallery (DESIGN.md 5.6). The DEV check drops it from production builds.
const Preview = import.meta.env.DEV ? lazy(() => import("./pages/Preview")) : null;

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<main id="main" />} />
        {Preview && (
          <Route
            path="/preview"
            element={
              <Suspense fallback={null}>
                <Preview />
              </Suspense>
            }
          />
        )}
      </Routes>
    </BrowserRouter>
  );
}
