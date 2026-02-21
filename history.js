function loadHistory() {
    const container = document.getElementById('history-list');
    const history = JSON.parse(localStorage.getItem('confessionHistory')) || [];

    if (history.length === 0) {
        container.innerHTML = '<p>No confessions saved yet.</p>';
        return;
    }

    container.innerHTML = '';
    history.forEach((entry, index) => {
        const entryDiv = document.createElement('div');
        entryDiv.className = 'history-entry';

        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-entry';
        deleteBtn.textContent = 'Delete';
        deleteBtn.dataset.index = index;
        deleteBtn.addEventListener('click', deleteEntry);

        const dateDiv = document.createElement('div');
        dateDiv.className = 'date';
        dateDiv.textContent = entry.date;

        const timeSinceP = document.createElement('p');
        timeSinceP.innerHTML = `<strong>Time since last confession:</strong> ${entry.timeSince}`;

        const sinsTitle = document.createElement('p');
        sinsTitle.innerHTML = '<strong>Sins confessed:</strong>';
        const sinsList = document.createElement('ul');
        sinsList.className = 'sins';
        entry.sins.forEach(sin => {
            const li = document.createElement('li');
            li.textContent = `${sin.description} (${sin.type})`;
            if (sin.type === 'mortal') li.style.color = 'red';
            sinsList.appendChild(li);
        });

        const penanceP = document.createElement('p');
        penanceP.className = 'penance';
        penanceP.innerHTML = `<strong>Penance:</strong> ${entry.penance.join(', ')}`;

        entryDiv.appendChild(deleteBtn);
        entryDiv.appendChild(dateDiv);
        entryDiv.appendChild(timeSinceP);
        entryDiv.appendChild(sinsTitle);
        entryDiv.appendChild(sinsList);
        entryDiv.appendChild(penanceP);

        container.appendChild(entryDiv);
    });
}

function deleteEntry(e) {
    const index = e.target.dataset.index;
    let history = JSON.parse(localStorage.getItem('confessionHistory')) || [];
    history.splice(index, 1);
    localStorage.setItem('confessionHistory', JSON.stringify(history));
    loadHistory();
}

document.getElementById('clear-all').addEventListener('click', () => {
    if (confirm('Are you sure you want to delete all confession history?')) {
        localStorage.removeItem('confessionHistory');
        loadHistory();
    }
});

document.addEventListener('DOMContentLoaded', loadHistory);
