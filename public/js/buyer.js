// Buyer page functionality
let allCrops = [];
let filteredCrops = [];

document.addEventListener('DOMContentLoaded', () => {
    loadCrops();
});

// Load crops from API
async function loadCrops() {
    const loadingMessage = document.getElementById('loading-message');
    const errorMessage = document.getElementById('error-message');
    const cropsGrid = document.getElementById('crops-grid');
    const emptyState = document.getElementById('empty-state');
    
    loadingMessage.style.display = 'block';
    errorMessage.style.display = 'none';
    cropsGrid.innerHTML = '';
    
    try {
        const response = await fetch('/api/crops');
        
        if (!response.ok) {
            throw new Error('Failed to load crops');
        }
        
        allCrops = await response.json();
        
        // Filter only available crops
        allCrops = allCrops.filter(crop => crop.status === 'available');
        
        loadingMessage.style.display = 'none';
        
        if (allCrops.length === 0) {
            emptyState.style.display = 'block';
            cropsGrid.style.display = 'none';
        } else {
            emptyState.style.display = 'none';
            cropsGrid.style.display = 'grid';
            filteredCrops = allCrops;
            displayCrops(filteredCrops);
        }
    } catch (error) {
        console.error('Error loading crops:', error);
        loadingMessage.style.display = 'none';
        errorMessage.style.display = 'block';
        errorMessage.textContent = `Error loading crops: ${error.message}`;
    }
}

// Display crops in grid
function displayCrops(crops) {
    const cropsGrid = document.getElementById('crops-grid');
    cropsGrid.innerHTML = '';
    
    if (crops.length === 0) {
        const emptyState = document.getElementById('empty-state');
        emptyState.style.display = 'block';
        cropsGrid.style.display = 'none';
        return;
    }
    
    const emptyState = document.getElementById('empty-state');
    emptyState.style.display = 'none';
    cropsGrid.style.display = 'grid';
    
    crops.forEach(crop => {
        const cropCard = createCropCard(crop);
        cropsGrid.appendChild(cropCard);
    });
}

// Create crop card element
function createCropCard(crop) {
    const card = document.createElement('div');
    card.className = 'crop-card';
    
    // Crop image (use first photo or placeholder)
    const imageSrc = crop.photos && crop.photos.length > 0 
        ? crop.photos[0] 
        : '/images/placeholder-crop.jpg';
    
    // Badges
    let badgesHtml = '';
    if (crop.isOrganic) {
        badgesHtml += '<span class="badge badge-organic">🌱 Organic</span>';
    }
    if (crop.isSustainable) {
        badgesHtml += '<span class="badge badge-sustainable">♻️ Sustainable</span>';
    }
    
    card.innerHTML = `
        <img src="${imageSrc}" alt="${crop.name}" class="crop-image" 
             onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22200%22 height=%22200%22%3E%3Crect fill=%22%23e0e0e0%22 width=%22200%22 height=%22200%22/%3E%3Ctext fill=%22%23999%22 font-family=%22sans-serif%22 font-size=%2218%22 dy=%2210.5%22 font-weight=%22bold%22 x=%2250%25%22 y=%2250%25%22 text-anchor=%22middle%22%3E🌾 Crop Image%3C/text%3E%3C/svg%3E'">
        <div class="crop-info">
            <h3 class="crop-name">${escapeHtml(crop.name)}</h3>
            <p class="crop-farmer">👨‍🌾 ${escapeHtml(crop.farmerName)} • ${escapeHtml(crop.location)}</p>
            <div class="crop-price">₹${crop.price} <span style="font-size: 16px; color: #666;">per Kg</span></div>
            <div class="crop-badges">${badgesHtml}</div>
            ${crop.description ? `<p style="color: #666; margin-bottom: 15px; font-size: 14px;">${escapeHtml(crop.description)}</p>` : ''}
            <button class="contact-btn" onclick="showContactModal('${crop.id}')">📞 Contact Farmer</button>
        </div>
    `;
    
    return card;
}

// Filter crops
function filterCrops(filterType) {
    // Update filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.filter === filterType) {
            btn.classList.add('active');
        }
    });
    
    // Apply filter
    if (filterType === 'all') {
        filteredCrops = allCrops;
    } else if (filterType === 'organic') {
        filteredCrops = allCrops.filter(crop => crop.isOrganic);
    } else if (filterType === 'sustainable') {
        filteredCrops = allCrops.filter(crop => crop.isSustainable);
    }
    
    displayCrops(filteredCrops);
}

// Show contact modal
function showContactModal(cropId) {
    const crop = allCrops.find(c => c.id === cropId);
    if (!crop) return;
    
    const modal = document.getElementById('contact-modal');
    const cropName = document.getElementById('modal-crop-name');
    const cropInfo = document.getElementById('modal-crop-info');
    
    cropName.textContent = crop.name;
    
    let infoHtml = `
        <div style="margin-bottom: 20px;">
            <p style="font-size: 18px; margin-bottom: 10px;"><strong>Farmer:</strong> ${escapeHtml(crop.farmerName)}</p>
            <p style="font-size: 18px; margin-bottom: 10px;"><strong>📞 Phone:</strong> <a href="tel:${crop.phone}" style="color: #2d8659; text-decoration: none;">${escapeHtml(crop.phone)}</a></p>
            <p style="font-size: 18px; margin-bottom: 10px;"><strong>📍 Location:</strong> ${escapeHtml(crop.location)}</p>
            <p style="font-size: 20px; margin: 15px 0;"><strong>Price:</strong> ₹${crop.price} per Kg</p>
    `;
    
    if (crop.description) {
        infoHtml += `<p style="margin: 15px 0; color: #666;">${escapeHtml(crop.description)}</p>`;
    }
    
    if (crop.isOrganic || crop.isSustainable) {
        infoHtml += '<div style="margin: 15px 0;">';
        if (crop.isOrganic) {
            infoHtml += '<span class="badge badge-organic">🌱 Organic</span> ';
        }
        if (crop.isSustainable) {
            infoHtml += '<span class="badge badge-sustainable">♻️ Sustainable</span>';
        }
        infoHtml += '</div>';
    }
    
    infoHtml += '</div>';
    
    cropInfo.innerHTML = infoHtml;
    modal.style.display = 'flex';
}

function closeContactModal() {
    const modal = document.getElementById('contact-modal');
    modal.style.display = 'none';
}

// Close modal on outside click
document.addEventListener('click', (e) => {
    const modal = document.getElementById('contact-modal');
    if (e.target === modal) {
        closeContactModal();
    }
});

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Expose functions globally
window.filterCrops = filterCrops;
window.showContactModal = showContactModal;
window.closeContactModal = closeContactModal;
