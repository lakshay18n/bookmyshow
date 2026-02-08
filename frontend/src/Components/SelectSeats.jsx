import React from 'react'
import { useContext } from 'react'
import BsContext from '../Context/BsContext.js'
import '../css/SelectSeats.css' // Assuming you have a CSS file for styling
import {seat} from './data.js' // Importing the seats data
import SeatInputs from './SeatInputs' // Assuming you have a SeatInputs component

const SelectSeats = () => {

  const context = useContext(BsContext);
  const { Seat, changeSeats } = context;

  return (
    <div className='SS_wrapper'>
      <h1 className='SS_heading'>Select Seats</h1>
      <div className="SS_main_container">
        {seat.map((el, index) => {
          return (
            <SeatInputs key={index} text={el} seat={seat} changeSeats={changeSeats} />
          )
        } )}
      </div>

    </div>
  )
}

export default SelectSeats