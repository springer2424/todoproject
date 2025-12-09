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
    throw new Error("name not faund!")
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



export function deleteById(dbarr){
    let id = input("enter id you wont to delete")
    for(let i = 0;i<dbarr.length;i++){
        if(dbarr[i].id === id){
            dbarr.splice(i, 1)
            return
        }
    }
    throw new Error("id not faund!")

}
export function getTodosortedByDataNew(dbarr){
    dbarr.sort((a, b) => a.date - b.date)
    return dbarr
}

export function getTodosortedByDataOlde(dbarr){
    dbarr.sort((a, b) => a.date + b.date)
    return dbarr
}
export function getTodosortedByStatus(dbarr){
    const dddd = ["new","in-progres","complited"]
    dbarr.sort((a, b) => dddd.indexOf(a.status) - dddd.indexOf(b.status))
    return dbarr
}

export function menu(dbarr){
    console.log("========welcom to the app========")
    let exit = false
    while(!exit){
            console.log("======wot do you wont==========\n 1 = create new todo\n 2 = show todos\n 3 = update todo\n 4 = delit todo by id.\n 5 = exit")

            let chmenu = input("enter your choic")
            if(chmenu == 1){
                const todoobj = createTodo()
                insertTodb(dbarr,todoobj)
                
            }
            if(chmenu == 2){
                console.log("1 = by name\n 2 = bystatus \n 3= new to old \n 4 = old to new")
                let chshow = input("ch by wot")
                if(chshow == 1){
                    let rezoltname = searchByName(dbarr)
                    console.log(rezoltname)
                     
                }
                if(chshow == 2){
                    let bystatus = getTodosortedByStatus(dbarr)
                    console.log(bystatus)
                     
                }
                if(chshow == 3){
                    const newtoold = getTodosortedByDataNew(dbarr)
                    console.log(newtoold)
                    
                }
                if(chshow == 4){
                    const oldtonew = getTodosortedByDataOlde(dbarr)
                    console.log(oldtonew)
                    
                }
            }
            if(chmenu == 3){
                apdetTodo(dbarr)
                
            }
            if(chmenu == 4){
                deleteById(dbarr)
               
            }
            if(chmenu == 5){
                exit = true
                console.log("by by")
                
                
            }
        }




}









