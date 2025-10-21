document.addEventListener('DOMContentLoaded', function() {
    console.log('Script de login da ONG carregado!');

    const loginForm = document.getElementById('form-login-ong');
    const togglePassword = document.querySelector('.toggle-password');
    const passwordInput = document.getElementById('input-ong-password');
    const loginInput = document.getElementById('input-login-ong');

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
            
            if (validateOngLoginForm()) {
                window.location.href = '../pages/dashboard-ong.html';
            }
        });
    }

    function validateOngLoginForm() {
        let isValid = true;
        clearErrors();

        const loginValue = loginInput.value.trim();
        if (!loginValue) {
            showError(loginInput, 'Digite seu e-mail institucional ou CNPJ');
            isValid = false;
        } else if (!isValidEmailOrCNPJ(loginValue)) {
            showError(loginInput, 'Digite um e-mail institucional ou CNPJ válido');
            isValid = false;
        }

        const passwordValue = passwordInput.value.trim();
        if (!passwordValue) {
            showError(passwordInput, 'Digite sua senha');
            isValid = false;
        } else if (passwordValue.length < 8) {
            showError(passwordInput, 'A senha deve ter pelo menos 8 caracteres');
            isValid = false;
        }

        return isValid;
    }

    function isValidEmailOrCNPJ(value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (emailRegex.test(value)) {
            return true;
        }

        const cnpjNumbers = value.replace(/\D/g, '');
        return cnpjNumbers.length === 14;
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
        loginInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            
            if (value.length <= 14) {
                value = value.replace(/(\d{2})(\d)/, '$1.$2');
                value = value.replace(/(\d{3})(\d)/, '$1.$2');
                value = value.replace(/(\d{3})(\d)/, '$1/$2');
                value = value.replace(/(\d{4})(\d{1,2})$/, '$1-$2');
            }
            
            e.target.value = value;
        });
    }

    if (loginInput) {
        loginInput.addEventListener('blur', function() {
            const value = this.value.trim();
            if (value && !isValidEmailOrCNPJ(value)) {
                showError(this, 'Digite um e-mail institucional ou CNPJ válido');
            } else {
                clearErrorsForInput(this);
            }
        });
    }

    if (passwordInput) {
        passwordInput.addEventListener('blur', function() {
            const value = this.value.trim();
            if (value && value.length < 8) {
                showError(this, 'A senha deve ter pelo menos 8 caracteres');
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
            alert('Recuperação de senha institucional - Entre em contato com o suporte: suporte@actnow.org');
        });
    }
});