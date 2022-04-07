import moment from "../../node_modules/moment";
const dateFormat = (date) => {
  return moment(date).format("MMM Do, YYYY");
};
export default dateFormat;
