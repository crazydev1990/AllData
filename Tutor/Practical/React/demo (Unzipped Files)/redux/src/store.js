import { createStore } from "redux";
import combine from "./reducers/combine";

const store = createStore(combine, window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__())

export default store