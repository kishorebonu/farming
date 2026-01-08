// Farmer page functionality
document.addEventListener('DOMContentLoaded', () => {
    initializeCropTypeSelection();
    initializePhotoUpload();
    initializeFormSubmission();
});

// Crop type selection
function initializeCropTypeSelection() {
    const cropTypeButtons = document.querySelectorAll('.crop-type-btn');
    const cropTypeInput = document.getElementById('cropType');
    
    cropTypeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove selected class from all buttons
            cropTypeButtons.forEach(b => b.classList.remove('selected'));
            
            // Add selected class to clicked button
            btn.classList.add('selected');
            
            // Set hidden input value
            cropTypeInput.value = btn.dataset.type;
        });
    });
}

// Photo upload and preview
function initializePhotoUpload() {
    const photoInput = document.getElementById('photos');
    const photoPreview = document.getElementById('photo-preview');
    let selectedFiles = [];
    
    photoInput.addEventListener('change', (e) => {
        const files = Array.from(e.target.files);
        
        // Limit to 5 photos
        if (selectedFiles.length + files.length > 5) {
            showMessage('Maximum 5 photos allowed', 'error');
            return;
        }
        
        files.forEach(file => {
            if (file.size > 10 * 1024 * 1024) { // 10MB limit
                showMessage('Photo size should be less than 10MB', 'error');
                return;
            }
            
            selectedFiles.push(file);
            
            const reader = new FileReader();
            reader.onload = (event) => {
                const previewItem = document.createElement('div');
                previewItem.className = 'photo-preview-item';
                
                const img = document.createElement('img');
                img.src = event.target.result;
                img.alt = 'Crop photo';
                
                const removeBtn = document.createElement('button');
                removeBtn.className = 'remove-photo';
                removeBtn.innerHTML = '×';
                removeBtn.type = 'button';
                removeBtn.onclick = () => {
                    selectedFiles = selectedFiles.filter(f => f !== file);
                    previewItem.remove();
                    updatePhotoInput();
                };
                
                previewItem.appendChild(img);
                previewItem.appendChild(removeBtn);
                photoPreview.appendChild(previewItem);
            };
            
            reader.readAsDataURL(file);
        });
        
        updatePhotoInput();
    });
    
    function updatePhotoInput() {
        const dt = new DataTransfer();
        selectedFiles.forEach(file => dt.items.add(file));
        photoInput.files = dt.files;
    }
}

// Form submission
function initializeFormSubmission() {
    const form = document.getElementById('crop-form');
    
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Validate crop type selection
        const cropType = document.getElementById('cropType').value;
        if (!cropType) {
            showMessage('Please select a crop type', 'error');
            return;
        }
        
        // Validate photos
        const photoInput = document.getElementById('photos');
        if (photoInput.files.length === 0) {
            const confirmed = confirm('You haven\'t uploaded any photos. Continue anyway?');
            if (!confirmed) {
                return;
            }
        }
        
        // Show loading
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.disabled = true;
        submitBtn.textContent = '⏳ Uploading...';
        
        // Prepare form data
        const formData = new FormData(form);
        
        try {
            const response = await fetch('/api/crops', {
                method: 'POST',
                body: formData
            });
            
            const result = await response.json();
            
            if (response.ok && result.success) {
                showMessage('✅ Your crop has been listed successfully!', 'success');
                
                // Reset form after 2 seconds
                setTimeout(() => {
                    form.reset();
                    document.getElementById('photo-preview').innerHTML = '';
                    document.querySelectorAll('.crop-type-btn').forEach(btn => {
                        btn.classList.remove('selected');
                    });
                    submitBtn.disabled = false;
                    submitBtn.textContent = originalText;
                    
                    // Optionally redirect to buyer page
                    if (confirm('View your listing in the marketplace?')) {
                        window.location.href = '/buyer.html';
                    }
                }, 2000);
            } else {
                throw new Error(result.error || 'Failed to list crop');
            }
        } catch (error) {
            console.error('Error:', error);
            showMessage(`❌ Error: ${error.message}`, 'error');
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
        }
    });
}

// Show message
function showMessage(text, type = 'success') {
    const container = document.getElementById('message-container');
    if (!container) return;
    
    const message = document.createElement('div');
    message.className = `message message-${type}`;
    message.textContent = text;
    
    container.innerHTML = '';
    container.appendChild(message);
    
    // Scroll to message
    message.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    
    // Auto-hide after 5 seconds
    setTimeout(() => {
        message.style.opacity = '0';
        setTimeout(() => message.remove(), 300);
    }, 5000);
}
