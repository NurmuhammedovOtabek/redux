import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { createReys } from '../../reducers/reysSlice';
import { useAddFlightMutation, useGetFlightsQuery } from '../../services/api';
import { data } from 'react-router-dom';

function Reys(props) {
      const [addFlight]= useAddFlightMutation()
      const { data: flightData, isLoading, error } = useGetFlightsQuery();

      const dispatch = useDispatch()

       const [flightObj, setFlightObj] = useState({
         flightNumber: "",
         companyName: "",
         departureTime: "",
         arrivalTime: "",
       });

       const handleChange = (e) => {
         setFlightObj({
           ...flightObj,
           [e.target.name]: e.target.value,
         });
       };

        const handleSubmit = (e) => {
          e.preventDefault();

          addFlight({
            ...flightObj,
            departureTime:new Date(flightObj.departureTime).toISOString(),
            arrivalTime: new Date(flightObj.arrivalTime).toISOString(),
          }).then((res) => {
            console.log(res);
          });
        };

      // const reys = useSelector((state) => {
      //   return state.reys.reys;
      // });

    // const create = (e)=>{
    // e.preventDefault();
    //     dispatch(
    //       createReys({
    //         id: Date.now(),
    //         flightNum: e.target.num.value,
    //         departureTime: e.target.dTime.value,
    //         arrivalTime: e.target.aTime.value,
    //         flightCompany: e.target.company.value,
    //       })
    //     );
    // }
    return (
      <div>
        <form onSubmit={handleSubmit} className="flex gap-8 justify-center ">
          <input
            className="p-2 rounded-4xl border border-[rgb(14, 13, 13)]"
            type="text"
            placeholder="Flight num"
            name="flightNumber"
            onInput={handleChange}
          />
          <input
            className="p-2 rounded-4xl border border-[rgb(14, 13, 13)]"
            type="datetime-local"
            placeholder="departureTime"
            name="departureTime"
            onInput={handleChange}
          />
          <input
            className="p-2 rounded-4xl border border-[rgb(14, 13, 13)]"
            type="datetime-local"
            placeholder="arrivalTime"
            name="arrivalTime"
            onInput={handleChange}
          />
          <input
            className="p-2 rounded-4xl border border-[rgb(14, 13, 13)]"
            type="text"
            placeholder="flightCompany"
            name="companyName"
            onInput={handleChange}
          />
          <button
            className="p-2.5 rounded-4xl cursor-pointer border "
            type="submit"
          >
            Create
          </button>
        </form>
        <div className="userWrapper">
          {flightData?.map((u) => {
            return (
              <div className="userData" key={u.id}>
                <h3>{u.flightNumber}</h3> <p>{u.departureTime}</p>
                <p>{u.arrivalTime}</p>
                <p>{u.companyName}</p>
              </div>
            );
          })}
        </div>
      </div>
    );
}

export default Reys;