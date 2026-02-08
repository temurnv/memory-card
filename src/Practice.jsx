import { useEffect, useState } from "react";

const Practice = () => {
  const [counter, setCounter] = useState(0);
  useEffect(() => {
    const id = setInterval(() => {
      setCounter(count => count + 1);
    }, 1000);
  
    return () => clearInterval(id);
}, []);
  return <p>{counter} seconds have passed</p>;
};

export default Practice;
