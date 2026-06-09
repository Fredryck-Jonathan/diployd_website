import { BrowserRouter as Router, Route , Routes } from 'react-router-dom';

import HomePage from './pages/HomePage';
import ErrorPage from './pages/ErrorPage';
import PortfolioPage from './pages/PortfolioPage';

import Header from './layouts/Header';
import Footer from './layouts/Footer';

import ScrollToTop from './utils/ScrollToTop';


function App() {

    return (
      <Router>
        <ScrollToTop/>
        <Header/>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/portfolio" element={<PortfolioPage/>} />
          <Route path="*" element={<ErrorPage/>} />
        </Routes>
        <Footer/>
      </Router>
    )
}

export default App;
