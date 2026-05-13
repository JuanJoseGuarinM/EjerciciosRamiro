import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import SmartCounter from "./EjerciciosRamiro/SmartCounter";
import RegisterForm from "./EjerciciosRamiro/RegisterForm";
import { UserSearch } from "./EjerciciosRamiro/UserSearch";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="counter" element={<SmartCounter />} />
          <Route path="register" element={<RegisterForm />} />
          <Route path="search" element={<UserSearch />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
