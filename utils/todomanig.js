import { nanoid } from 'nanoid'
import input from 'analiza-sync' 




export function getName(){
    const name = input('enter your name')
    return name
}
export function getMesseg(){
    const messeg = input('enter your messeg')
    return messeg
}


export function createTodo(status="new"){
    let name = getName()
    let messeg = getMesseg()
    const todoObj = {

        name,
        id : nanoid(),
        date : new Date().toLocaleDateString(),
        messeg,
        status 

}
return todoObj
}

// console.log(createTodo())

export const dbarr = []

export function insertTodb(dbarr,todoobj){
    dbarr.push(todoobj)
}

export function searchByName(dbarr){
    let name = input("name of obj")
    for(let i = 0;i<dbarr.length;i++){
        if(dbarr[i].name == name){
            return dbarr[i]
        }
    }
    return "not fond"
}

export function apdetTodo(dbarr){
    let obj = searchByName(dbarr)
    console.log("if you wont to update status pres 1 else 0")
    let ch = input("ente your ch")
    if(ch == 1){
        console.log("1=new 2=in-progres 3=complited")
        ch = input("ente your ch")
        if(ch == 1){
            obj.status = "new"
        }
        if(ch == 2){
            obj.status = "in-progres"
        }
        if(ch == 3){
            obj.status = "complited"
        }
    }
    console.log("if you wont to update messig pres 1 else 0")
    let chm = input("ente your chm")
    if(chm == 1){
        obj.messeg = input("enter your messig")
    }
}

// console.log(createTodo())
// insertTodb(dbarr,createTodo())
// console.log(createTodo())
// insertTodb(dbarr,createTodo())
// apdetTodo(dbarr)
// console.log(dbarr)

