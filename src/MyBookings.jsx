import {useEffect, useState} from 'react';
import {formatDate} from './dates.jsx';

export default function MyBookings({onBook}) {
  const [bookings, setBookings] = useState(null);
  const [confirming, setConfirming] = useState(null);

  const load = () => fetch('/api/my-bookings').then((response) => response.json()).then(setBookings);

  useEffect(() => {
    load();
  }, []);

  const cancel = async (id) => {
    await fetch(`/api/bookings/${id}/cancel`, {method: 'POST'});
    setConfirming(null);
    load();
  };

  if (!bookings) return <section><h1>Lịch của tôi</h1></section>;

  return (
    <section>
      <h1>Lịch của tôi</h1>
      {bookings.length === 0 ? (
        <div className="card empty">
          <p>Bạn chưa có lịch đặt phòng nào.</p>
          <button className="primary" onClick={onBook}>Đặt phòng</button>
        </div>
      ) : (
        <div className="cards">
          {bookings.map((b) => {
            const cancelled = b.status === 'cancelled';
            return (
              <article className="card" key={b.id}>
                <h2>{b.title}</h2>
                <p>{b.roomName}</p>
                <p>{formatDate(b.date)} · {b.startTime}–{b.endTime}</p>
                <div className="status-row">
                  <span className={`badge ${cancelled ? 'cancelled' : 'booked'}`}>
                    {cancelled ? 'Đã hủy' : 'Đã đặt'}
                  </span>
                </div>
                {!cancelled && (
                  confirming === b.id ? (
                    <div className="actions">
                      <button className="primary" onClick={() => cancel(b.id)}>Chắc chắn hủy</button>
                      <button className="outline" onClick={() => setConfirming(null)}>Giữ lại</button>
                    </div>
                  ) : (
                    <button className="outline" onClick={() => setConfirming(b.id)}>Hủy lịch</button>
                  )
                )}
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
