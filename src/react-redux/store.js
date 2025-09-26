import { createStore } from "redux";
// import reduce from "../reduce";
import reducer from "./reducer";



const store = createStore(reducer);
export default store;
