const notes = document.querySelector('.notes');

notes.addEventListener('click', (event) => { 
    
    if (event.target.closest('.delete')) {
        deleteNote(event.target);
    } else if (event.target.closest('.edit')) {
        editNote(event.target);

        const img = event.target.closest('button').querySelector('img');
        img.src = 'icons/icons8-save.svg';
        
        event.target.closest('.edit').classList.remove('edit');
        event.target.closest('button').classList.add('save');
    } else if (event.target.closest('.save')) {
        saveNote(event.target);

        const img = event.target.closest('button').querySelector('img');
        img.src = 'icons/icons8-pencil.svg';
        
        event.target.closest('.save').classList.remove('save');
        event.target.closest('button').classList.add('edit');
    }

})


function createNote() {
    const notes = document.querySelector('.notes');

    const notesItem = document.createElement('div');
    notesItem.classList.add('notesItem'); 
    notes.appendChild(notesItem);
    
    const paragraphe = document.createElement('p'); 
    notesItem.appendChild(paragraphe);

    const param = document.createElement('div'); 
    param.classList.add('params');
    notesItem.appendChild(param);

    const deleteBtn = document.createElement('button'); 
    deleteBtn.classList.add('delete');
    param.appendChild(deleteBtn);

    const trashImg = document.createElement('img');
    trashImg.src = 'icons/icons8-trash.svg';
    deleteBtn.appendChild(trashImg);

    const editBtn = document.createElement('button'); 
    editBtn.classList.add('edit');
    param.appendChild(editBtn);

    const editImg = document.createElement('img');
    editImg.src = 'icons/icons8-pencil.svg';
    editBtn.appendChild(editImg);
}

function deleteNote(btn) {
    const grandParent = btn.closest('.notesItem'); // find the nearest ancestor with that class
    grandParent.remove();
}

function editNote(btn) {
    const textElement = btn.closest('.notesItem').querySelector('p');
    textElement.contentEditable = true;
    textElement.focus(); // focus the element so the user can start typing immediately.
}

function saveNote(btn) {
    const textElement = btn.closest('.notesItem').querySelector('p');
    textElement.contentEditable = false;
}