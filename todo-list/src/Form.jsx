import {useReducer} from 'react';
import {listReducer} from './listReducer.js';
const Form = (props) => {
    const[task, dispatch] = useReducer([]);
    
    function Add() {
        event.preventDefault();
        dispatch({type:"ADD", task:event.target.task.value, done : false});
    }
    return (
        <form className="todo-form">
            <input type="text" name="task" placeholder="Nouvelle tâche..." required/>
            <button type="submit" onClick = {Add}>Ajouter</button>
        </form>
    );
};
export default Form;