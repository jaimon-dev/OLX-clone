import './App.css';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import Login from './Pages/Login';
import Signup from './Pages/Signup';
import { useContext } from 'react';
import { FirebaseContext } from './Store/firebaseContext';
import Home from './Pages/Home';
import Upload from './Pages/Upload';
import ViewPost from './Pages/ViewPost';

function App() {

  const { user, loading } = useContext(FirebaseContext);
  if (loading) {
    return <div>Loading</div>;
  }
  return (

    <Router>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/login' element={user ? <Navigate to="/" /> : <Login />} />
        <Route path='/signup' element={user ? <Navigate to="/" /> : <Signup />} />
        <Route path='/upload' element={user ? <Upload /> : <Navigate to="/login" />} />
        <Route path='/product-details/:productId' element={user ? <ViewPost /> : <Navigate to="/login" />} />
      </Routes >
    </Router >

  );
}

export default App;
