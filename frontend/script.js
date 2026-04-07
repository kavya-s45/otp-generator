document.addEventListener('DOMContentLoaded', () => {
    const generateBtn = document.getElementById('generate-btn');
    const lengthSelect = document.getElementById('length-select');
    const otpDisplay = document.getElementById('otp-display');
    const copyBtn = document.getElementById('copy-btn');
    const btnText = document.getElementById('btn-text');
    const spinner = document.getElementById('spinner');
    const toast = document.getElementById('toast');

    let currentOtp = '';

    // Check if the backend is running
    const API_URL = 'http://localhost:3000/otp';

    generateBtn.addEventListener('click', async () => {
        const length = lengthSelect.value;
        
        // Update UI to loading state
        generateBtn.disabled = true;
        btnText.textContent = 'Generating...';
        spinner.classList.remove('hidden');
        otpDisplay.classList.add('opacity-30', 'scale-95');
        copyBtn.disabled = true; // Disable copy while fetching

        try {
            const response = await fetch(`${API_URL}?length=${length}`);
            
            if (!response.ok) {
                throw new Error(`Server error: ${response.status}`);
            }
            
            const data = await response.json();
            currentOtp = data.otp;
            
            // Format OTP for display (no extra spaces needed if we use CSS letter-spacing, but let's keep it clean)
            setTimeout(() => {
                otpDisplay.textContent = currentOtp;
                otpDisplay.classList.remove('opacity-30', 'scale-95');
                copyBtn.disabled = false; // Enable copy button
            }, 100);

        } catch (error) {
            console.error('Error generating OTP:', error);
            otpDisplay.textContent = 'Error';
            otpDisplay.classList.remove('opacity-30', 'scale-95');
            
            // Show error in toast
            showToast('Failed to connect to server. Is it running?', true);
        } finally {
            // Restore button state
            generateBtn.disabled = false;
            btnText.textContent = 'Generate OTP';
            spinner.classList.add('hidden');
        }
    });

    copyBtn.addEventListener('click', async () => {
        if (!currentOtp || copyBtn.disabled) return;

        try {
            await navigator.clipboard.writeText(currentOtp);
            showToast('OTP Copied Successfully!');
        } catch (err) {
            console.error('Failed to copy text: ', err);
            showToast('Failed to copy', true);
        }
    });

    let toastTimeout;
    function showToast(message, isError = false) {
        clearTimeout(toastTimeout);
        
        const toastText = toast.querySelector('span');
        const toastIcon = toast.querySelector('svg');
        const toastIconHolder = toast.querySelector('div.bg-green-500\\/20');
        
        toastText.textContent = message;
        
        if (isError) {
            toastIconHolder.classList.replace('bg-green-500/20', 'bg-red-500/20');
            toastIcon.classList.replace('text-green-400', 'text-red-400');
            toastIcon.innerHTML = `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12" />`;
        } else {
            toastIconHolder.classList.replace('bg-red-500/20', 'bg-green-500/20');
            toastIcon.classList.replace('text-red-400', 'text-green-400');
            toastIcon.innerHTML = `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7" />`;
        }
        
        toast.classList.add('toast-visible');
        
        toastTimeout = setTimeout(() => {
            toast.classList.remove('toast-visible');
        }, 3000);
    }
});
