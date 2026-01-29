let compositionChart;

function generatePassword() {
    const length = parseInt(document.getElementById('length').value);
    const upper = document.getElementById('upper').checked;
    const lower = document.getElementById('lower').checked;
    const numbers = document.getElementById('numbers').checked;
    const symbols = document.getElementById('symbols').checked;

    if(length < 6 || length > 30) return alert("Password length must be between 6 and 30");

    let charset = '';
    if(upper) charset += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if(lower) charset += 'abcdefghijklmnopqrstuvwxyz';
    if(numbers) charset += '0123456789';
    if(symbols) charset += '!@#$%^&*()_+~`|}{[]:;?><,./-=';

    if(charset === '') return alert("Select at least one character type");

    let password = '';
    for(let i=0; i<length; i++) {
        password += charset[Math.floor(Math.random() * charset.length)];
    }

    document.getElementById('password').value = password;
    analyzeStrength(password);
    updateCompositionChart(password);
}

function analyzeStrength(password) {
    const length = password.length;
    const counts = {
        upper: /[A-Z]/.test(password) ? 1 : 0,
        lower: /[a-z]/.test(password) ? 1 : 0,
        numbers: /[0-9]/.test(password) ? 1 : 0,
        symbols: /[\W_]/.test(password) ? 1 : 0
    };

    // Weighted scoring: symbols > numbers > letters > length
    let score = 0;
    score += counts.upper * 1;
    score += counts.lower * 1;
    score += counts.numbers * 2;
    score += counts.symbols * 3;

    // Length factor
    if(length >= 6 && length <= 8) score += 1;
    else if(length <= 12) score += 2;
    else if(length <= 20) score += 3;
    else score += 4;

    const strengthText = document.getElementById('strength-text');
    const bar = document.getElementById('strength-bar');

    if(score <= 3) {
        strengthText.innerText = "Very Weak";
        bar.style.width = "20%";
        bar.style.background = "red";
    } else if(score <= 5) {
        strengthText.innerText = "Weak";
        bar.style.width = "40%";
        bar.style.background = "orange";
    } else if(score <= 7) {
        strengthText.innerText = "Medium";
        bar.style.width = "60%";
        bar.style.background = "yellow";
    } else if(score <= 9) {
        strengthText.innerText = "Strong";
        bar.style.width = "80%";
        bar.style.background = "lightgreen";
    } else {
        strengthText.innerText = "Very Strong";
        bar.style.width = "100%";
        bar.style.background = "green";
    }
}

function updateCompositionChart(password) {
    const counts = {
        upper: (password.match(/[A-Z]/g) || []).length,
        lower: (password.match(/[a-z]/g) || []).length,
        numbers: (password.match(/[0-9]/g) || []).length,
        symbols: (password.match(/[\W_]/g) || []).length
    };

    const data = [counts.upper, counts.lower, counts.numbers, counts.symbols];

    if(compositionChart) {
        compositionChart.data.datasets[0].data = data;
        compositionChart.update();
    } else {
        const ctx = document.getElementById('compositionChart').getContext('2d');
        compositionChart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Uppercase', 'Lowercase', 'Numbers', 'Symbols'],
                datasets: [{
                    label: 'Count in Password',
                    data: data,
                    backgroundColor: ['blue', 'purple', 'orange', 'green']
                }]
            },
            options: {
                responsive:true,
                plugins: { legend: { display: false } },
                scales: { y: { beginAtZero:true, precision:0 } }
            }
        });
    }
}

function copyPassword() {
    const pass = document.getElementById('password');
    pass.select();
    pass.setSelectionRange(0, 99999);
    document.execCommand("copy");
    alert("Password copied to clipboard!");
}
