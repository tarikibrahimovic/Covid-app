import "./App.css";
import axios from "axios";
import { useEffect, useState } from "react";
function App() {
  const [data, setData] = useState([]);

  const options = {
    method: "GET",
    url: "https://worldometer-covid-19.p.rapidapi.com/GetCovidStats",
    params: { countrycode: "us", date: "Aug 15, 2021" },
    headers: {
      "X-RapidAPI-Key": "YOUR_RAPIDAPI_KEY",
      "X-RapidAPI-Host": "worldometer-covid-19.p.rapidapi.com",
    },
  };

  const getData = () => {
    axios
      .request(options)
      .then(function (response) {
        setData(response.data);
        console.log(response.data);
      })
      .catch(function (error) {
        console.error(error);
      });
  };

  useEffect(() => {
    getData();
  }, []);
  return <div className="App"></div>;
}

export default App;
