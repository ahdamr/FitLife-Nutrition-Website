let tempStorageData = null; 

function validateAndNext(currentStep, nextStepNumber) {
    const currentStepContainer = document.querySelector('.form-step.step-' + currentStep);
    
    const requiredInputs = currentStepContainer.querySelectorAll('input[required], select[required]');
    let allValid = true;

    requiredInputs.forEach(input => {
        if (!input.checkValidity()) {
            allValid = false;
            input.reportValidity(); 
        }
    });

    if (currentStep === 2 && allValid) {
        allValid = validateStepTwo();
    }

    if (allValid) {
        goToStep(nextStepNumber);
    }
}

function goToStep(stepNumber) {
    document.querySelectorAll('.form-step').forEach(step => step.classList.remove('active'));
    document.querySelector('.form-step.step-' + stepNumber).classList.add('active');

    document.querySelectorAll('.progress-sidebar .step').forEach((stepEl, index) => {
        if (index < stepNumber) {
            stepEl.classList.add('active');
        } else {
            stepEl.classList.remove('active');
        }
    });
}

function displayError(message) {
    const errorNode = document.getElementById('formError');
    if (errorNode) {
        errorNode.textContent = message;
    } else {
        alert(message);
    }
}

function clearError() {
    displayError('');
}

function validateStepTwo() {
    clearError();

    const ageInput = document.getElementById('age');
    const heightInput = document.getElementById('height');
    const currentWeightInput = document.getElementById('currentWeight');
    const targetWeightInput = document.getElementById('targetWeight');
    const goalInput = document.querySelector('input[name="mainGoal"]:checked');

    const age = parseInt(ageInput.value, 10);
    const height = parseFloat(heightInput.value);
    const currentWeight = parseFloat(currentWeightInput.value);
    const targetWeightValue = targetWeightInput.value.trim();
    const targetWeight = targetWeightValue === '' ? null : parseFloat(targetWeightValue);
    const goal = goalInput ? goalInput.value : '';

    if (isNaN(age) || age < 10 || age > 100) {
        displayError('Age must be between 10 and 100 years');
        ageInput.focus();
        return false;
    }

    if (isNaN(height) || height < 50 || height > 250) {
        displayError('Height must be between 50 and 250 cm');
        heightInput.focus();
        return false;
    }

    if (isNaN(currentWeight) || currentWeight < 40 || currentWeight > 270) {
        displayError('Current weight must be between 40 and 270 kg');
        currentWeightInput.focus();
        return false;
    }

    if (goal === 'gain_weight') {
        if (targetWeight === null || isNaN(targetWeight)) {
            displayError('For weight gain, please enter a target weight');
            targetWeightInput.focus();
            return false;
        }
        if (targetWeight <= currentWeight) {
            displayError('Target weight for gain must be higher than current weight');
            targetWeightInput.focus();
            return false;
        }
        if (targetWeight > 270) {
            displayError('Target weight must be 270 kg or less');
            targetWeightInput.focus();
            return false;
        }
    }

    if (goal === 'lose_fat') {
        if (targetWeight === null || isNaN(targetWeight)) {
            displayError('For fat loss, please enter a target weight');
            targetWeightInput.focus();
            return false;
        }
        if (targetWeight >= currentWeight) {
            displayError('Target weight for fat loss must be lower than current weight');
            targetWeightInput.focus();
            return false;
        }
        if (targetWeight < 40) {
            displayError('Target weight must be 40 kg or above');
            targetWeightInput.focus();
            return false;
        }
    }

    if (targetWeight !== null && (targetWeight < 40 || targetWeight > 270)) {
        displayError('Target weight must be between 40 and 270 kg');
        targetWeightInput.focus();
        return false;
    }

    clearError();
    return true;
}

function prevStep(stepNumber) {
    goToStep(stepNumber);
}


