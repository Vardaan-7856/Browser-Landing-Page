// ==========================================
// 1. WINDOW / FOCUS MANAGEMENT
// ==========================================


// ==========================================
// 2. DOM ELEMENT VARIABLES
// ==========================================
const inputEL = document.getElementById('taskInput');
const list = document.getElementById('toDo__list');
const listIMP = document.getElementById('toDo_imp__list');
const clearToDoBTN = document.getElementById('clearToDoBTN');
const clearToDoIMPBTN = document.getElementById('clearToDoIMPBTN');

// ==========================================
// 3. PERSISTENT DATA CORES (Moved up!)
// ==========================================
let listData = JSON.parse(localStorage.getItem('savedListData')) || [];
let listDataIMP = JSON.parse(localStorage.getItem('savedListIMPData')) || [];

// ==========================================
// 4. THE RENDER FUNCTION (The UI Engine)0
// ==========================================
function renderList() {
    list.innerHTML = "";
    listIMP.innerHTML = ""; // Clear the slate

    // Render regular tasks with Click-to-Delete logic
    listData.forEach((taskText, index) => {
        const updateList = document.createElement('li');
        updateList.textContent = taskText;

        updateList.addEventListener('dblclick', () => {
            updateList.style.textDecoration = "line-through";
            updateList.style.opacity = "0.5";
            updateList.style.transition = "all 0.3s ease";

            setTimeout(() => {
                listData.splice(index, 1);
                localStorage.setItem('savedListData', JSON.stringify(listData));
                renderList();
            }, 400);
        });

        list.appendChild(updateList);
    });

    // Render important tasks with Click-to-Delete logic
    listDataIMP.forEach((taskText, index) => {
        const updateList = document.createElement('li');
        updateList.textContent = taskText;

        updateList.addEventListener('dblclick', () => {
            updateList.style.textDecoration = "line-through";
            updateList.style.opacity = "0.5";
            updateList.style.transition = "all 0.3s ease";

            setTimeout(() => {
                listDataIMP.splice(index, 1);
                localStorage.setItem('savedListIMPData', JSON.stringify(listDataIMP));
                renderList();
            }, 400);
        });

        listIMP.appendChild(updateList);
    });
}

// RUN IMMEDIATELY ON PAGE LOAD
renderList();

// ==========================================
// 5. EVENT LISTENERS (Inputs & Buttons)
// ==========================================
inputEL.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        const inputELValue = inputEL.value.trim();

        if (inputELValue === "") return;

        if (event.shiftKey) {
            listDataIMP.push(inputELValue);
            localStorage.setItem('savedListIMPData', JSON.stringify(listDataIMP));
        } else {
            listData.push(inputELValue);
            localStorage.setItem('savedListData', JSON.stringify(listData));
        }

        renderList();
        inputEL.value = '';
    }
});

clearToDoBTN.addEventListener('click', () => {
    list.innerHTML = "";
    listData = [];
    localStorage.removeItem('savedListData');
});

clearToDoIMPBTN.addEventListener('click', () => {
    listIMP.innerHTML = "";
    listDataIMP = [];
    localStorage.removeItem('savedListIMPData');
});
