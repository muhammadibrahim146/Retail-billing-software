import { Routes, Route } from 'react-router-dom';
import Explore from './component/Explore.jsx';
import Category from './component/Category.jsx';
import Item from './component/Item.jsx';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Explore />} />
      <Route path="/category" element={<Category />} />
      <Route path="/item" element={<Item />} />
    </Routes>
  );
}

export default App;
