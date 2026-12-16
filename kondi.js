let isLoggedIn = false;
let userName = "";
let cart = [];

function showTab(tabName) {
    const tabs = document.querySelectorAll('.tab-content');
    tabs.forEach(tab => tab.classList.add('hidden'));

    const selectedTab = document.getElementById('tab-' + tabName);
    if (selectedTab) {
        selectedTab.classList.remove('hidden');
    }

    const buttons = document.querySelectorAll('.nav-btn');
    buttons.forEach(btn => btn.classList.remove('active'));

    const activeButton = document.getElementById('btn-' + tabName);
    if (activeButton) {
        activeButton.classList.add('active');
    }
}

function scrollToSection(sectionId) {
    showTab('home');
    const el = document.getElementById(sectionId);
    if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
    }
}

function unlockUserUI(name) {
    isLoggedIn = true;
    userName = name;

    const loginContainer = document.getElementById('login-container');
    if (loginContainer) {
        loginContainer.innerHTML = `<span>Szia, <strong>${userName}</strong>!</span>`;
    }

    const locked = document.getElementById('webshop-locked');
    const content = document.getElementById('webshop-content');
    if (locked) locked.classList.add('hidden');
    if (content) content.classList.remove('hidden');
}

function openLoginModal() {
    const modal = document.getElementById('login-modal');
    if (modal) modal.classList.remove('hidden');
}

function closeLoginModal() {
    const modal = document.getElementById('login-modal');
    if (modal) modal.classList.add('hidden');
}

function handleLogin(e) {
    e.preventDefault();
    const nameInput = document.getElementById('user-name-input');
    const val = nameInput ? nameInput.value.trim() : '';

    if (val) {
        unlockUserUI(val);
        closeLoginModal();
        alert('Sikeres belépés!');
    }
}

function openRegisterModal() {
    const modal = document.getElementById('register-modal');
    if (modal) modal.classList.remove('hidden');
}

function closeRegisterModal() {
    const modal = document.getElementById('register-modal');
    if (modal) modal.classList.add('hidden');
}

function addToCart(title, price) {
    cart.push({ title: title, price: price });
    updateCartUI();
    alert(`${title} hozzáadva a kosárhoz!`);
}

function updateCartUI() {
    const countEl = document.getElementById('cart-count');
    if (countEl) countEl.innerText = cart.length;

    const container = document.getElementById('cart-items');
    if (container) {
        container.innerHTML = '';
        let total = 0;

        if (cart.length === 0) {
            container.innerHTML = '<p>A kosár üres.</p>';
        } else {
            cart.forEach(item => {
                total += item.price;
                container.innerHTML += `
                    <div class="cart-item">
                        <span>${item.title}</span>
                        <strong>${item.price.toLocaleString()} Ft</strong>
                    </div>
                `;
            });
        }

        const totalEl = document.getElementById('cart-total');
        if (totalEl) totalEl.innerText = total.toLocaleString() + ' Ft';
    }
}

function openCart() {
    const modal = document.getElementById('cart-modal');
    if (modal) modal.classList.remove('hidden');
}

function closeCart() {
    const modal = document.getElementById('cart-modal');
    if (modal) modal.classList.add('hidden');
}

function checkout() {
    if (cart.length === 0) {
        alert('A kosarad üres!');
        return;
    }

    alert('Köszönjük a rendelést!');
    cart = [];
    updateCartUI();
    closeCart();
}

document.addEventListener('DOMContentLoaded', function () {
    const registerModal = document.getElementById('register-modal');
    const registerForm = document.getElementById('register-form');
    const regEmail = document.getElementById('reg-email');
    const regPassword = document.getElementById('reg-password');
    const regPassword2 = document.getElementById('reg-password2');
    const emailError = document.getElementById('email-error');
    const passwordError = document.getElementById('password-error');
    const regMessage = document.getElementById('reg-message');

    if (registerModal) {
        registerModal.addEventListener('click', function (e) {
            if (e.target === registerModal) {
                closeRegisterModal();
            }
        });
    }

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && registerModal && !registerModal.classList.contains('hidden')) {
            closeRegisterModal();
        }
    });

    function validateRegEmail() {
        if (!regEmail || !emailError) return true;
        const emailVal = regEmail.value.trim();
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailVal.includes('@') || !emailPattern.test(emailVal)) {
            emailError.textContent = 'Érvénytelen e-mail cím! A "@" karakter megadása kötelező.';
            regEmail.classList.add('input-invalid');
            return false;
        }

        emailError.textContent = '';
        regEmail.classList.remove('input-invalid');
        return true;
    }

    function validateRegPasswords() {
        if (!regPassword || !regPassword2 || !passwordError) return true;
        if (regPassword.value !== regPassword2.value) {
            passwordError.textContent = 'A két jelszó nem egyezik!';
            regPassword2.classList.add('input-invalid');
            return false;
        }

        passwordError.textContent = '';
        regPassword2.classList.remove('input-invalid');
        return true;
    }

    if (regEmail && regPassword && regPassword2) {
        regEmail.addEventListener('input', validateRegEmail);
        regPassword.addEventListener('input', function () {
            if (regPassword2.value.length > 0) {
                validateRegPasswords();
            }
        });
        regPassword2.addEventListener('input', validateRegPasswords);
    }

    window.handleRegister = function (e) {
        e.preventDefault();
        if (!regMessage) return;

        regMessage.textContent = '';
        regMessage.className = 'auth-message';

        const nameEl = document.getElementById('reg-name');
        const termsEl = document.getElementById('reg-terms');
        const name = nameEl ? nameEl.value.trim() : '';
        const termsChecked = termsEl ? termsEl.checked : false;

        const emailOk = validateRegEmail();
        const passwordOk = validateRegPasswords();

        if (!name) {
            regMessage.textContent = 'Kérlek, add meg a teljes neved!';
            regMessage.classList.add('error');
            return;
        }

        if (!emailOk || !passwordOk) {
            return;
        }

        if (regPassword && regPassword.value.length < 6) {
            if (passwordError) {
                passwordError.textContent = 'A jelszónak legalább 6 karakter hosszúnak kell lennie!';
            }
            regPassword.classList.add('input-invalid');
            return;
        }

        if (!termsChecked) {
            regMessage.textContent = 'A regisztrációhoz el kell fogadnod a házirendet!';
            regMessage.classList.add('error');
            return;
        }

        unlockUserUI(name);

        regMessage.textContent = `Sikeres regisztráció, ${name}!`;
        regMessage.classList.add('success');

        setTimeout(() => {
            if (registerForm) registerForm.reset();
            regMessage.textContent = '';
            closeRegisterModal();
        }, 1200);
    };

    updateCartUI();
});