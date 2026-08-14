import { Suspense } from "react";
import { Routes, Route } from "react-router-dom";

import Header from "../components/Header";
import PageLoader from "../components/common/PageLoader";

import allRoutes from "../routes";

function App() {
  return (
    <>
      <Header />

      <Suspense fallback={<PageLoader />}>
        <Routes>
          {allRoutes.map((route) => (
            <Route
              key={route.path}
              {...route}
            />
          ))}
        </Routes>
      </Suspense>
    </>
  );
}

export default App;