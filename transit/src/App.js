import logo from './logo.svg';
import './App.css';
import { useEffect, useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
  Polyline,
} from  "react-leaflet";
import "leaflet/dist/leaflet.css";


function Map({stopData, routeData}){
  return(
  <div style={{ height: "100vh", width: "100%" }}>
  <MapContainer
      center={[40.7, -74]}
      zoom={13}
      scrollWheelZoom={false}
      style={{ height: "100%", width: "100%" }} // map fills the thing we stuck it in 100%
    >
  <TileLayer
    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
    attribution='&copy; OpenStreetMap contributors' //this is how we get the map tiling on everything.
    />  
    {
      routeData.map(route =>  
      {
        // console.log("route", routeData);
        return <Polyline key = {route.name_id} color ={route.color} weight = {4} positions = {route.shapes} />
      }
      )
    }
    

  </MapContainer>
  </div>)
}
function Train(){
//renders a train line (for nearby stops) i guess"
}
function Stop({stopData}){
  //renders the stops of a train line
  return (
    <div>
      
    </div>

  )
}

function RoutesNearMe({stopData, routeData, desiredLocation, mode}) {  
  /*
  Keep track of what state it is in (rail_line or home/list of nearest)
  list of nearest: Needs to have a list of lines rendered; each stop can be a thing
  Line: Needs to have a list of the next stops rendered. 
  Both needs current stop and one can be like current stop :Nearby and the other will jsut give options from current stop onwards.
  Also have direction, so maybe A_Bx or A_BK 
  Ideally also have a switch direction button on each list of lines and on the list of stops 

  modes: nearMe, 
   */
  let nearestStops = stopData // temporary no sorting yet.
  if (mode === "nearMe"){
  return (
    <>
    {
    nearestStops.map(stop =>  
      {
        console.log("loigging stop" , stop);
      return <div style={{flex: "0 0 75%", background: "darkblue"}}>{stop.name}</div>
      }
      )
    }
    </>
  )}else{
  return (
    <p>idk</p>
  )
  }
}

export default function App() {  
  const [stopData,setStopData ]= useState([])
  const [routeData,setRouteData ]= useState([])

  useEffect(() => {
        fetch("/stops.json").then(res => res.json()).then(res => setStopData(res));
        fetch("/routes.json").then(res => res.json()).then(res => setRouteData(res));
  }, []); //can put stuff in the array that will make it rerun when the stuff in that arr changes 

  let userLocation = ""
  if (navigator.geolocation){
      navigator.geolocation.getCurrentPosition(success, error); //success and error are 2 fxns tbhat run when attempt for geolocation goes 
    }

  function success(position){
    userLocation = {"lat" : position.coords.latitude, "lng" : position.coords.longitude}
// console.log(position.coords.latitude)
  }
  function error(){
    userLocation = {"lat" : 40.7, "lng" : -74}
    console.alert("Location unable to be found")
  }

  //the flex: determeines what size it is.
  return (
    <div style = {{backgroundColor: "black"} /*mad ugly but fix later */}>
    <div style = {{display: "flex", gap: "5px"}}>
    <div style = {{flex: 75, background: "darkblue", padding: "10px"}}>  
      <Map 
      stopData = {stopData}
      routeData = {routeData}
      />
      
      </div> 
    <div style = {{flex: 25, background: "darkblue", padding: "10px", width:"25%"}}>
    <RoutesNearMe 
    stopData={stopData} 
    routeData={routeData} 
    desiredLocation={userLocation}
     mode = "nearMe" />
    </div>
    </div>
    </div>
  );
} 

