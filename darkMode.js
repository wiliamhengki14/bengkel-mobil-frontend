const getToggle = document.getElementById('icons');

function isDarkMode() {
    const getElementBody = document.body;
    if(getElementBody.className === 'dark-theme') {
        getElementBody.className = '';
        getToggle.src = './images/moon.png'; 
    } else {
        getElementBody.className = 'dark-theme';
        getToggle.src = './images/sun.png';
    }
}

// menjalankan event handler menggunakan event listener 
getToggle.addEventListener('click', isDarkMode);