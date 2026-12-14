import {useState} from 'react';
import {createRoot} from 'react-dom/client';
import BookingForm from './BookingForm.jsx';
import Rooms from './Rooms.jsx';
import MyBookings from './MyBookings.jsx';
import {todayIso} from './dates.jsx';
import './styles.css';

const tabs = [['book', 'Đặt phòng'], ['rooms', 'Phòng họp'], ['mine', 'Lịch của tôi']];

function App() {
  const [tab, setTab] = useState('rooms');
  const [date, setDate] = useState(todayIso());
  const [roomId, setRoomId] = useState('1');
  const [formKey, setFormKey] = useState(0);

  const go = (next) => {
    if (next === 'book') setFormKey((k) => k + 1);
    setTab(next);
  };

  return (
    <>
      <header className="nav">
        <strong className="brand">Đặt phòng họp</strong>
        <nav>
          {tabs.map(([key, label]) => (
            <button key={key} className={tab === key ? 'active' : ''} aria-current={tab === key ? 'page' : undefined} onClick={() => go(key)}>
              {label}
            </button>
          ))}
        </nav>
      </header>
      <main>
        {tab === 'book' && (
          <section>
            <h1>Đặt phòng</h1>
            <BookingForm key={formKey} initialRoomId={roomId} initialDate={date} />
          </section>
        )}
        {tab === 'rooms' && (
          <Rooms
            date={date}
            setDate={setDate}
            onBook={(id) => {
              setRoomId(String(id));
              go('book');
            }}
          />
        )}
        {tab === 'mine' && <MyBookings onBook={() => go('book')} />}
      </main>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
