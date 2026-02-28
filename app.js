// Receive - QR Code Generator for Base

document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('generateBtn').addEventListener('click', generateQR);
    document.getElementById('copyBtn').addEventListener('click', copyAddress);
    
    // Check for saved address
    const saved = localStorage.getItem('baseReceiveAddress');
    if (saved) {
        document.getElementById('addressInput').value = saved;
    }
});

function generateQR() {
    const address = document.getElementById('addressInput').value.trim();
    const qrSection = document.getElementById('qrSection');
    const error = document.getElementById('error');
    
    // Reset
    qrSection.classList.add('hidden');
    error.classList.add('hidden');
    
    // Validate
    if (!address || !/^0x[a-fA-F0-9]{40}$/.test(address)) {
        showError('Please enter a valid Base address (0x... 40 characters)');
        return;
    }
    
    // Save for next time
    localStorage.setItem('baseReceiveAddress', address);
    
    // Generate QR
    try {
        const canvas = document.getElementById('qrCanvas');
        QRCode.toCanvas(canvas, address, {
            width: 200,
            margin: 2,
            color: {
                dark: '#000000',
                light: '#ffffff'
            }
        });
        
        // Display address
        document.getElementById('displayAddress').textContent = 
            address.slice(0, 6) + '...' + address.slice(-4);
        
        qrSection.classList.remove('hidden');
    } catch (e) {
        showError('Error generating QR code');
    }
}

function copyAddress() {
    const address = document.getElementById('addressInput').value.trim();
    navigator.clipboard.writeText(address).then(() => {
        const btn = document.getElementById('copyBtn');
        btn.textContent = '✅ Copied!';
        setTimeout(() => {
            btn.textContent = '📋 Copy';
        }, 2000);
    });
}

function showError(msg) {
    const error = document.getElementById('error');
    error.textContent = msg;
    error.classList.remove('hidden');
}
