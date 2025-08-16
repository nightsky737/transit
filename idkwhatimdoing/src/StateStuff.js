import {createRef, useState} from 'react'; // can also do import from './filename.js'
// import {StyleSheet, Button, View, Text, Alert} from 'react-native';

/*
state
so react does this weird streamlit ahh thing called rendering the stuff for every render
changes to local vars wont trigger a re-render of the data

useState hook wil make it retain data between renders and force the thing to trigger a render.

states are stored pretty sepately. 

*/
const root = createRoot(document.getElementById('root')) // creates root and we can now manually
root.render(<Image />)
//it then renders all ur stuff. Pure functions. Again.
//and then react modifies the DOM based on ur changes. 
//the state variables are only modified after the new render in the new snapshot, so not evne using time helps.
// ** Mutability and states: arrays in states should be read-only. Update w/ a new array.
//easiest way to remove an item is by filtering it out, using map, etc.
//or just copy the dang thing
//or use Immer to keep using mutator methods but it takes care of it under th ehood.

export function Incrementer(){
    // declare state variables   
    let [idx, skibidi] = useState(0) // 0 is default stuff. #UseState will give the array every time thing renders.
    //ok so we can call this stuff whatever we want.
    //returns the variable (access) and a setter fxn.

    //call anotehr useState to get another state variable.
    //this stuff should only be called at the top level. it works by assigning the variables to whatever was called first.  
    function increment(){
        skibidi(idx + 1);
    }
    function increment(){
        skibidi(idx + 1);
    }
    return(
        <>
        <button 
        onClick = {increment}> incrementation </button>
            <button 
        onClick = {increment3}> incrementation by 3</button>
        {idx}
        </>
    )
}
