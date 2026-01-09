import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Layout from './layout';
import Users from './pages/users';
import Reys from './pages/reyss';

function App(props) {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route path="/" element={<Users />} />
          <Route path="/reys" element={<Reys />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;