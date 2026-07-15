import { BrowserRouter, Routes, Route } from "react-router";
import Layout        from "./components/Layout";
import HomePage      from "./pages/HomePage";
import AdocaoPage      from "./pages/AdocaoPage";
import VoluntariadoPage from "./pages/VoluntariadoPage";
import ResgatesPage    from "./pages/ResgatesPage";
import ParceirosPage   from "./pages/ParceirosPage";
import TransparenciaPage from "./pages/TransparenciaPage";
import ConscientizacaoPage from "./pages/ConscientizacaoPage";
import DoacoesPage     from "./pages/DoacoesPage";

/* MARKER-MAKE-KIT-INVOKED */

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route element={<Layout />}>
          <Route index          element={<HomePage />} />
          <Route path="adocao"       element={<AdocaoPage />} />
          <Route path="voluntariado" element={<VoluntariadoPage />} />
          <Route path="resgates"     element={<ResgatesPage />} />
          <Route path="parceiros"    element={<ParceirosPage />} />
          <Route path="transparencia" element={<TransparenciaPage />} />
          <Route path="conscientizacao" element={<ConscientizacaoPage />} />
          <Route path="doacoes"      element={<DoacoesPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
