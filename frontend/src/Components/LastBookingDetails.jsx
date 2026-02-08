import React, { useEffect } from 'react'
import { seat } from './data.js'
import '../css/LastBookingDetails.css'
import { useContext } from 'react'
import BsContext from '../Context/BsContext.js'

const LastBookingDetails = () => {

  const context = useContext(BsContext)
  const { lastBookingDetails, handleGetBooking } = context
  useEffect(() => {
    handleGetBooking()

  }, [handleGetBooking])


  return (
    <div className='last-booking-details-container-main'>
      <h2 className='last-booking-details-header'>last booking details</h2>

      {
        lastBookingDetails ? (
          <>
            <div className="seats-container">
              <p className='seats-header'>seats</p>
              <ul className="seats">
                {seat.map((seat, index) => (
                  <li className='seat-value' key={index} >
                    {seat} : {Number(lastBookingDetails.seat[seat])}
                  </li>
                ))}
              </ul>
            </div>
            <p className='slot' style={{ textAlign: "left" }}>slot : <span>{lastBookingDetails.slot}</span> </p>
            <p className='movie'> Movie :<span>{lastBookingDetails.movie}</span></p>
          </>
        ) : (
          <p className='no_previous'>No Previous Booking</p>
        )
      }

    </div>
  )
}

export default LastBookingDetails