import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Signup from "./component/sign.up";
import Signin from "./component/signin";
import Createtodo from "./component/createtodo";
import Deshboard from "./component/deshboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* default page */}
        <Route path="/" element={<Deshboard />} />

        {/* auth pages */}
        <Route path="/signup" element={<Signup />} />
        <Route path="/signin" element={<Signin />} />

        {/* protected route */}
        <Route
          path="/createtodo"
          element={
            localStorage.getItem("token") ? (
              <Createtodo />
            ) : (
              <Navigate to="/signin" />
            )
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
