import {useEffect, useState} from 'react';
import {DateInput} from './dates.jsx';

export default function Rooms({date, setDate, onBook}) {
  const [rooms, setRooms] = useState([]);
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    fetch('/api/rooms').then((response) => response.json()).then(setRooms);
  }, []);

  useEffect(() => {
    let current = true;
    fetch(`/api/bookings?date=${date}`)
      .then((response) => response.json())
      .then((data) => current && setBookings(data));
    return () => {
      current = false;
    };
  }, [date]);

  return (
    <section>
      <h1>Phòng họp</h1>
      <DateInput value={date} onChange={setDate} box />
      <div className="cards">
        {rooms.map((room) => {
          const slots = bookings.filter((b) => b.roomId === room.id);
          return (
            <article className="card" key={room.id}>
              <h2>{room.name}</h2>
              <p>Sức chứa: {room.capacity} người</p>
              {slots.length === 0 ? (
                <p>Còn trống cả ngày</p>
              ) : (
                slots.map((b) => <p key={b.id}>{b.startTime}–{b.endTime} đã đặt</p>)
              )}
              <button className="primary" onClick={() => onBook(room.id)}>Đặt phòng này</button>
            </article>
          );
        })}
      </div>
    </section>
  );
}
