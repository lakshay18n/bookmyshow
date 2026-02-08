import React, { useContext } from 'react'
import SelectMovie from '../Components/SelectMovie'
import '../css/Home.css'
import LastBookingDetails from '../Components/LastBookingDetails'
import TimeSchedule from '../Components/TimeSchedule'
import SelectSeats from '../Components/SelectSeats'
import BsContext from '../Context/BsContext'


const Home = () => {
  const context = useContext(BsContext)
  const { movie, time, seat, handleGetBooking, handlePostBooking, setErrorPopup, setErrorMessage } = context;


  const handleBookNow = () => {

    if (!movie) {
      setErrorPopup(true);
      setErrorMessage('Please select a movie');
    } else {
      handlePostBooking()
    }
  }

  return (
    <div className='container'>

      <div className="wrapper">
        <div className="select_movie_componet">
          <SelectMovie />
        </div>

        <div className="last-booking-details-container">
          <LastBookingDetails />

        </div>
      </div>


      <div className="time_seats_container">
        <TimeSchedule />
        <SelectSeats />
        <button className='BN-btn' onClick={() => {
          handleBookNow();
        }}>Book Now</button>
      </div>



    </div>
  )
}

export default Home