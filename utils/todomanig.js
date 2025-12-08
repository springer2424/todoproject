import { nanoid } from 'nanoid'

export function createTodo(name,messeg,status){
    const todoObj = {

        name,
        id : nanoid(),
        date : new Date().toLocaleDateString(),
        messeg,
        status 

}
return todoObj
}
// console.log(createTodo("jjdd","todo","new"))