const testdata = [
  { id: 1, text: "Learn JS", Completed: true },
  { id: 2, text: "Pomorodoro 2x", Completed: false },
  { id: 3, text: "Workout", Completed: false },
  { id: 4, text: "Get Car Fixed", Completed: true },
  { id: 5, text: "Buy BMW", Completed: true },
];

let tasktexts = testdata.map(task => task.text);
let completedTasks = testdata.filter(user => user.Completed);
let nonCompletedTasks = testdata.filter(user => !user.Completed);

let result = testdata.reduce((accumalatar, item) => {
  if(!item.Completed) {
    accumalatar += 1;
  }

  return accumalatar
},0);




console.log("length of unfinished tasks are ",result)

function toggle(tasks,id) {
  const selectedArray = tasks.map((task) => {
    if(task.id === id) {
      let updatedTestdata = {
        id: task.id,
        text: task.text,
        Completed: !task.Completed
      };

      return updatedTestdata
    }
    return task
  })

  return selectedArray
}

function remove(tasks,id) {
  let filteredTasks = tasks.filter(task => task.id !== id);

  //task.id = 2
  //id = 3

  // 2 !== 3;


  return filteredTasks
}

// console.log(toggle(testdata,1))
// console.log(remove(testdata,3))
