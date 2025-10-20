import React, { createContext } from "react";

export const TodoContext = createContext()

const TodoContextProvider = (props) => {




const value = {
   
}

return (
    <TodoContext.Provider value={value}>
        {props.children}
    </TodoContext.Provider>
)
}

export default TodoContextProvider