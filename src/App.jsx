import { useEffect, useState } from "react";
import { GuestListAll, GuestDetail } from "./guestlist";

export default function App() {
  const [guestId, setGuestId] = useState(null);
  
  return (
    <>
    <h1 onClick={()=>window.open("https://youtu.be/dQw4w9WgXcQ?si=1deqwQXLe8xdRlqI")}>Guest List</h1>
    <GuestList setGuestId = {setGuestId}/>
    <GuestDetails guestId = {guestId}
                  setGuestId={setGuestId}
    />
    </>
  );
}

function GuestList({setGuestId}){
  const [guests, setGuests] = useState([]);

  useEffect(() =>{
    const syncGuests = async () => {
      const data = await GuestListAll();
      setGuests(data);
    }
    syncGuests();
  },[])

  return (
    <table className="guest-list">
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
        </tr>
      </thead>
      <tbody>
      {guests.map((guest)=>(
        <tr className="guest" key={guest.id} onClick={()=>setGuestId(guest.id)}>
          <td>{guest.name}</td>
          <td>{guest.email}</td>
        </tr>
      ))}
      </tbody>
    </table>
  );
}

function GuestDetails({guestId, setGuestId}){
  const [singleGuest, setSingleGuest] = useState(null);

  useEffect(()=>{
    const syncSingleGuest = async () => {
      if(!guestId){
        return; 
      }
      const data = await GuestDetail(guestId);
      setSingleGuest(data);
    }
    syncSingleGuest();
  }, [guestId])

  if(!singleGuest){
    return <p>Select a guest to learn more about them!</p>;
  }
  return(
    <section className="guest-detail">
      <h2>{singleGuest.name}</h2>
      <h3>{singleGuest.job}</h3>
      <p><strong>Bio: </strong>{singleGuest.bio}</p>
      <p><b>Contact Info:</b> <br/><b>Email:</b> {singleGuest.email} <br/><b>Phone: </b>{singleGuest.phone}</p>
      <button onClick={()=>{setSingleGuest(null); setGuestId(null); }}>Clear Selection</button>
    </section>
  );
}