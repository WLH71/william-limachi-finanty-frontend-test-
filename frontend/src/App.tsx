import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion } from 'framer-motion';
import Home from './pages/Home';
import Details from './pages/Details';
import { Favorites } from './pages/Favorites';
import { Comparison } from './pages/Comparison';
import Header from './components/Header';
import NotificationCenter from './components/NotificationCenter';
import { useThemeStore } from './store/themeStore';
import './App.css';

function App() {
  const { isDarkMode } = useThemeStore();

  return (
    <motion.div
      animate={{
        backgroundColor: isDarkMode ? '#121212' : '#fafafa',
      }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
      style={{ minHeight: '100vh', width: '100%' }}
    >
      <Router>
        <Header />
        <NotificationCenter />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/pokemon/:nameOrId" element={<Details />} />
          <Route path="/favoritos" element={<Favorites />} />
          <Route path="/comparar" element={<Comparison />} />
        </Routes>
      </Router>
    </motion.div>
  );
}

export default App;
