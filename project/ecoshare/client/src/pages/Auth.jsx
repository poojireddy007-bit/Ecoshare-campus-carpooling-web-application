import { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Leaf, LockKeyhole, Mail, UserRound } from 'lucide-react';
import api from '../api';
import { AuthContext } from '../App';

function AuthCard({ mode }) {
  const isRegister = mode === 'register';
  const { setUser } = useContext(AuthContext);
  const navigate = useNavigate();
  const [form, setForm] = useState({ name:'', email:'', password:'', phone:'', department:'' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const change = e => setForm({...form, [e.target.name]:e.target.value});
  async function submit(e) {
    e.preventDefault(); setError(''); setBusy(true);
    try {
      const { data } = await api.post(`/auth/${isRegister?'register':'login'}`, form);
      localStorage.setItem('ecoshare_token', data.token); setUser(data.user); navigate('/');
    } catch (err) { setError(err.response?.data?.message || 'Something went wrong.'); }
    finally { setBusy(false); }
  }
  return <div className="auth-wrap"><div className="auth-card">
    <div className="auth-logo"><Leaf size={24}/></div><div className="eyebrow">WELCOME TO ECOSHARE</div>
    <h2>{isRegister?'Create your student account':'Welcome back'}</h2>
    <p className="muted">{isRegister?'Join your campus carpool community.':'Log in to find and share campus rides.'}</p>
    <form onSubmit={submit}>
      {isRegister && <label>Full name<input name="name" value={form.name} onChange={change} placeholder="Your name" required/></label>}
      <label>Email address<input type="email" name="email" value={form.email} onChange={change} placeholder="student@college.edu" required/></label>
      <label>Password<input type="password" name="password" value={form.password} onChange={change} placeholder="At least 6 characters" minLength="6" required/></label>
      {isRegister && <><label>Phone number <span className="optional">optional</span><input name="phone" value={form.phone} onChange={change} placeholder="Mobile number"/></label><label>Department <span className="optional">optional</span><input name="department" value={form.department} onChange={change} placeholder="e.g. CSE"/></label></>}
      {error && <div className="alert error">{error}</div>}
      <button className="btn primary full" disabled={busy}>{busy?'Please wait…':isRegister?'Create account':'Login'}</button>
    </form>
    <p className="auth-switch">{isRegister?'Already registered?':'New to EcoShare?'} <Link to={isRegister?'/login':'/register'}>{isRegister?'Login':'Create an account'}</Link></p>
  </div></div>;
}
export function Login(){return <AuthCard mode="login"/>}
export function Register(){return <AuthCard mode="register"/>}
