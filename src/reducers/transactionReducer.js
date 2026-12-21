function reducer(state, action) {
  switch (action.type) {
    case 'ADD-TRANSACTION':
      return [...state, action.payload];
    case 'DELETE-TRANSACTION':
      return state.filter((item) => item.id !== action.payload);
    case 'EDIT-TRANSACTION':
      return state.map((item) => {
        if (item.id === action.payload.id) {
          return { id: action.payload.id, date: action.payload.date, amount: action.payload.amount, type: action.payload.type, description: action.payload.description };
        }
        return item;
      });
    default:
      return state;
  }
}
export default reducer;
