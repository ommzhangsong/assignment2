$(function() {
    const loginform = $('#loginform');
    const accountInput = $('#account');
    const pwdInput = $('#pwd');
    loginform.on('submit', function(event) {
        // important !!!!!
        event.preventDefault();
        const account = accountInput.val().trim();
        const pwd = pwdInput.val().trim();
        if (!account || !pwd) {
            alert('account or pwd can not be empty');
            return;
        }
        fetch('/login', {
            method: 'POST',
            headers: {'content-type': 'application/json'},
            // json format
            body: JSON.stringify({ account, pwd })
        })
        .then(response => response.json())
        // data is the response from server
        .then(data => {
            
            if (data.success) {
                
                const token = data.token;
                
                localStorage.setItem('jwtToken', token);
                
                alert('login success');
        }         else {
                alert(data.message);
            }
        })
        .catch(error => {
            console.error('Error:', error);
            alert('failed to login,please try again later');
        });
    });
});