const getGreeting = () => {
  const currHour = new Date().getHours();

  if (currHour >= 5 && currHour < 12) return "Good Morning";
  else if (currHour >= 12 && currHour < 17) return "Good Afternoon";
  else if (currHour >= 17 && currHour < 21) return "Good Evening";
  else return "Good Night";
};

export default getGreeting;
