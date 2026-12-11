
import { Routes, Route, Navigate } from "react-router"
import Home from "./pages/Home";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import { checkAuth } from './authSlice';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import AdminCreate from "./components/AdminCreate";
import Admin from "./pages/AdminPanel";
import ProblemPage from "./pages/ProblemPage";




function App() {
  
  // code initails isAuthentciated
  const dispatch = useDispatch();
  const { isAuthenticated, user, loading } = useSelector((state) => state.auth);
 

  useEffect(() => {
    dispatch(checkAuth())
  }, [dispatch])

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">
      <span className="loading loading-spinner loading-lg"></span>
    </div>;
  }


  return (
    <>
      <Routes>
        <Route path="/" element={isAuthenticated ? <Home/> : <Navigate to="/signup" />}></Route>
        <Route path="/login" element={isAuthenticated ? <Navigate to="/"/>:<Login/>}></Route>
        <Route path="/signup" element={isAuthenticated ? <Navigate to="/"/>:<SignUp/>}></Route>
        <Route path="/admin" element={isAuthenticated && user?.role === 'admin' ? <Admin /> : <Navigate to="/" />} />
        <Route path="/admin/create" element={isAuthenticated && user?.role === 'admin' ? <AdminCreate /> : <Navigate to="/" />} />
        <Route path="/problem/:problemId" element={<ProblemPage/>}></Route>
      </Routes>
    </>
  )
}

export default App
