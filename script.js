// State management
let currentStep = 0;
let formData = {
    fullName: '',
    mobile: '',
    email: '',
    propertyType: '',
    state: '',
    city: '',
    area: '',
    measurementUnit: 'sqft',
    minArea: 0,
    maxArea: 0,
    minBudget: 1000000,
    maxBudget: 10000000,
    preferences: []
};

// Karnataka districts and taluks data
const locationData = {
    'Bagalkot': ['Bagalkot', 'Badami', 'Bilagi', 'Hunagund', 'Jamkhandi', 'Mudhol'],
    'Ballari (Bellary)': ['Ballari', 'Hadagalli', 'Hagaribommanahalli', 'Hospet', 'Kudligi', 'Sandur', 'Siruguppa'],
    'Belagavi (Belgaum)': ['Belagavi', 'Bailhongal', 'Chikodi', 'Gokak', 'Hukkeri', 'Khanapur', 'Raibag', 'Ramdurg', 'Saundatti', 'Athani'],
    'Bengaluru Rural': ['Devanahalli', 'Doddaballapura', 'Hosakote', 'Nelamangala'],
    'Bengaluru Urban': ['Anekal', 'Bangalore East', 'Bangalore North', 'Bangalore South'],
    'Bidar': ['Bidar', 'Aurad', 'Basavakalyan', 'Bhalki', 'Humnabad'],
    'Chamarajanagar': ['Chamarajanagar', 'Gundlupet', 'Kollegal', 'Yelandur'],
    'Chikkaballapur': ['Chikkaballapur', 'Bagepalli', 'Chintamani', 'Gauribidanur', 'Gudibande', 'Shidlaghatta'],
    'Chikkamagaluru': ['Chikkamagaluru', 'Ajjampura', 'Kadur', 'Koppa', 'Mudigere', 'Narasimharajapura', 'Sringeri', 'Tarikere'],
    'Chitradurga': ['Chitradurga', 'Challakere', 'Hiriyur', 'Holalkere', 'Hosadurga', 'Molakalmuru'],
    'Dakshina Kannada': ['Mangaluru', 'Bantwal', 'Belthangady', 'Puttur', 'Sullia'],
    'Davanagere': ['Davanagere', 'Channagiri', 'Harihara', 'Honnali', 'Jagalur', 'Nyamathi'],
    'Dharwad': ['Dharwad', 'Hubli', 'Kalghatgi', 'Kundgol', 'Navalgund'],
    'Gadag': ['Gadag', 'Mundargi', 'Nargund', 'Ron', 'Shirhatti'],
    'Hassan': ['Hassan', 'Alur', 'Arakalagudu', 'Arkalgud', 'Belur', 'Channarayapatna', 'Holenarasipura', 'Sakleshpur'],
    'Haveri': ['Haveri', 'Byadgi', 'Hanagal', 'Hirekerur', 'Ranebennur', 'Savanur', 'Shiggaon'],
    'Kalaburagi (Gulbarga)': ['Kalaburagi', 'Afzalpur', 'Aland', 'Chincholi', 'Chitapur', 'Jevargi', 'Sedam'],
    'Kodagu (Coorg)': ['Madikeri', 'Somwarpet', 'Virajpet'],
    'Kolar': ['Kolar', 'Bangarapet', 'Kolar Gold Fields', 'Malur', 'Mulbagal', 'Srinivaspur'],
    'Koppal': ['Koppal', 'Gangavathi', 'Kushtagi', 'Yelburga'],
    'Mandya': ['Mandya', 'Krishnarajpet', 'Maddur', 'Malavalli', 'Nagamangala', 'Pandavapura', 'Shrirangapattana'],
    'Mysuru (Mysore)': ['Mysuru', 'Heggadadevankote', 'Hunsur', 'Krishnarajanagara', 'Nanjangud', 'Periyapatna', 'Tirumakudal Narsipur'],
    'Raichur': ['Raichur', 'Devadurga', 'Lingsugur', 'Manvi', 'Sindhnur'],
    'Ramanagara': ['Ramanagara', 'Channapatna', 'Kanakapura', 'Magadi'],
    'Shivamogga (Shimoga)': ['Shivamogga', 'Bhadravati', 'Hosanagara', 'Sagar', 'Shikaripura', 'Sorab', 'Thirthahalli'],
    'Tumakuru (Tumkur)': ['Tumakuru', 'Chiknayakanhalli', 'Gubbi', 'Koratagere', 'Kunigal', 'Madhugiri', 'Pavagada', 'Sira', 'Tiptur', 'Turuvekere'],
    'Udupi': ['Udupi', 'Kundapura', 'Karkala'],
    'Uttara Kannada': ['Karwar', 'Ankola', 'Bhatkal', 'Haliyal', 'Honnavar', 'Kumta', 'Mundgod', 'Siddapur', 'Sirsi', 'Yellapur'],
    'Vijayapura (Bijapur)': ['Vijayapura', 'Basavana Bagevadi', 'Chadchan', 'Indi', 'Muddebihal', 'Sindagi'],
    'Yadgir': ['Yadgir', 'Shahapur', 'Shorapur', 'Surapura']
};

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    populateStates();
    updateBudget();
});

