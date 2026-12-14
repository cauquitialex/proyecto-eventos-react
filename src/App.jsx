import { useEffect, useMemo, useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import EventForm from './components/EventForm';
import EventList from './components/EventList';
import ParticipantManager from './components/ParticipantManager';
import { createEvent, deleteEvent, getEvents, updateEvent } from './services/api';

function EventsPage() {
  const [events, setEvents] = useState([]); const [editing, setEditing] = useState(null); const [search, setSearch] = useState(''); const [message, setMessage] = useState('');
  const load = async () => setEvents(await getEvents());
  useEffect(() => { load().catch(() => setMessage('No se pudo conectar con la API. Inicia npm run server en otra terminal.')); }, []);
  const filtered = useMemo(() => events.filter(e => `${e.title} ${e.type}`.toLowerCase().includes(search.toLowerCase())), [events, search]);
  const save = async (data) => { try { if (editing) await updateEvent(editing.id, data); else await createEvent(data); setEditing(null); setMessage('Evento guardado correctamente.'); await load(); } catch { setMessage('No se pudo guardar el evento.'); } };
  const remove = async (id) => { if (!window.confirm('¿Seguro que deseas eliminar este evento?')) return; try { await deleteEvent(id); setMessage('Evento eliminado.'); await load(); } catch { setMessage('No se pudo eliminar el evento.'); } };
  return <><h1 className="h3 mb-3">Gestión de Eventos Universitarios</h1>{message && <div role="status" className="alert alert-info">{message}</div>}<EventForm initialEvent={editing} onSave={save} onCancel={()=>setEditing(null)}/><div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3"><h2 className="h5 mb-0">Eventos registrados</h2><input aria-label="Buscar eventos" className="form-control w-auto" placeholder="Buscar por título o tipo..." value={search} onChange={e=>setSearch(e.target.value)}/></div><EventList events={filtered} onEdit={setEditing} onDelete={remove}/></>;
}

export default function App() { return <BrowserRouter><Navbar/><main className="container py-4"><Routes><Route path="/" element={<EventsPage/>}/><Route path="/participantes" element={<ParticipantManager/>}/></Routes></main><footer className="border-top py-3 text-center text-secondary"><small>Plataforma Web de Gestión de Eventos Universitarios</small></footer></BrowserRouter>; }
