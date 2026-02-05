export const listReducer = (state, action) => {
    if(action.type === "ADD") {
        let newState = state.concat(action.task);
        return {state : newState};
    }
    else if(action.type === "DEL") {
        return {
            
        
        }
    }
    else if(action.type === "CHK") {
        if(action.done === true) {
            return {
                
            }
        }
    }
}