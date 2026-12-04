//Hooks routes
import { combineReducers } from "redux";
import auth from "./auth";
import products from "./products";
import loader from "./loader";
import role from "./roles";

const rootReducer = combineReducers({
  auth,
  products,
  loader,
  role,
});

export default rootReducer;
