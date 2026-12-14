import { useEffect, useState } from 'react';

const empty = { title: '', type: 'Académico', date: '', location: '', description: '' };
export default function EventForm({ initialEvent, onSave, onCancel }) {
  const [form, setForm] = useState(empty);
  useEffect(() => setForm(initialEvent || empty), [initialEvent]);
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async (e) => { e.preventDefault(); await onSave(form); setForm(empty); };
  return <form className="card card-body shadow-sm mb-4" onSubmit={submit}>
    <h2 className="h5 mb-3">{initialEvent ? 'Editar evento' : 'Registrar evento'}</h2>
    <div className="row g-3">
      <div className="col-md-6"><label className="form-label" htmlFor="title">Título</label><input id="title" className="form-control" name="title" value={form.title} onChange={change} required /></div>
      <div className="col-md-6"><label className="form-label" htmlFor="type">Tipo</label><select id="type" className="form-select" name="type" value={form.type} onChange={change}><option>Académico</option><option>Taller</option><option>Cultural</option><option>Deportivo</option></select></div>
      <div className="col-md-6"><label className="form-label" htmlFor="date">Fecha</label><input id="date" type="date" className="form-control" name="date" value={form.date} onChange={change} required /></div>
      <div className="col-md-6"><label className="form-label" htmlFor="location">Lugar</label><input id="location" className="form-control" name="location" value={form.location} onChange={change} required /></div>
      <div className="col-12"><label className="form-label" htmlFor="description">Descripción</label><textarea id="description" className="form-control" rows="2" name="description" value={form.description} onChange={change} /></div>
    </div>
    <div className="mt-3 d-flex gap-2"><button className="btn btn-primary" type="submit">{initialEvent ? 'Guardar cambios' : 'Crear evento'}</button>{initialEvent && <button className="btn btn-outline-secondary" type="button" onClick={onCancel}>Cancelar</button>}</div>
  </form>;
}
