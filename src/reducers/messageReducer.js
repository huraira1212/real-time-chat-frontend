export const messageReducer = (state, action) => {
  switch (action.type) {
    case "ADD_MESSAGE":
      return [...state, action.payload];

    case "CLEAR_CHAT":
      return [];

    default:
      return state;
  }
};
