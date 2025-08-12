const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
let editIndex = -1;

function save() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function render() {
  taskList.innerHTML = '';
  tasks.forEach((t, i) => {
    const li = document.createElement('li');
    const left = document.createElement('div'); left.className='left';
    const text = document.createElement('span'); text.textContent = t.name;
    if (t.completed) text.className = 'completed';
    left.appendChild(text);

    const right = document.createElement('div');
    const completeBtn = document.createElement('button');
    completeBtn.className='small-btn'; completeBtn.textContent='✔';
    completeBtn.onclick = ()=> { tasks[i].completed = !tasks[i].completed; save(); render(); };

    const editBtn = document.createElement('button');
    editBtn.className='small-btn'; editBtn.textContent='✏';
    editBtn.onclick = ()=> { editIndex = i; taskInput.value = tasks[i].name; addBtn.textContent='Update'; taskInput.focus(); };

    const delBtn = document.createElement('button');
    delBtn.className='small-btn'; delBtn.textContent='❌';
    delBtn.onclick = ()=> { tasks.splice(i,1); save(); render(); };

    right.appendChild(completeBtn);
    right.appendChild(editBtn);
    right.appendChild(delBtn);

    li.appendChild(left);
    li.appendChild(right);
    taskList.appendChild(li);
  });
}

addBtn.onclick = () => {
  const val = taskInput.value.trim();
  if (!val) return;
  if (editIndex >= 0) {
    tasks[editIndex].name = val;
    editIndex = -1;
    addBtn.textContent = 'Add';
  } else {
    tasks.push({ name: val, completed: false });
  }
  taskInput.value = '';
  save();
  render();
};

render();
