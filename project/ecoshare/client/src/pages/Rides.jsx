import { useEffect, useState } from 'react';
import { Search, MapPin, CalendarDays, Users, IndianRupee } from 'lucide-react';
import api from '../api';
export default function Rides(){
 const [filters,setFilters]=useState({from:'',to:'',date:''});const [rides,setRides]=useState([]);const [error,setError]=useState('');const [busy,setBusy]=useState(false);
 async function load(){setBusy(true);setError('');try{const {data}=await api.get('/rides',{params:filters});setRides(data.rides);}catch(e){setError(e.response?.data?.message||'Could not load rides.');}finally{setBusy(false);}}
 useEffect(()=>{load();},[]);
 async function book(id){try{await api.post(`/bookings/${id}`);load();alert('Seat booked successfully! Check My bookings.');}catch(e){alert(e.response?.data?.message||'Booking failed.');}}
 return <div className="page"><div className="page-heading"><div className="eyebrow">FIND YOUR WAY</div><h1>Available rides</h1><p className="muted">Search campus journeys and reserve your seat.</p></div>
 <div className="filter-panel"><label><span><MapPin size={15}/> From</span><input placeholder="Starting location" value={filters.from} onChange={e=>setFilters({...filters,from:e.target.value})}/></label><label><span><MapPin size={15}/> To</span><input placeholder="Destination" value={filters.to} onChange={e=>setFilters({...filters,to:e.target.value})}/></label><label><span><CalendarDays size={15}/> Date</span><input type="date" value={filters.date} onChange={e=>setFilters({...filters,date:e.target.value})}/></label><button className="btn primary" onClick={load}><Search size={17}/> Search</button></div>
 {error&&<div className="alert error">{error}</div>}
 <div className="results-label">{busy?'Searching…':`${rides.length} ride${rides.length===1?'':'s'} found`}</div>
 <div className="ride-list">{rides.map(r=><article className="ride-result" key={r._id}><div className="ride-main"><div className="ride-date">{new Date(r.travelDate).toLocaleDateString(undefined,{weekday:'short',day:'numeric',month:'short'})} · {r.departureTime}</div><div className="route-line"><div><b>{r.from}</b><small>FROM</small></div><div className="route-dots"></div><div><b>{r.to}</b><small>TO</small></div></div><div className="driver-info">Driver: {r.driver?.name||'Student'} {r.driver?.department&&`· ${r.driver.department}`}</div>{r.notes&&<p className="ride-note">{r.notes}</p>}</div><div className="ride-side"><div className="seat-count"><Users size={16}/>{r.availableSeats} seats left</div><strong>{r.pricePerSeat?`₹${r.pricePerSeat}`:'Free'}</strong><button className="btn primary" onClick={()=>book(r._id)}>Book seat</button></div></article>)}</div>
 {!busy&&!rides.length&&<div className="empty-state"><Search size={32}/><b>No matching rides</b><span>Try another route or date.</span></div>}
 </div>;
}
