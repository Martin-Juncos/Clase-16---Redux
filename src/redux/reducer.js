import { GET_USERS } from "./actions";

const initialState = {
  users: [],
  usersCopy: [],
};

const reducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_USERS:
      return {
        ...state,
        users: action.payload,
        usersCopy: action.payload,
      };

    default:
      return { ...state };
  }
};

export default reducer;
