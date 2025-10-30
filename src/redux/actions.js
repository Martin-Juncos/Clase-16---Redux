import axios from "axios";

export const GET_USERS = "GET_USERS";

const API_URL = "https://jsonplaceholder.typicode.com/users";

export const getUsers = () => {
  return async (dispatch) => {
    const users = (await axios(API_URL)).data;
    dispatch({ type: GET_USERS, payload: users });
  };
};
