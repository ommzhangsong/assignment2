$(document).ready(function() {
    const registerform = $('#registerform');
    const accountInput = $('#account');
    const pwdInput = $('#pwd');
    
    registerform.on('submit', function(event) {
        // important !!!!!
        event.preventDefault();
        const account = accountInput.val().trim();
        const pwd = pwdInput.val().trim();
        if (!account || !pwd) {
            alert('account or pwd can not be empty');
            return;
        }
        fetch('/register', {
            method: 'POST',
            headers: {'content-type': 'application/json'},
            body: JSON.stringify({ account, pwd })
        })
        .then(response => response.json())
        .then(data => {
            
            if (data.success) {
                alert('registeration successful, redirection to login !');
                setTimeout(function() {
                    window.location.href = 'index.html';
                }, 2000);
            } else {
                alert(data.message);
            }
        })
        .catch(error => {
            console.error('Error:', error);
            alert('failed to register,pleace try again later');
        });
    });
});