import Header from './components/Header';
import Menu from './components/Pages/Menu';
import Desayunos from './components/Pages/Desayunos';
import SodaItaliana from './components/Pages/SodaItaliana';
import ViernesBanderillas from './components/Pages/ViernesBanderillas';
import Contactanos from './components/Pages/Contactanos';
import Bolis from './components/Pages/Bolis';

import {
  BrowserRouter,
  Routes,
  Route
} from 'react-router-dom';

function App() {
  return (
       <BrowserRouter>

      <Header />

      <Routes>

        <Route path="/" element={<Menu />} />

        <Route
          path="/Desayunos"
          element={<Desayunos />}
        />

        <Route
          path="/SodaItaliana"
          element={<SodaItaliana />}
        />

        <Route
          path="/ViernesBanderillas"
          element={<ViernesBanderillas />}
        />

        <Route
          path="/Bolis"
          element={<Bolis />}
        />

        <Route
          path="/Contactanos"
          element={<Contactanos />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;