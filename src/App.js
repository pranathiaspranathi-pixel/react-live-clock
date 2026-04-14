import React,{useState, useEffect} from "react";
function app() {
  //time -> state variable to hold the current time
  //setTIme -> function to update the time state variable
  //usesState(new date()) initializes the time state variable with
  //the current date and time
  const [time,setTime] = useState(new Date());
  //useEffect is a react hook that allows you to perform side
  //effects in function components.
  //in this case,it set up an interval to update the time
  //every second.
  useEffect(() => {
    const timerID = setInterval(() => {
      setTime(new Date());
    }, 1000);
    //cleanup function to clear the interval when the component
    //unmounts
    //[]as the second argument to useEffect means that this effect
    //will only run once when the component mounts and will not run
    //on subsequent re-renders.
    return() => clearInterval(timerID);
  }, []);
  return (
    <div className="app">
      <h1>Live clock</h1>
      <p>{time.toLocaleTimeString()}</p>
    </div>
  );
}
export default App;
