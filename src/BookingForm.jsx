import {useEffect, useState} from 'react';
import {DateInput, todayIso} from './dates.jsx';

export default function BookingForm({initialRoomId = '1', initialDate}) {
  const [rooms, setRooms] = useState([]);
  const [form, setForm] = useState({
    roomId: String(initialRoomId),
    title: '',
    date: initialDate || todayIso(),
    startTime: '09:00',
    endTime: '10:00',
  });
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetch('/api/rooms').then((response) => response.json()).then(setRooms);
  }, []);

  const field = (name) => ({value: form[name], onChange: (event) => setForm({...form, [name]: event.target.value})});

  const submit = async (event) => {
    event.preventDefault();
    const response = await fetch('/api/bookings', {method: 'POST', body: JSON.stringify(form)});
    const result = await response.json();
    setMessage(response.ok ? 'Đã đặt phòng' : result.error);
  };

  return (
    <form onSubmit={submit} className="card form">
      <label>Phòng <select {...field('roomId')}>{rooms.map((room) => <option key={room.id} value={room.id}>{room.name}</option>)}</select></label>
      <label>Nội dung <input {...field('title')} /></label>
      <DateInput value={form.date} onChange={(date) => setForm((f) => ({...f, date}))} />
      <label>Từ <input type="time" {...field('startTime')} /></label>
      <label>Đến <input type="time" {...field('endTime')} /></label>
      <button className="primary">Đặt phòng</button>
      <p>{message}</p>
    </form>
  );
}
