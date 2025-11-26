let currentStep = 1;
const totalSteps = 3;

function updateProgress() {
    const progress = ((currentStep - 1) / totalSteps) * 100;
    document.getElementById('progress').style.width = `${progress}%`;
}

function showStep(step) {
    document.querySelectorAll('.form-step').forEach(el => el.classList.remove('active'));

    if (step === 'success') {
        document.querySelector('[data-step="success"]').classList.add('active');
        document.getElementById('progress').style.width = '100%';
        return;
    }

    document.querySelector(`[data-step="${step}"]`).classList.add('active');
    currentStep = step;
    updateProgress();
}

function nextStep(step) {
    // Simple validation could go here
    showStep(step);
}

function prevStep(step) {
    showStep(step);
}

function selectOption(element, inputName, value) {
    // Remove selected class from siblings
    const parent = element.parentElement;
    parent.querySelectorAll('.option-card').forEach(el => el.classList.remove('selected'));

    // Add selected class to clicked element
    element.classList.add('selected');

    // Update hidden input
    document.getElementById(`input-${inputName}`).value = value;
}

function submitForm() {
    // Simulate submission
    setTimeout(() => {
        showStep('success');
    }, 500);
}

// Initialize
updateProgress();
