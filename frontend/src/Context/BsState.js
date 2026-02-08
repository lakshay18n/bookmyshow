import BsContext from "./BsContext";
import { useEffect, useState } from "react";

// ✅ API URL - Environment variable se
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080';

const BsState = (props) => {

    const [errorPopup, setErrorPopup] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const [movie, changeMovie] = useState('');
    const [time, changeTime] = useState('');
    const [seat, changeSeats] = useState({
        A1: '',
        A2: '',
        A3: '',
        A4: '',
        A5: '',
    });

    const [lastBookingDetails, setLastBookingDetails] = useState(null);

    const handlePostBooking = async () => {
        // ✅ Updated URL
        const response = await fetch(`${API_URL}/api/booking`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                movie: movie,
                slot: time,
                seat: seat,
            }),
        });

        const data = await response.json();

        setErrorPopup(true)
        setErrorMessage(data.message);


        if (response.status === 200) {
            setLastBookingDetails(data.data);
            changeMovie('');
            changeTime('');

            window.localStorage.clear();
        }
    }

    const handleGetBooking = async () => {
        // ✅ Updated URL
        const response = await fetch(`${API_URL}/api/booking`, {
            method: 'GET',
        });

        const data = await response.json();
        setLastBookingDetails(data.data);
    };

    useEffect(() => {
        const movie = window.localStorage.getItem('movie');
        const slot = window.localStorage.getItem('slot');
        const seat = JSON.parse(window.localStorage.getItem('seat'));
        if (movie) { changeMovie(movie); }
        if (slot) { changeTime(slot); }
        if (seat) { changeSeats(seat); }
    
    }, []);



        return (
            <BsContext.Provider value={{ movie, changeMovie, time, changeTime, seat, changeSeats, lastBookingDetails, setLastBookingDetails ,handleGetBooking,handlePostBooking,errorPopup, setErrorPopup, errorMessage, setErrorMessage }}>
                {props.children}
            </BsContext.Provider>
        );
    };

export default BsState;