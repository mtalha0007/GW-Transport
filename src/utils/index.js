import moment from "moment";

let debounceTimer;
export const Debounce = (func, delay = 500) => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(func, delay);
  };
  

 export const formatMinutesToTime = (minutesStr) => {
    const totalMinutes = parseInt(parseFloat(minutesStr), 10);
    return moment().startOf("day").add(totalMinutes, "minutes").format("hh:mm A");
};

export const formatTimeToMinutes = (timeStr) => {
  const time = moment(timeStr, ["hh:mm A"]);
  return time.hours() * 60 + time.minutes();
};