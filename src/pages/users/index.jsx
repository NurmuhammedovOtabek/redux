import { useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  deletUser,
  setFlight,
  setUser,
  updateUser,
} from "../../reducers/userSlice";
import { useAddUserMutation, useBulkUpdateUserMutation, useGetFlightsQuery, useGetUserQuery } from "../../services/api";

function Users(props) {
  const [selectedIds, setSelectedIds] = useState([]);

  const [addUser] = useAddUserMutation()
  const [bulkUpdate] = useBulkUpdateUserMutation();
  const { data: userData, isLoading, error} = useGetUserQuery()
  const { data: flightData, isLoading:loading, error: err } = useGetFlightsQuery();
  

  const [userObj, setUserObj] = useState({
    name: "",
    country: "",
    age: "",
    flightId: null,
  });

  const handleChange = (e) => {
    setUserObj({
      ...userObj,
      [e.target.name]: e.target.value,
    });
  };
  

  const user = useSelector((state) => {
    return state.user.user;
  });
  const reys = useSelector((state) => {
    return state.reys.reys;
  });
  const dispatch = useDispatch();

  // const handleEdit = (user) => {
  //   setEditId(user.id);
  //   setName(user.name);
  //   setAge(user.age);
  // };

  // const delet = (id) => {
  //   dispatch(deletUser(id));
  // };

  const create = (e) => {
    e.preventDefault();
    
    addUser({
      ...userObj,
      age: Number(userObj.age)
    }).then((res) => {
      console.log(res);
    })
    
  };

  const setCheckbox = (e, id) => {
    e.target.checked
      ? setSelectedIds([...selectedIds, id])
      : setSelectedIds([...selectedIds.filter((a) => a !== id)]);
  };

  const setSelectedFligth = (e) => {
    bulkUpdate({ userIds: selectedIds, flightId: e }).then((res)=>{
      console.log(res);
      
    })
    // for (let i = 0; i < selectedIds.length; i++) {
    //   dispatch(setFlight({ userIds: selectedIds[i], flightId: e }));
    // }
    setSelectedIds([])
  };

  return (
    <>
      <form onSubmit={create} className="inputWrapper">
        <input
          type="text"
          placeholder="name"
          name="name"
          onInput={handleChange}
        />
        <input
          type="number"
          placeholder="age"
          name="age"
          onInput={handleChange}
        />
        <input
          type="text"
          name="country"
          placeholder="country"
          onInput={handleChange}
        />
        <input
          type="text"
          name="flightId"
          placeholder="fligthId"
          onInput={handleChange}
        />
        <button type="submit">set</button>
      </form>

      {selectedIds.length > 0 && (
        <div className="flex justify-center items-center gap-5 mt-9">
          {flightData.map((r) => {
            return (
              <button
                className="border px-2 py-1 rounded"
                onClick={() => setSelectedFligth(r.id)}
              >
                {r.flightNumber}
              </button>
            );
          })}
        </div>
      )}

      <div className="userWrapper">
        {userData?.map((u) => {
          return (
            <div className="userData" key={u.id}>
              <input
                type="checkbox"
                className=" w-5 h-5 border-2 checked:bg-blue-600 cursor-pointer"
                checked={selectedIds.includes(u.id)}
                onChange={(e) => {
                  setCheckbox(e, u.id);
                }}
              />
              <h3>{u.name}</h3> <p>{u.age}</p>
              <p>{u.country}</p>
              <p>{u.flight.flightNumber}</p>
            </div>
          );
        })}
      </div>
    </>
  );
}

export default Users;
