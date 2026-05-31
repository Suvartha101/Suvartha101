let frm = document.getElementById("frm")
let i1 = document.getElementById("i1").value 
let i2 = document.getElementById("i2").value 
let btn = document.getElementById("btn")
let tbody = document.getElementById("tbody")
//dataset
let data = [
    { name: "raj", age: 13 },
    { name: "priya", age: 23}
]
//(R)READ
function readdata (){
    tbody.innerHTML=""  //cant repeat value for twice
    data.map((e,i)=>{
    // console.log(e.name)
    // console.log(e.age)
    let tr = document.createElement("tr")
    tr.innerHTML = `
    <td>${i+1}</td>
    <td>${e.name}</td>
    <td>${e.age}</td>
    <td><button onclick = "editdata(${i})">Edit</button></td>
    <td><button onclick="deleteuser(${i})">Delete</button></td>
            `
    tbody.append(tr)
    
})
}
readdata()  //a function & only call it whenever want
//(C)ADD//update
//step3
let editIndex = null
frm.addEventListener("submit",(e)=>{  //add function[is a event]
    e.preventDefault() // ...hide data within a second(just fr check) [*stop data autorefresh]
    let i1=document.getElementById("i1").value
    let i2=document.getElementById("i2").value
    let obj={name:i1, age:i2}
    if(editIndex == null){     //insert
        data.push(obj);
    }
    else{//update
        data[editIndex] = obj//data[2] =obj
        editIndex = null
        document.getElementById("btn").innerHTML = "Save"
        document.getElementById("hd").innerHTML = "CURD OPERATION"

    }
    
    readdata()
frm.reset()
})
//(D)DELETE
function deleteuser(i){
    if(window.confirm("Are you sure?")){
    data.splice(i,1)  // means [i=position no, 1=element no]INDEX NO; HOW MWNY ELEMENTS YOU WANT TO DELETE
    readdata()
    frm.reset()
    }
}
//(U)UPDATE
//step2
function editdata(i){
    document.getElementById("i1").value = (data[i].name)
    document.getElementById("i2").value = (data[i].age)
    document.getElementById("btn").innerHTML = "Update"
    document.getElementById("hd").innerHTML = "Update Form"
    editIndex = i
}