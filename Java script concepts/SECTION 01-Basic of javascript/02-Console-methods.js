console.log("this is console message on JS");
console.error("this is an error");
console.warn("warning message");
console.info("information message");
console.debug("debugging details");

//objects
const students=[
    {sname:"Sonu",Grade:"A"},
    {sname:"Harsha",Grade:"B"},
];
console.table(students);
console.group("group message");
console.log("message-1");
console.log("message-2");
console.groupEnd();

console.groupCollapsed("collapsed group");
console.log("message inside collapsed group");
console.groupEnd();

let isAdult=false;
console.assert(isAdult,"This person is not an adult!..")

