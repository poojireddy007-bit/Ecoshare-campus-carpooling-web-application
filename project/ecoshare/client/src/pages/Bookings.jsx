import { useEffect, useState } from 'react';
import { CalendarDays, MapPin, XCircle } from 'lucide-react';
import api from '../api';
export default function Bookings(){const [items,setItems]=useState([]);const [error,setError]=useState('');
 async function load(){try{const {data}=await api.get('/bookings/mine');setItems(data.bookings);}catch(e){setError(e.response?.data?.message||'Unable to load bookings.');}}
 useEffect(()=>{load();},[]);
 async function cancel(id){if(!confirm('Cancel this booking?'))return;try{await api.delete(`/bookings/${id}`);load();}catch(e){alert(e.response?.data?.message||'Unable to cancel booking.');}}
 return <div className="page"><div className="page-heading"><div className="eyebrow">YOUR JOURNEYS</div><h1>My bookings</h1><p className="muted">Keep track of rides you have joined.</p></div>{error&&<div className="alert error">{error}</div>}
 <div className="booking-list">{items.map(b=><article className="booking-card" key={b._id}><div className="booking-status"><span className={b.status==='confirmed'?'status active':'status'}>{b.status}</span><small>Booked {new Date(b.createdAt).toLocaleDateString()}</small></div><div className="route-line"><div><b>{b.ride?.from||'Ride unavailable'}</b><small>FROM</small></div><div className="route-dots"></div><div><b>{b.ride?.to||'—'}</b><small>TO</small></div></div><div className="booking-meta"><span><CalendarDays size={15}/>{b.ride?new Date(b.ride.travelDate).toLocaleDateString():''} · {b.ride?.departureTime}</span><span><MapPin size={15}/>Driver: {b.ride?.driver?.name||'—'}</span></div>{b.status==='confirmed'&&<button className="btn danger-outline" onClick={()=>cancel(b._id)}><XCircle size={16}/> Cancel booking</button>}</article>)}</div>{!items.length&&!error&&<div className="empty-state"><CalendarDays/><b>No bookings yet</b><span>Find a ride and book your first seat.</span></div>}</div>;
}