// Navigation
function nextStep() {
    if (validateCurrentStep()) {
        const sections = document.querySelectorAll('.section');
        sections[currentStep].classList.remove('active');
        
        // Only increment if we haven't reached the last step
        if (currentStep < 8) {
            currentStep++;
        }
        
        if (currentStep === 7) {
            updateSummary();
        }
        
        sections[currentStep].classList.add('active');
    }
}

function prevStep() {
    const sections = document.querySelectorAll('.section');
    sections[currentStep].classList.remove('active');
    
    if (currentStep > 1) {
        currentStep--;
    }
    
    sections[currentStep].classList.add('active');
}

function goToStep(stepNumber) {
    const sections = document.querySelectorAll('.section');
    sections[currentStep].classList.remove('active');
    currentStep = stepNumber;
    sections[currentStep].classList.add('active');
}

function validateCurrentStep() {
    switch(currentStep) {
        case 1:
            const name = document.getElementById('fullName').value;
            const mobile = document.getElementById('mobile').value;
            if (!name || !mobile || mobile.length !== 10) {
                alert('Please enter valid name and 10-digit mobile number');
                return false;
            }
            formData.fullName = name;
            formData.mobile = mobile;
            formData.email = document.getElementById('email').value;
            return true;
            
        case 2:
            if (!formData.propertyType) {
                alert('Please select a property type');
                return false;
            }
            return true;
            
        case 3:
            const state = document.getElementById('state').value;
            const city = document.getElementById('city').value;
            const area = document.getElementById('area').value;
            if (!state || !city || !area) {
                alert('Please fill all location details');
                return false;
            }
            formData.state = state;
            formData.city = city;
            formData.area = area;
            return true;
            
        case 4:
            const minArea = document.getElementById('minArea').value;
            const maxArea = document.getElementById('maxArea').value;
            if (!minArea || !maxArea || parseFloat(minArea) >= parseFloat(maxArea)) {
                alert('Please enter valid area range');
                return false;
            }
            formData.minArea = minArea;
            formData.maxArea = maxArea;
            return true;
            
        case 5:
            formData.minBudget = document.getElementById('minBudget').value;
            formData.maxBudget = document.getElementById('maxBudget').value;
            return true;
            
        case 6:
            const preferences = [];
            for (let i = 1; i <= 5; i++) {
                if (document.getElementById(`pref${i}`).checked) {
                    preferences.push(document.getElementById(`pref${i}`).nextElementSibling.nextElementSibling.textContent);
                }
            }
            formData.preferences = preferences;
            return true;
            
        default:
            return true;
    }
}

// Property Type Selection
function selectPropertyType(type) {
    formData.propertyType = type;
    
    // Visual feedback
    document.querySelectorAll('.property-card').forEach(card => {
        card.classList.remove('selected');
    });
    event.currentTarget.classList.add('selected');
    
    setTimeout(() => nextStep(), 500);
}

// Location Management
function populateStates() {
    const stateSelect = document.getElementById('state');
    stateSelect.innerHTML = '<option value="">Select District</option>';
    
    Object.keys(locationData).sort().forEach(district => {
        const option = document.createElement('option');
        option.value = district;
        option.textContent = district;
        stateSelect.appendChild(option);
    });
}

function loadCities() {
    const district = document.getElementById('state').value;
    const citySelect = document.getElementById('city');
    citySelect.innerHTML = '<option value="">Select Taluk</option>';
    
    if (district && locationData[district]) {
        locationData[district].forEach(taluk => {
            const option = document.createElement('option');
            option.value = taluk;
            option.textContent = taluk;
            citySelect.appendChild(option);
        });
    }
}

function loadAreas() {
    // Enable the village/locality input
    document.getElementById('area').disabled = false;
}

