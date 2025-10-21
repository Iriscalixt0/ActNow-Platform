document.addEventListener('DOMContentLoaded', function() {
    console.log('Script de login do doador carregado!');

    const loginForm = document.getElementById('form-login-doador');
    const togglePassword = document.querySelector('.toggle-password');
    const passwordInput = document.getElementById('input-password');
    const loginInput = document.getElementById('input-login');

    if (togglePassword && passwordInput) {
        togglePassword.addEventListener('click', function() {
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            
            const icon = this.querySelector('i');
            if (type === 'password') {
                icon.classList.remove('fa-eye-slash');
                icon.classList.add('fa-eye');
            } else {
                icon.classList.remove('fa-eye');
                icon.classList.add('fa-eye-slash');
            }
        });
    }

    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateLoginForm()) {
                window.location.href = '../pages/dashboard-donor.html';
            }
        });
    }

    function validateLoginForm() {
        let isValid = true;
        clearErrors();

        const loginValue = loginInput.value.trim();
        if (!loginValue) {
            showError(loginInput, 'Digite seu e-mail ou CPF');
            isValid = false;
        } else if (!isValidEmailOrCPF(loginValue)) {
            showError(loginInput, 'Digite um e-mail ou CPF válido');
            isValid = false;
        }

        const passwordValue = passwordInput.value.trim();
        if (!passwordValue) {
            showError(passwordInput, 'Digite sua senha');
            isValid = false;
        } else if (passwordValue.length < 6) {
            showError(passwordInput, 'A senha deve ter pelo menos 6 caracteres');
            isValid = false;
        }

        return isValid;
    }

    function isValidEmailOrCPF(value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (emailRegex.test(value)) {
            return true;
        }

        const cpfNumbers = value.replace(/\D/g, '');
        return cpfNumbers.length === 11;
    }

    function showError(input, message) {
        input.style.borderColor = '#dc3545';
        const errorElement = document.getElementById(input.id + '-error');
        if (errorElement) {
            errorElement.textContent = message;
        }
    }

    function clearErrors() {
        const inputs = [loginInput, passwordInput];
        inputs.forEach(input => {
            if (input) {
                input.style.borderColor = '';
                const errorElement = document.getElementById(input.id + '-error');
                if (errorElement) {
                    errorElement.textContent = '';
                }
            }
        });
    }

    if (loginInput) {
        loginInput.addEventListener('blur', function() {
            const value = this.value.trim();
            if (value && !isValidEmailOrCPF(value)) {
                showError(this, 'Digite um e-mail ou CPF válido');
            } else {
                clearErrorsForInput(this);
            }
        });
    }

    if (passwordInput) {
        passwordInput.addEventListener('blur', function() {
            const value = this.value.trim();
            if (value && value.length < 6) {
                showError(this, 'A senha deve ter pelo menos 6 caracteres');
            } else {
                clearErrorsForInput(this);
            }
        });
    }

    function clearErrorsForInput(input) {
        input.style.borderColor = '';
        const errorElement = document.getElementById(input.id + '-error');
        if (errorElement) {
            errorElement.textContent = '';
        }
    }

    const socialButtons = document.querySelectorAll('.social-button');
    socialButtons.forEach(button => {
        button.addEventListener('click', function() {
            alert('Login social - Funcionalidade em demonstração');
        });
    });

    const forgotPassword = document.querySelector('.forgot-password');
    if (forgotPassword) {
        forgotPassword.addEventListener('click', function(e) {
            e.preventDefault();
            alert('Recuperação de senha - Funcionalidade em demonstração');
        });
    }
});