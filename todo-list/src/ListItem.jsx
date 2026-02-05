import {useReducer} from 'react';
const ListItem = (props) => {
    const[task, dispatch] = useReducer([]);
    return (
        <>
            <input type="checkbox" id="task"/>
            <label htmlFor="task" className="task-text">{props.task}</label>
            <button className="delete-btn">&times;</button>
        </>
    )
}
export default ListItem;