// Measurement Unit Selection
function selectUnit(unit) {
    formData.measurementUnit = unit;
    
    document.querySelectorAll('.toggle-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.currentTarget.classList.add('active');
}

// Budget Management
function updateBudget() {
    const minBudget = parseInt(document.getElementById('minBudget').value);
    const maxBudget = parseInt(document.getElementById('maxBudget').value);
    
    // Ensure min doesn't exceed max
    if (minBudget > maxBudget) {
        document.getElementById('minBudget').value = maxBudget;
    }
    
    document.getElementById('minBudgetDisplay').textContent = formatIndianCurrency(minBudget);
    document.getElementById('maxBudgetDisplay').textContent = formatIndianCurrency(maxBudget);
}

function formatIndianCurrency(amount) {
    const crore = 10000000;
    const lakh = 100000;
    
    if (amount >= crore) {
        return (amount / crore).toFixed(2) + ' Cr';
    } else if (amount >= lakh) {
        return (amount / lakh).toFixed(2) + ' L';
    } else {
        return amount.toLocaleString('en-IN');
    }
}

// Summary Update
function updateSummary() {
    document.getElementById('summaryName').textContent = formData.fullName;
    document.getElementById('summaryMobile').textContent = '+91 ' + formData.mobile;
    
    const typeMap = {
        'residential': 'Residential Plot',
        'commercial': 'Commercial Plot',
        'agricultural': 'Agricultural Land'
    };
    document.getElementById('summaryType').textContent = typeMap[formData.propertyType] || '-';
    
    document.getElementById('summaryLocation').textContent = 
        `${formData.area}, ${formData.city}, ${formData.state}, Karnataka`;
    
    document.getElementById('summaryArea').textContent = 
        `${formData.minArea} - ${formData.maxArea} ${formData.measurementUnit.toUpperCase()}`;
    
    document.getElementById('summaryBudget').textContent = 
        `₹${formatIndianCurrency(formData.minBudget)} - ₹${formatIndianCurrency(formData.maxBudget)}`;
}

// Edit Details
function editDetails() {
    goToStep(1);
}

// Send Enquiry
function sendEnquiry() {
    console.log('Sending enquiry to owner:', formData);
    
    // Prepare WhatsApp message
    const whatsappNumber = '918970709475'; // Rajashekarappa C's WhatsApp number
    const message = `*New Property Enquiry*%0A%0A` +
        `*Name:* ${formData.fullName}%0A` +
        `*Mobile:* +91 ${formData.mobile}%0A` +
        `*Email:* ${formData.email || 'Not provided'}%0A%0A` +
        `*Property Type:* ${formData.propertyType}%0A` +
        `*Location:* ${formData.area}, ${formData.city}, ${formData.state}, Karnataka%0A` +
        `*Area Range:* ${formData.minArea} - ${formData.maxArea} ${formData.measurementUnit.toUpperCase()}%0A` +
        `*Budget Range:* ₹${formatIndianCurrency(formData.minBudget)} - ₹${formatIndianCurrency(formData.maxBudget)}%0A%0A` +
        `*Preferences:*%0A${formData.preferences.length > 0 ? formData.preferences.join('%0A') : 'None selected'}`;
    
    // Open WhatsApp
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank');
    
    // Prepare email
    const ownerEmail = 'rajashekarappa02@gmail.com'; // Rajashekarappa C's email
    const emailSubject = encodeURIComponent('New Property Enquiry - Premium Estates Karnataka');
    const emailBody = encodeURIComponent(
        `New Property Enquiry\n\n` +
        `Client Details:\n` +
        `Name: ${formData.fullName}\n` +
        `Mobile: +91 ${formData.mobile}\n` +
        `Email: ${formData.email || 'Not provided'}\n\n` +
        `Property Requirements:\n` +
        `Property Type: ${formData.propertyType}\n` +
        `Location: ${formData.area}, ${formData.city}, ${formData.state}, Karnataka\n` +
        `Area Range: ${formData.minArea} - ${formData.maxArea} ${formData.measurementUnit.toUpperCase()}\n` +
        `Budget Range: ₹${formatIndianCurrency(formData.minBudget)} - ₹${formatIndianCurrency(formData.maxBudget)}\n\n` +
        `Preferences:\n${formData.preferences.length > 0 ? formData.preferences.join('\n') : 'None selected'}`
    );
    
    // Open email client
    window.open(`mailto:${ownerEmail}?subject=${emailSubject}&body=${emailBody}`, '_blank');
    
    // Show success page
    setTimeout(() => {
        goToStep(9);
    }, 1000);
}

// Confirm Submission (kept for backward compatibility)
function confirmSubmit() {
    sendEnquiry();
}

// Schedule Visit
function scheduleVisit() {
    console.log('Scheduling site visit for:', formData);
    goToStep(9);
}
