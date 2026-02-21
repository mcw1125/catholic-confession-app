// Sin database: each sin belongs to a commandment, has a description and type.
const sinsData = [
    // 1st Commandment
    { commandment: 1, description: "Worshiping false gods (idolatry)", type: "mortal" },
    { commandment: 1, description: "Participating in occult practices", type: "mortal" },
    { commandment: 1, description: "Superstition (e.g., horoscopes, lucky charms)", type: "venial" },
    { commandment: 1, description: "Neglecting prayer for a long time", type: "venial" },
    // 2nd Commandment
    { commandment: 2, description: "Blasphemy – cursing God or the Church", type: "mortal" },
    { commandment: 2, description: "Using God's name carelessly", type: "venial" },
    { commandment: 2, description: "Breaking a vow made to God", type: "mortal" },
    // 3rd Commandment
    { commandment: 3, description: "Missing Mass on Sunday/Holy Day without reason", type: "mortal" },
    { commandment: 3, description: "Unnecessary work on Sunday", type: "venial" },
    { commandment: 3, description: "Not resting appropriately on Sunday", type: "venial" },
    // 4th Commandment
    { commandment: 4, description: "Serious disobedience to parents", type: "mortal" },
    { commandment: 4, description: "Neglecting elderly parents", type: "mortal" },
    { commandment: 4, description: "Minor disrespect to parents or authorities", type: "venial" },
    // 5th Commandment
    { commandment: 5, description: "Murder or abortion", type: "mortal" },
    { commandment: 5, description: "Hatred or desire for revenge", type: "mortal" },
    { commandment: 5, description: "Unjust anger", type: "venial" },
    { commandment: 5, description: "Impatience or harsh words", type: "venial" },
    // 6th Commandment
    { commandment: 6, description: "Adultery", type: "mortal" },
    { commandment: 6, description: "Watching pornography", type: "mortal" },
    { commandment: 6, description: "Lustful thoughts deliberately entertained", type: "venial" },
    { commandment: 6, description: "Impure jokes or conversations", type: "venial" },
    // 7th Commandment
    { commandment: 7, description: "Stealing something valuable", type: "mortal" },
    { commandment: 7, description: "Cheating on taxes or large debts", type: "mortal" },
    { commandment: 7, description: "Petty theft (e.g., taking small items)", type: "venial" },
    { commandment: 7, description: "Not returning borrowed items", type: "venial" },
    // 8th Commandment
    { commandment: 8, description: "Perjury (lying under oath)", type: "mortal" },
    { commandment: 8, description: "Ruinous slander (destroying reputation)", type: "mortal" },
    { commandment: 8, description: "Telling small lies", type: "venial" },
    { commandment: 8, description: "Gossip", type: "venial" },
    // 9th Commandment
    { commandment: 9, description: "Coveting another's spouse with consent", type: "mortal" },
    { commandment: 9, description: "Envy of another's marriage", type: "venial" },
    // 10th Commandment
    { commandment: 10, description: "Envy leading to theft or harm", type: "mortal" },
    { commandment: 10, description: "Greed for wealth", type: "venial" },
    { commandment: 10, description: "Jealousy of possessions", type: "venial" }
];

// Helper to group sins by commandment
function groupSinsByCommandment(sins) {
    const groups = {};
    for (let i = 1; i <= 10; i++) groups[i] = [];
    sins.forEach(sin => groups[sin.commandment].push(sin));
    return groups;
}

