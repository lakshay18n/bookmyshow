import React from 'react'
import '../css/SeatInput.css' // Assuming you have a CSS file for styling

const SeatsInputs = ({ key, text ,seat,changeSeats}) => {

  const change_seats = (e) => {
    changeSeats({ ...seat, [e.target.name]: Number(e.target.value )});
    window.localStorage.setItem('seat', JSON.stringify({ ...seat, [e.target.name]: Number(e.target.value) }));
    // console.log(seat);
  }
  return (
    <div className='form-check-label'>
      <span className='text'>{text}</span>
      <input type='number' className='seat-input' placeholder='0' max="30" min="0" name={text} onChange={change_seats} value={seat[text]}/>

    </div>
  )
}

export default SeatsInputs