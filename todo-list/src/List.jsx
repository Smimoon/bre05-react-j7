import ListItem from './ListItem.jsx';

const List = (props) => {
    return (
    <ul className="todo-list">
        <li className="todo-item"><ListItem/></li>
        <li className="todo-item"><ListItem/></li>
        <li className="todo-item"><ListItem/></li>
    </ul>
    )
}

export default List