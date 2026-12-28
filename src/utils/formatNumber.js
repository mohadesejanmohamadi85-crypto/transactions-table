/*قالب بندی اعداد*/
export const formatNumber = (value) => {
  if (value >= 1000000000000000) {
    return ` ${(value / 1000000000000000).toLocaleString("fa-IR")}کوادریلیون`
  }
  if (value >= 1000000000000) {
    return ` ${(value / 1000000000000).toLocaleString("fa-IR")} تریلیون`;
  }
  if(value>=1000000000){
    return ` ${(value / 1000000000).toLocaleString("fa-IR")} میلیار `;
  }
  if (value >= 1000000) {
    return `  ${(value / 1000000).toLocaleString("fa-IR")}میلیون`;
  }
  if (value >= 1000) {
    return ` ${(value / 1000).toLocaleString("fa-IR")}هزار`;
  }
  return value.toLocaleString('fa-IR');
};