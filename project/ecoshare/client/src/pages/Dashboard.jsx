import { useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, CarFront, MapPin, Plus, Search, Users } from 'lucide-react';
import api from '../api';
import { AuthContext } from '../App';
export default function Dashboard() {
  const {user}=useContext(AuthContext); const [rides,setRides]=useState([]); const [bookings,setBookings]=useState(0);
  useEffect(()=>{api.get('/rides').then(r=>setRides(r.data.rides.slice(0,3))).catch(()=>{});api.get('/bookings/mine').then(r=>setBookings(r.data.bookings.filter(b=>b.status==='confirmed').length)).catch(()=>{});},[]);
  return <div className="page">
    <div className="welcome-row"><div><div className="eyebrow">YOUR CAMPUS, CONNECTED</div><h1>Hello, {user?.name?.split(' ')[0]} <span className="wave">✦</span></h1><p className="muted">Where are you heading next?</p></div><Link className="btn primary" to="/publish"><Plus size={18}/> Publish a ride</Link></div>
    <section className="dashboard-banner"><div><span className="banner-label">TRAVEL SMARTER TOGETHER</span><h2>Your next journey<br/>could be a shared one.</h2><p>Find students travelling your way and save a seat.</p><Link to="/rides" className="btn light">Explore rides <ArrowUpRight size={17}/></Link></div><div className="banner-icon"><CarFront size={118}/></div></section>
    <div className="stat-grid"><div className="stat-card"><span className="stat-icon"><CarFront/></span><small>Available rides</small><strong>{rides.length}</strong></div><div className="stat-card"><span className="stat-icon"><Users/></span><small>Active bookings</small><strong>{bookings}</strong></div><div className="stat-card"><span className="stat-icon"><MapPin/></span><small>Community</small><strong>Campus</strong></div></div>
    <div className="section-heading"><div><h2>Recently published rides</h2><p className="muted">Find a journey that matches your route.</p></div><Link to="/rides" className="text-link">View all <ArrowUpRight size={16}/></Link></div>
    {rides.length ? <div className="ride-grid">{rides.map(r=><RideMini key={r._id} ride={r}/>)}</div> : <div className="empty-state"><CarFront size={34}/><b>No rides available yet</b><span>Be the first to publish a ride for your campus.</span><Link to="/publish" className="text-link">Publish a ride</Link></div>}
  </div>;
}
function RideMini({ride}) {return <article className="ride-card"><div className="ride-date">{new Date(ride.travelDate).toLocaleDateString(undefined,{day:'numeric',month:'short'})} · {ride.departureTime}</div><div className="route-line"><div><b>{ride.from}</b><small>FROM</small></div><div className="route-dots"></div><div><b>{ride.to}</b><small>TO</small></div></div><div className="ride-bottom"><span>{ride.availableSeats} seats left</span><span>{ride.pricePerSeat?`₹${ride.pricePerSeat}/seat`:'Free ride'}</span></div></article>}
