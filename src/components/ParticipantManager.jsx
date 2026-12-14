import { useEffect, useState } from 'react';
import { createParticipant, getEvents, getParticipants, enrollParticipant } from '../services/api';

export default function ParticipantManager() {
  const [participants, setParticipants] = useState([]);
  const [events, setEvents] = useState([]);
  const [form, setForm] = useState({ name: '', email: '', role: 'Estudiante' });
  const [selectedEvent, setSelectedEvent] = useState('');
  const [filterEvent, setFilterEvent] = useState('all');
  const [message, setMessage] = useState('');
  const load = async () => { const [p, e] = await Promise.all([getParticipants(), getEvents()]); setParticipants(p); setEvents(e); };
  useEffect(() => { load().catch(() => setMessage('No se pudo conectar con la API. Inicia npm run server.')); }, []);
  const submit = async (e) => { e.preventDefault(); try { await createParticipant({ ...form, eventId: selectedEvent || null }); setForm({ name: '', email: '', role: 'Estudiante' }); setSelectedEvent(''); setMessage('Participante registrado correctamente.'); await load(); } catch { setMessage('No se pudo registrar al participante.'); } };
  const enroll = async (id) => { if (!selectedEvent) { setMessage('Selecciona un evento en el formulario.'); return; } try { await enrollParticipant(id, selectedEvent); setMessage('Inscripción actualizada.'); await load(); } catch { setMessage('No se pudo completar la inscripción.'); } };
  const visible = filterEvent === 'all' ? participants : participants.filter(p => String(p.eventId) === filterEvent);
  return <section><h1 className="h3 mb-3">Participantes e Inscripciones</h1>{message && <div role="status" className="alert alert-info">{message}</div>}
    <form className="card card-body shadow-sm mb-4" onSubmit={submit}><h2 className="h5">Registrar participante</h2><div className="row g-3"><div className="col-md-4"><label className="form-label" htmlFor="pname">Nombre</label><input id="pname" className="form-control" required value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/></div><div className="col-md-4"><label className="form-label" htmlFor="pemail">Correo</label><input id="pemail" type="email" className="form-control" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/></div><div className="col-md-4"><label className="form-label" htmlFor="prole">Rol</label><select id="prole" className="form-select" value={form.role} onChange={e=>setForm({...form,role:e.target.value})}><option>Estudiante</option><option>Docente</option></select></div><div className="col-md-8"><label className="form-label" htmlFor="event">Evento para inscribir</label><select id="event" className="form-select" value={selectedEvent} onChange={e=>setSelectedEvent(e.target.value)}><option value="">Sin evento asignado</option>{events.map(ev=><option key={ev.id} value={ev.id}>{ev.title}</option>)}</select></div><div className="col-md-4 d-flex align-items-end"><button className="btn btn-primary w-100">Registrar</button></div></div></form>
    <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3"><h2 className="h5 mb-0">Listado de participantes</h2><select aria-label="Filtrar por evento" className="form-select w-auto" value={filterEvent} onChange={e=>setFilterEvent(e.target.value)}><option value="all">Todos los eventos</option>{events.map(ev=><option key={ev.id} value={ev.id}>{ev.title}</option>)}</select></div>
    <div className="table-responsive"><table className="table table-striped align-middle"><thead><tr><th>Nombre</th><th>Correo</th><th>Rol</th><th>Evento</th><th>Acción</th></tr></thead><tbody>{visible.map(p=><tr key={p.id}><td>{p.name}</td><td>{p.email}</td><td>{p.role}</td><td>{events.find(e=>String(e.id)===String(p.eventId))?.title || 'Sin inscripción'}</td><td><button className="btn btn-sm btn-outline-primary" onClick={()=>enroll(p.id)}>Inscribir</button></td></tr>)}{!visible.length && <tr><td colSpan="5" className="text-center">No hay participantes registrados.</td></tr>}</tbody></table></div>
  </section>;
}
