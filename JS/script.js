document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const signupBtn = document.querySelector('.signup-btn');
    const forgotPasswordLink = document.querySelector('.forgot-password');

    // Handle login form submission
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const rememberMe = document.querySelector('input[name="remember"]').checked;

        // Validate form
        if (!email || !password) {
            showAlert('Please fill in all fields', 'error');
            return;
        }

        // Simulate login process
        loginForm.style.opacity = '0.6';
        loginForm.style.pointerEvents = 'none';
        const originalButtonText = document.querySelector('.login-btn').textContent;
        document.querySelector('.login-btn').textContent = 'Signing in...';

        // Simulate API call
        setTimeout(() => {
            // Mock authentication
            if (email && password) {
                showAlert('Login successful! Redirecting...', 'success');
                
                // Store remember me preference
                if (rememberMe) {
                    localStorage.setItem('rememberMe', email);
                }

                // Simulate redirect after 1.5 seconds
                setTimeout(() => {
                    console.log('Redirecting to dashboard...');
                    // window.location.href = '/dashboard';
                }, 1500);
            }

            // Reset form state
            loginForm.style.opacity = '1';
            loginForm.style.pointerEvents = 'auto';
            document.querySelector('.login-btn').textContent = originalButtonText;
        }, 2000);
    });

    // Handle signup button
    signupBtn.addEventListener('click', () => {
        showAlert('Redirecting to signup page...', 'info');
        // window.location.href = '/signup';
    });

    // Handle forgot password
    forgotPasswordLink.addEventListener('click', (e) => {
        e.preventDefault();
        showAlert('Check your email for password reset instructions', 'info');
        // window.location.href = '/forgot-password';
    });

    // Load remembered email
    const rememberMeEmail = localStorage.getItem('rememberMe');
    if (rememberMeEmail) {
        document.getElementById('email').value = rememberMeEmail;
        document.querySelector('input[name="remember"]').checked = true;
    }

    // Alert notification system
    function showAlert(message, type) {
        const alertBox = document.createElement('div');
        alertBox.className = `alert alert-${type}`;
        alertBox.textContent = message;
        document.body.appendChild(alertBox);

        // Trigger animation
        setTimeout(() => alertBox.classList.add('show'), 10);

        // Remove after 3 seconds
        setTimeout(() => {
            alertBox.classList.remove('show');
            setTimeout(() => alertBox.remove(), 300);
        }, 3000);
    }

    // Add alert styles dynamically
    const style = document.createElement('style');
    style.textContent = `
        .alert {
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 16px 24px;
            border-radius: 8px;
            font-size: 14px;
            font-weight: 500;
            z-index: 1000;
            opacity: 0;
            transform: translateX(400px);
            transition: all 0.3s ease;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        }

        .alert.show {
            opacity: 1;
            transform: translateX(0);
        }

        .alert-success {
            background: #d1fae5;
            color: #065f46;
            border-left: 4px solid #10b981;
        }

        .alert-error {
            background: #fee2e2;
            color: #7f1d1d;
            border-left: 4px solid #ef4444;
        }

        .alert-info {
            background: #dbeafe;
            color: #0c2d6b;
            border-left: 4px solid #3b82f6;
        }
    `;
    document.head.appendChild(style);
});