document.getElementById('onboardingForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const currentStepContainer = document.querySelector('.form-step.step-4');
    const requiredInputs = currentStepContainer.querySelectorAll('input[required], select[required]');
    let lastStepValid = true;

    requiredInputs.forEach(input => {
        if (!input.checkValidity()) {
            lastStepValid = false;
            input.reportValidity();
        }
    });

    if (!lastStepValid) return;

    if (!validateStepTwo()) return;

    const weightVal = parseFloat(document.getElementById('currentWeight').value);
    const heightVal = parseFloat(document.getElementById('height').value);
    const ageVal = parseInt(document.getElementById('age').value, 10);
    const targetWeightVal = parseFloat(document.getElementById('targetWeight').value);

    if (weightVal <= 0 || heightVal <= 0 || ageVal <= 0 || targetWeightVal <= 0) {
        alert("Please enter correct numbers greater than zero for weight, height, and age!");
        return; 
    }
    
    tempStorageData = {
        
        fullName: document.getElementById('fullName').value,
        age: document.getElementById('age').value,
        gender: document.getElementById('gender').value,
        height: document.getElementById('height').value,
        currentWeight: document.getElementById('currentWeight').value,
        targetWeight: document.getElementById('targetWeight').value,
        dietType: document.getElementById('dietType').value,
        activityLevel: document.getElementById('activityLevel').value
    };

    try { console.log('onboarding: tempStorageData', tempStorageData); } catch(e) {}

    const name = tempStorageData.fullName;
    const goal = document.querySelector('input[name="mainGoal"]:checked').value;
    const weight = parseFloat(tempStorageData.currentWeight);
    const height = parseFloat(tempStorageData.height) || 170;
    const age = parseInt(tempStorageData.age);
    const activity = tempStorageData.activityLevel;

    let bmr = (10 * weight) + (6.25 * height) - (5 * age);
    if (tempStorageData.gender === 'male') { bmr += 5; } else { bmr -= 161; }

    let tdee = bmr * 1.2;
    if (activity === 'light') tdee = bmr * 1.375;
    if (activity === 'moderate') tdee = bmr * 1.55;

    let targetCalories = Math.round(tdee);
    let dietRecommendation = "";
    
    if (goal === 'lose_fat') {
        targetCalories -= 450; 
        dietRecommendation = "A calorie deficit diet for weight loss (high protein to protect muscle).";
    } else if (goal === 'gain_weight') {
        targetCalories += 400; 
        dietRecommendation = "A calorie surplus system for healthy weight gain and muscle growth.";
    } else {
        dietRecommendation = "A balanced system for maintaining current weight and building fitness.";
    }

    StorageManager.saveTargetCalories(targetCalories);

    // Auto-save profile and health stats so data is stored without requiring the prompt
    try {
        if (typeof StorageManager !== 'undefined' && StorageManager.saveNutritionProfile) {
            StorageManager.saveNutritionProfile(tempStorageData);
        }
        if (typeof StorageManager !== 'undefined' && StorageManager.saveHealthStats) {
            StorageManager.saveHealthStats(
                null,
                tempStorageData.currentWeight,
                tempStorageData.fullName,
                tempStorageData.age,
                tempStorageData.gender,
                tempStorageData.height
            );
        }
        try { console.log('onboarding: auto-saved profile and health stats'); } catch(e) {}
    } catch (err) {
        try { console.error('onboarding: auto-save error', err); } catch(e) {}
    }

    try { console.log('onboarding: targetCalories', targetCalories); } catch(e) {}

    const reportOutput = document.getElementById('reportOutput');
    reportOutput.innerHTML = `
        <strong> Hello captain${name}، Your nutritional profile has been analyzed:</strong><br><br>
        1: <strong> Suggested daily calories:</strong> ${targetCalories} calories.<br>
        2: <strong>Dietary guidelines:</strong> ${dietRecommendation}<br>
    `;

    document.getElementById('resultModal').style.display = 'flex';
});

// Save prompt removed: auto-save is performed during submit, no manual save handler needed.

function closeResultWindow() {
    document.getElementById('resultModal').style.display = 'none';
    
    window.location.href = '../home/home.html';
}

document.addEventListener("DOMContentLoaded", function() {
    const numericInputs = ['currentWeight', 'targetWeight', 'height', 'age'];
    
    numericInputs.forEach(id => {
        const inputElement = document.getElementById(id);
        if (inputElement) {
            inputElement.addEventListener('input', function() {
                if (this.value !== '' && parseFloat(this.value) <= 0) {
                    this.value = '';
                }
            });
        }
    });
});


