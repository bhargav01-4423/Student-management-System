
let StudentForm=document.getElementById("Student-form");
let StudentName=document.getElementById("StudentName");
let StudentEmail=document.getElementById("StudentEmail");
let StudentsContainer=document.getElementById("Students-container");
let TotalCount =  document.getElementById("total-count")

let count =0;
StudentForm.addEventListener("submit",function(event){

    event.preventDefault();

    let name=StudentName.value;
    let email=StudentEmail.value;

   let student = document.createElement("div");

let heading = document.createElement("h3");
heading.textContent = name;

let paragraph = document.createElement("p");
paragraph.textContent = email;

let button = document.createElement("button");
button.textContent="Delete";

//adding click event for delete
button.addEventListener("click", function() {

    // Remove the particular student
    student.remove();

    // Decrease student count
    count--;

    // Update displayed count
    TotalCount.textContent = count;

});

student.appendChild(heading);
student.appendChild(paragraph);
student.appendChild(button);


StudentsContainer.appendChild(student);


count++;
TotalCount.textContent=count;

StudentForm.reset();


});