// Render commandments and sins
function renderCommandments() {
    const container = document.getElementById('commandments-list');
    const grouped = groupSinsByCommandment(sinsData);
    const commandmentsText = [
        "I am the Lord your God; you shall not have strange gods before me.",
        "You shall not take the name of the Lord your God in vain.",
        "Remember to keep holy the Lord's Day.",
        "Honor your father and your mother.",
        "You shall not kill.",
        "You shall not commit adultery.",
        "You shall not steal.",
        "You shall not bear false witness.",
        "You shall not covet your neighbor's wife.",
        "You shall not covet your neighbor's goods."
    ];

    for (let i = 1; i <= 10; i++) {
        const commandmentDiv = document.createElement('div');
        commandmentDiv.className = 'commandment';

        const title = document.createElement('h3');
        title.textContent = `${i}. ${commandmentsText[i-1]}`;
        title.addEventListener('click', () => {
            commandmentDiv.classList.toggle('open');
        });
        commandmentDiv.appendChild(title);

        const sinsList = document.createElement('div');
        sinsList.className = 'sins-list';

        grouped[i].forEach(sin => {
            const sinItem = document.createElement('div');
            sinItem.className = 'sin-item';

            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.value = sin.description;
            checkbox.dataset.type = sin.type;

            const label = document.createElement('label');
            label.appendChild(checkbox);
            label.appendChild(document.createTextNode(sin.description + ' ('));

            const typeSpan = document.createElement('span');
            typeSpan.textContent = sin.type;
            typeSpan.className = sin.type; // mortal or venial class
            label.appendChild(typeSpan);
            label.appendChild(document.createTextNode(')'));

            sinItem.appendChild(label);
            sinsList.appendChild(sinItem);
        });

        commandmentDiv.appendChild(sinsList);
        container.appendChild(commandmentDiv);
    }

    // Optionally open first commandment by default
    document.querySelector('.commandment').classList.add('open');
}

// Handle "Other" penance text field enable/disable
document.addEventListener('DOMContentLoaded', () => {
    renderCommandments();

    const otherCheckbox = document.getElementById('other-penance-cb');
    const otherText = document.getElementById('other-penance-text');
    otherCheckbox.addEventListener('change', (e) => {
        otherText.disabled = !e.target.checked;
        if (!e.target.checked) otherText.value = '';
    });

    // Random prayer generation
    const randomPrayerCheckbox = document.getElementById('random-prayer-cb');
    randomPrayerCheckbox.addEventListener('change', (e) => {
        if (e.target.checked) {
            const prayers = [
                "Hail Holy Queen",
                "Memorare",
                "Angel of God",
                "Act of Contrition",
                "Glory Be"
            ];
            const random = prayers[Math.floor(Math.random() * prayers.length)];
            // We can store it in a data attribute or just alert; we'll set a custom property
            randomPrayerCheckbox.dataset.prayer = random;
        }
    });

    // Save confession
    document.getElementById('save-confession').addEventListener('click', saveConfession);
});

function saveConfession() {
    // Gather selected sins
    const selectedSins = [];
    document.querySelectorAll('.sin-item input[type=checkbox]:checked').forEach(cb => {
        selectedSins.push({
            description: cb.value,
            type: cb.dataset.type
        });
    });

    if (selectedSins.length === 0) {
        alert('Please select at least one sin.');
        return;
    }

    // Time since last confession
    const timeSince = document.getElementById('time-since').value.trim() || 'Not specified';

    // Penance options
    const penance = [];
    document.querySelectorAll('input[name="penance"]:checked').forEach(cb => {
        if (cb.value === 'Random Prayer') {
            // Use the randomly selected prayer if available
            const prayer = cb.dataset.prayer || 'Random Prayer';
            penance.push(prayer);
        } else if (cb.value === 'Other') {
            const otherText = document.getElementById('other-penance-text').value.trim();
            if (otherText) penance.push(otherText);
        } else {
            penance.push(cb.value);
        }
    });

    if (penance.length === 0) {
        alert('Please select at least one penance.');
        return;
    }

    // Create confession object
    const confession = {
        date: new Date().toLocaleString(),
        sins: selectedSins,
        timeSince: timeSince,
        penance: penance
    };

    // Retrieve existing history from localStorage
    let history = JSON.parse(localStorage.getItem('confessionHistory')) || [];
    history.push(confession);
    localStorage.setItem('confessionHistory', JSON.stringify(history));

    // Redirect to history page
    window.location.href = 'history.html';
}
