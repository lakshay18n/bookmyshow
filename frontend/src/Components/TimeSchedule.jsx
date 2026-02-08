import React from 'react'
import { useContext } from 'react'
import BsContext from '../Context/BsContext.js'
import { slots } from './data.js'
import RadioComponent from './RadioComponent'
import '../css/TimeSchedule.css' // Assuming you have a CSS file for styling

const TimeSchedule = () => {
  const context = useContext(BsContext);

  const { time, changeTime } = context;

  const handleChangeItem = (val) => {
    changeTime(val);
    window.localStorage.setItem('slot', val);
  }

  return (
    <div className=''>
      <h1 className='TS_heading'>select a schedule</h1>
      <div className="TS_main_container">
        {slots.map((el, index) => {
          return (
            <RadioComponent text={el} key={index} data={time} changeSelection={handleChangeItem} />
          )
        })}
      </div>
    </div>
  )
}

export default TimeSchedule