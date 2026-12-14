import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import App from '../App';
import * as api from '../services/api';

jest.mock('../services/api');
const sample = [{ id: '1', title: 'Feria de Ciencia', type: 'Académico', date: '2026-12-20', location: 'Auditorio', description: 'Muestra anual' }];
beforeEach(() => { jest.clearAllMocks(); api.getEvents.mockResolvedValue(sample); api.getParticipants.mockResolvedValue([]); });

test('muestra los enlaces principales de navegación', async () => {
  render(<App/>);
  expect(screen.getByRole('link', { name: /gestión de eventos/i })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /participantes e inscripciones/i })).toBeInTheDocument();
  await screen.findByText('Feria de Ciencia');
});

test('permite buscar eventos por título', async () => {
  render(<App/>);
  await screen.findByText('Feria de Ciencia');
  fireEvent.change(screen.getByRole('textbox', { name: /buscar eventos/i }), { target: { value: 'Taller' } });
  expect(screen.getByText(/no hay eventos que coincidan/i)).toBeInTheDocument();
});

test('envía el formulario para crear un evento', async () => {
  api.createEvent.mockResolvedValue({ id: '2' });
  render(<App/>);
  await screen.findByText('Feria de Ciencia');
  fireEvent.change(screen.getByLabelText('Título'), { target: { value: 'Congreso de Tecnología' } });
  fireEvent.change(screen.getByLabelText('Fecha'), { target: { value: '2026-12-28' } });
  fireEvent.change(screen.getByLabelText('Lugar'), { target: { value: 'Campus' } });
  fireEvent.click(screen.getByRole('button', { name: 'Crear evento' }));
  await waitFor(() => expect(api.createEvent).toHaveBeenCalledWith(expect.objectContaining({ title: 'Congreso de Tecnología', location: 'Campus' })));
});
