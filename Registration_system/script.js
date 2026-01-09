// Country -> State -> City mapping
const data = {
    IN: {
        "Maharashtra": ["Mumbai", "Pune", "Nagpur"],
        "Karnataka": ["Bangalore", "Mysore"]
    },
    US: {
        "California": ["Los Angeles", "San Francisco"],
        "Texas": ["Houston", "Dallas"]
    }
};

// Populate states based on country selection
document.getElementById('country').addEventListener('change', function() {
    const country = this.value;
    const stateSelect = document.getElementById('state');
    const citySelect = document.getElementById('city');

    stateSelect.innerHTML = '<option value="">Select State</option>';
    citySelect.innerHTML = '<option value="">Select City</option>';

    if (country && data[country]) {
        Object.keys(data[country]).forEach(state => {
            const option = document.createElement('option');
            option.value = state;
            option.text = state;
            stateSelect.add(option);
        });
    }
});

// Populate cities based on state selection
document.getElementById('state').addEventListener('change', function() {
    const country = document.getElementById('country').value;
    const state = this.value;
    const citySelect = document.getElementById('city');

    citySelect.innerHTML = '<option value="">Select City</option>';

    if (country && state && data[country][state]) {
        data[country][state].forEach(city => {
            const option = document.createElement('option');
            option.value = city;
            option.text = city;
            citySelect.add(option);
        });
    }
});

// Form validation and success message
document.getElementById('submitBtn').addEventListener('click', function() {
    // Clear previous errors
    document.querySelectorAll('.error').forEach(e => e.textContent = '');
    document.getElementById('successMsg').textContent = '';

    // Get values
    const firstName = document.getElementById('firstName').value.trim();
    const lastName = document.getElementById('lastName').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const country = document.getElementById('country').value;
    const state = document.getElementById('state').value;
    const city = document.getElementById('city').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const terms = document.getElementById('terms').checked;

    let isValid = true;

    if (!firstName) { document.getElementById('firstNameError').textContent = 'First Name required'; isValid = false; }
    if (!lastName) { document.getElementById('lastNameError').textContent = 'Last Name required'; isValid = false; }
    if (!email) { document.getElementById('emailError').textContent = 'Email required'; isValid = false; }
    if (!phone) { document.getElementById('phoneError').textContent = 'Phone required'; isValid = false; }
    if (!country) { document.getElementById('termsError').textContent = 'Country required'; isValid = false; }
    if (!state) { document.getElementById('termsError').textContent = 'State required'; isValid = false; }
    if (!city) { document.getElementById('termsError').textContent = 'City required'; isValid = false; }
    if (!password) { document.getElementById('passwordError').textContent = 'Password required'; isValid = false; }
    if (!confirmPassword) { document.getElementById('confirmPasswordError').textContent = 'Confirm Password required'; isValid = false; }
    if (password && confirmPassword && password !== confirmPassword) { 
        document.getElementById('confirmPasswordError').textContent = 'Passwords do not match'; 
        isValid = false; 
    }
    if (!terms) { document.getElementById('termsError').textContent = 'Accept terms required'; isValid = false; }

    if (isValid) {
        document.getElementById('successMsg').textContent = 'Registration Successful!';
    }
});