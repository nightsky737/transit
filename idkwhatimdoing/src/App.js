import {useState} from 'react'; // can also do import from './filename.js'
import {Incrementer} from './StateStuff.js'; // can also do import from './filename.js'

export function Profile() { //needs to start with capital letter
  return (
    <img
      src="https://i.imgur.com/MK3eW3Am.jpg"
      alt="Katherine Johnson"
    /> //can also only return a single div or <> </> (ie if I want to put some text, I have to put it in a div)
  )
}
function Idk({imginfo, name}){ //stuff is passed in this format (dict like)
return(// the classname has to be camelCase
  <>
  <p>i am {name} here is my picture</p>
  <img
  className = "i dont know what to put here" 
  src = {imginfo.source} //this name and the ones u pass in have to match.
  width = {imginfo.size}
  height = {imginfo.size}

  />
  </>
)
}

function ListStation({stations}){ //dont forget the {} around the variable names. 
  const listItems = stations.map(station => <li key={station.id}>{station.name}</li>) //according to tutorial this is a node but idfk
  //its ALWAYS .something ffs. 
  // console.log(listItems)
  //theres also a filter function
  return (
    <ul>{listItems}</ul> //listItems is array of jsx nodes so should be rederable.
  )    
}


export function WhoKnows(){ //only one default fxn
  const stations = ["Norwood", "bedford park", "kingsbridge"] // gonna use the D line
  const fixedstations = []
  for (let i = 0; i < stations.length; i++){
    fixedstations[i] = {name: stations[i], id: i}
  }

  
  return ( 
    <>
    <ListStation 
    stations = {fixedstations} 
    />
    <Idk
    imginfo = {{source : 'https://i.imgur.com/MK3eW3Am.jpg', width: 100}} //can send in a dict inside a dict.
    name = "Katherine Johnson i think?"
    />
    </>

  )
}


//interactivity
export default function StateStuff(){
  return (
    <>
    <Incrementer/>
    </>

  )
    
}

