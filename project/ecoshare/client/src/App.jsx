import React, { useEffect, useState } from 'react';
import { Routes, Route, Link, NavLink, useNavigate } from 'react-router-dom';
import { Leaf, CarFront, Search, PlusCircle, CalendarDays, UserRound, LogOut, Menu, X, ShieldCheck } from 'lucide-react';
import api from './api';
import { Login, Register } from './pages/Auth';
import Dashboard from './pages/Dashboard';
import Rides from './pages/Rides';
import PublishRide from './pages/PublishRide';
import Bookings from './pages/Bookings';
import Profile from './pages/Profile';
import Admin from './pages/Admin';

export const AuthContext = React.createContext(null);
function Layout({ user, logout, children }) {
  const [open, setOpen] = useState(false);
  return <div className="app-shell">
    <header className="topbar">
      <Link className="brand" to="/"><span className="brand-mark"><Leaf size={21}/></span><span>Eco<span>Share</span></span></Link>
      <button className="mobile-menu" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
      <nav className={open ? 'nav open' : 'nav'}>
        {user && <><NavLink to="/" onClick={()=>setOpen(false)}><CarFront size={17}/> Dashboard</NavLink>
          <NavLink to="/rides" onClick={()=>setOpen(false)}><Search size={17}/> Find rides</NavLink>
          <NavLink to="/publish" onClick={()=>setOpen(false)}><PlusCircle size={17}/> Publish ride</NavLink>
          <NavLink to="/bookings" onClick={()=>setOpen(false)}><CalendarDays size={17}/> My bookings</NavLink>
          {user.role==='admin' && <NavLink to="/admin" onClick={()=>setOpen(false)}><ShieldCheck size={17}/> Admin</NavLink>}
          <NavLink to="/profile" onClick={()=>setOpen(false)}><UserRound size={17}/> Profile</NavLink>
          <button className="nav-logout" onClick={logout}><LogOut size={16}/> Logout</button></>}
      </nav>
      {user && <div className="user-chip"><span>{user.name?.[0]?.toUpperCase()}</span><div><b>{user.name}</b><small>{user.role}</small></div></div>}
    </header>
    <main>{children}</main>
    <footer>© {new Date().getFullYear()} EcoShare · Better journeys, greener campuses.</footer>
  </div>;
}

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  useEffect(() => {
    if (localStorage.getItem('ecoshare_token')) api.get('/auth/me').then(r=>setUser(r.data.user)).catch(()=>localStorage.removeItem('ecoshare_token')).finally(()=>setLoading(false));
    else setLoading(false);
  }, []);
  const logout = () => { localStorage.removeItem('ecoshare_token'); setUser(null); navigate('/login'); };
  const value = { user, setUser };
  if (loading) return <div className="loading-screen">Loading EcoShare…</div>;
  return <AuthContext.Provider value={value}>
    <Layout user={user} logout={logout}>
      <Routes>
        <Route path="/login" element={user ? <Dashboard/> : <Login/>}/>
        <Route path="/register" element={user ? <Dashboard/> : <Register/>}/>
        <Route path="/" element={user ? <Dashboard/> : <Welcome/>}/>
        <Route path="/rides" element={user ? <Rides/> : <Login/>}/>
        <Route path="/publish" element={user ? <PublishRide/> : <Login/>}/>
        <Route path="/bookings" element={user ? <Bookings/> : <Login/>}/>
        <Route path="/profile" element={user ? <Profile/> : <Login/>}/>
        <Route path="/admin" element={user?.role==='admin' ? <Admin/> : <Dashboard/>}/>
        <Route path="*" element={<Welcome/>}/>
      </Routes>
    </Layout>
  </AuthContext.Provider>;
}
function Welcome() {
  return <section className="hero-wrap"><div className="hero">
    <div className="eyebrow"><Leaf size={15}/> CAMPUS CARPOOLING, MADE SIMPLE</div>
    <h1>Share the ride.<br/><em>Change the journey.</em></h1>
    <p>Connect with fellow students, share your commute and make every campus journey a little greener.</p>
    <div className="hero-actions"><Link className="btn primary" to="/register">Get started</Link><Link className="btn secondary" to="/login">Student login</Link></div>
    <div className="hero-points"><span>✓ Student community</span><span>✓ Easy ride booking</span><span>✓ Fewer vehicles</span></div>
  </div><div className="hero-art"><div className="art-circle"><CarFront size={100}/></div><div className="floating-card"><b>One campus.</b><small>Many shared journeys.</small></div></div></section>;
}
