import React from 'react'
import { movieList } from './data.js' // Assuming movieList is exported from data.js
import RadioComponent from './RadioComponent'
import '../css/SelectMovie.css' // Assuming you have a CSS file for styling
import BsContext from '../Context/BsContext.js'
import { useContext } from 'react';

const SelectMovie = () => {
  const context = useContext(BsContext);

  const{movie,changeMovie} = context;

  const handleChangeMovie = (val) => {
    changeMovie(val);
    window.localStorage.setItem('movie', val);
  }
  return (
    <div>
      <h1 className='SM_heading'>Select Movie</h1>
      <div className="SM_main_container">
        {movieList.map((el, index) => {
          return (
            <RadioComponent text={el} key={index} data={movie} changeSelection={handleChangeMovie} />
          )
        })}
      </div>
    </div>
  );
}

export default SelectMovie