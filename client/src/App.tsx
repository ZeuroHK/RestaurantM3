import { Routes, Route } from "react-router-dom";
import Navbar from './Navbar';
import Home from './Home';
import Footer from './Footer';
import Menus from './Menus';
import Panier from './Panier';
import Boissons from './Boissons';
import NousContacter from './NousContacter';
import './assets/css/style.css';
import ScrollReset from './assets/components/ScrollReset';
import PetitDejeuner from "./PetitDejeuner";
import Paiement from "./Paiement";

function App() {
  return (
    <>
      <div className="background">
        {[...Array(25)].map((_, i) => <span key={i}></span>)}
      </div>
      <ScrollReset />
      <Navbar />
      <Routes>
        <Route path="" element={<Home />} />
        <Route path="/menus" element={<Menus />} />
        <Route path="/boissons" element={<Boissons />} />
        <Route path="/petit-dejeuner" element={<PetitDejeuner />} />
        <Route path="/contactez-nous" element={<NousContacter />} />
        <Route path="/panier" element={<Panier />} />
        <Route path="/paiement" element={<Paiement />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App