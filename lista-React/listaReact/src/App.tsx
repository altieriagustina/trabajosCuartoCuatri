import { BrowserRouter, Routes, Route } from "react-router-dom";
import Usuarios from "./Screens/Usuarios";
import SobreNosotros from "./Screens/SobreNosotros";
import Header from "./components/Header/Header";

function App() {

  return (
    <>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Usuarios />} />
          <Route path="/sobrenosotros" element={<SobreNosotros />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
