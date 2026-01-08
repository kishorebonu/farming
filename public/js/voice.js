// Voice guidance and speech recognition functionality
let recognition = null;
let isListening = false;
let voiceGuidanceEnabled = localStorage.getItem('voiceGuidance') === 'true' || false;

// Initialize speech recognition
function initSpeechRecognition() {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = currentLanguage === 'hi' ? 'hi-IN' : 'en-US';
        
        recognition.onresult = (event) => {
            if (event.results.length > 0 && event.results[0].length > 0) {
                const transcript = event.results[0][0].transcript;
                handleVoiceInput(transcript);
            }
        };
        
        recognition.onerror = (event) => {
            console.error('Speech recognition error:', event.error);
            stopListening();
            speakText('Sorry, I could not understand. Please try again.');
        };
        
        recognition.onend = () => {
            stopListening();
        };
    } else {
        console.warn('Speech recognition not supported in this browser');
    }
}

// Initialize on page load
if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', () => {
        initSpeechRecognition();
    });
}

function startVoiceInput(elementId) {
    if (!recognition) {
        alert('Voice input is not supported in your browser. Please type manually.');
        return;
    }
    
    if (isListening) {
        stopListening();
        return;
    }
    
    const targetElement = document.getElementById(elementId);
    if (!targetElement) {
        console.error('Element not found:', elementId);
        return;
    }
    
    // Store which element we're listening for
    recognition.targetElement = elementId;
    
    recognition.start();
    isListening = true;
    updateVoiceButton();
    
    // Visual feedback
    targetElement.style.border = '3px solid #4caf50';
    targetElement.focus();
}

// Expose globally
window.startVoiceInput = startVoiceInput;

function handleVoiceInput(transcript) {
    if (!recognition || !recognition.targetElement) return;
    
    const elementId = recognition.targetElement;
    const targetElement = document.getElementById(elementId);
    
    if (targetElement) {
        if (targetElement.type === 'number') {
            // Extract numbers from transcript
            const numbers = transcript.match(/\d+/g);
            if (numbers) {
                targetElement.value = numbers.join('');
            }
        } else {
            targetElement.value = transcript;
        }
        
        // Trigger input event
        targetElement.dispatchEvent(new Event('input', { bubbles: true }));
        
        // Reset border
        setTimeout(() => {
            targetElement.style.border = '';
        }, 1000);
    }
    
    speakText('Got it!');
}

function stopListening() {
    if (recognition && isListening) {
        recognition.stop();
        isListening = false;
        updateVoiceButton();
        
        // Reset border of active element
        document.querySelectorAll('.form-input').forEach(input => {
            input.style.border = '';
        });
    }
}

function updateVoiceButton() {
    const voiceBtn = document.getElementById('voice-btn');
    if (voiceBtn) {
        if (isListening) {
            voiceBtn.classList.add('listening');
            voiceBtn.textContent = '🔴';
        } else {
            voiceBtn.classList.remove('listening');
            voiceBtn.textContent = '🔊';
        }
    }
}

// Text-to-speech
function speakText(text, lang = null) {
    if (!voiceGuidanceEnabled && !isListening) return;
    
    if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = lang || (currentLanguage === 'hi' ? 'hi-IN' : 'en-US');
        utterance.rate = 0.9;
        utterance.pitch = 1;
        utterance.volume = 1;
        
        speechSynthesis.speak(utterance);
    }
}

function toggleVoiceGuidance() {
    voiceGuidanceEnabled = !voiceGuidanceEnabled;
    localStorage.setItem('voiceGuidance', voiceGuidanceEnabled.toString());
    
    if (voiceGuidanceEnabled) {
        speakText('Voice guidance enabled');
        alert('Voice guidance is now enabled. I will help guide you through the form.');
    } else {
        speakText('Voice guidance disabled');
        alert('Voice guidance is now disabled.');
    }
}

// Auto-guide through forms
function guideFormStep(stepName) {
    if (!voiceGuidanceEnabled) return;
    
    const guidance = {
        farmerName: 'Please say your name clearly',
        phone: 'Please enter your phone number',
        location: 'Please say your village or location name',
        cropName: 'What is the name of your crop?',
        price: 'What price do you want per kilogram?'
    };
    
    const text = guidance[stepName] || `Please fill ${stepName}`;
    speakText(text);
}

// Initialize voice guidance on form focus
if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', () => {
        const formInputs = document.querySelectorAll('.form-input');
        formInputs.forEach(input => {
            input.addEventListener('focus', () => {
                const fieldName = input.id || input.name;
                guideFormStep(fieldName);
            });
        });
    });
}
