import { useDispatch, useSelector } from "react-redux";
import { minus } from "./slices/counterSlice";

const Minus = () => {
  const dispatch = useDispatch();
const count = useSelector((state) => state.counter.value)
   const minusClick = () => {
      dispatch(minus())
    }
  

  return (
    <button onClick={minusClick}>
      Decrement
    </button>
  );
};

export default Minus;
