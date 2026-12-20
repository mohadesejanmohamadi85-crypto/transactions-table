function reducer(state, action) {
  switch (action.type) {
    case 'ADD-TRANSACTION':
      return [...state, action.payload];
    case 'DELETE-TRANSACTION':
      return state.filter((item) => item.id !== action.payload);
    case 'EDIT-TRANSACTION':
      return;
    default:
      return state;
  }
}
export default reducer;
