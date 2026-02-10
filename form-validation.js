document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('demoForm');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const passwordError = document.getElementById('passwordError');
    const successMsg = document.getElementById('successMsg');

    function validateName(name) {
        if (!name.trim()) return 'Name is required.';
        if (!/^[A-Za-z\s]{2,}$/.test(name)) return 'Name must be at least 2 letters and only contain letters and spaces.';
        return '';
    }

    function validateEmail(email) {
        if (!email.trim()) return 'Email is required.';
        // Simple email regex
        if (!/^\S+@\S+\.\S+$/.test(email)) return 'Enter a valid email address.';
        return '';
    }

    function validatePassword(password) {
        if (!password) return 'Password is required.';
        if (password.length < 8) return 'Password must be at least 8 characters.';
        if (!/[A-Z]/.test(password)) return 'Password must contain at least one uppercase letter.';
        if (!/[a-z]/.test(password)) return 'Password must contain at least one lowercase letter.';
        if (!/[0-9]/.test(password)) return 'Password must contain at least one number.';
        if (!/[!@#$%^&*]/.test(password)) return 'Password must contain at least one special character (!@#$%^&*).';
        return '';
    }

    form.addEventListener('submit', function (e) {
        e.preventDefault();
        successMsg.textContent = '';

        // Clear errors
        nameError.textContent = '';
        emailError.textContent = '';
        passwordError.textContent = '';

        // Validate
        const nameVal = nameInput.value;
        const emailVal = emailInput.value;
        const passwordVal = passwordInput.value;

        const nameErr = validateName(nameVal);
        const emailErr = validateEmail(emailVal);
        const passwordErr = validatePassword(passwordVal);

        let hasError = false;
        if (nameErr) {
            nameError.textContent = nameErr;
            hasError = true;
        }
        if (emailErr) {
            emailError.textContent = emailErr;
            hasError = true;
        }
        if (passwordErr) {
            passwordError.textContent = passwordErr;
            hasError = true;
        }

        if (!hasError) {
            successMsg.textContent = 'Form submitted successfully!';
            form.reset();
        }
    });
});
