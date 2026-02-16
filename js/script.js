document.addEventListener('DOMContentLoaded', () => {
    // === Theme Toggle ===
    const themeToggle = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;
    const SAVED_THEME = localStorage.getItem('theme') || 'dark';

    // Apply saved theme
    if (SAVED_THEME === 'light') {
        htmlElement.setAttribute('data-theme', 'light');
    }

    themeToggle.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });

    // === Mobile Menu ===
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (mobileBtn) {
        mobileBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // === Smooth Scroll ===
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            navLinks.classList.remove('active'); // Close mobile menu on click
            
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // === Tool Modal Interaction ===
    const toolCards = document.querySelectorAll('.tool-card');
    const modal = document.getElementById('tool-modal');
    const closeModal = document.querySelector('.close-modal');
    const modalTitle = document.getElementById('modal-tool-title');
    const dropZone = document.getElementById('drop-zone');
    const fileInput = document.getElementById('file-input');
    const fileSelectBtn = document.getElementById('file-select-btn');
    const processArea = document.getElementById('process-area');
    const processBtn = document.getElementById('process-btn');
    const cancelBtn = document.getElementById('cancel-btn');
    const progressBar = document.querySelector('.progress-fill');
    const progressText = document.querySelector('.progress-text');
    const fileListDisplay = document.getElementById('file-list');

    // Open Modal
    toolCards.forEach(card => {
        card.addEventListener('click', () => {
            const toolType = card.getAttribute('data-tool');
            
            // Set Modal content based on tool
            updateModalContent(toolType);
            
            modal.style.display = 'flex';
            setTimeout(() => modal.classList.add('show'), 10); // Fade in
            resetModal();
        });
    });

    // Close Modal
    function closeModalFunc() {
        modal.classList.remove('show');
        setTimeout(() => {
            modal.style.display = 'none';
        }, 300);
    }

    closeModal.addEventListener('click', closeModalFunc);
    window.addEventListener('click', (e) => {
        if (e.target === modal) closeModalFunc();
    });

    // Tool Content Map
    const toolInfo = {
        'convert': 'Convert PDF',
        'compress': 'Compress PDF',
        'merge': 'Merge PDFs',
        'split': 'Split PDF',
        'edit': 'Edit PDF',
        'protect': 'Protect PDF'
    };

    function updateModalContent(type) {
        modalTitle.textContent = toolInfo[type] || 'PDF Tool';
    }

    function resetModal() {
        dropZone.style.display = 'block';
        processArea.classList.add('hidden');
        fileListDisplay.innerHTML = '';
        progressBar.style.width = '0%';
        progressText.textContent = 'Processing...';
        processBtn.disabled = false;
        processBtn.textContent = 'Process';
        fileInput.value = ''; // Reset input
    }

    // === File Upload Logic ===
    fileSelectBtn.addEventListener('click', () => fileInput.click());

    fileInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            handleFiles(e.target.files);
        }
    });

    // Drag and Drop
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
        dropZone.addEventListener(eventName, preventDefaults, false);
    });

    function preventDefaults(e) {
        e.preventDefault();
        e.stopPropagation();
    }

    ['dragenter', 'dragover'].forEach(eventName => {
        dropZone.addEventListener(eventName, () => dropZone.classList.add('dragover'), false);
    });

    ['dragleave', 'drop'].forEach(eventName => {
        dropZone.addEventListener(eventName, () => dropZone.classList.remove('dragover'), false);
    });

    dropZone.addEventListener('drop', (e) => {
        const dt = e.dataTransfer;
        const files = dt.files;
        handleFiles(files);
    });

    function handleFiles(files) {
        // Show process area, hide drop zone
        dropZone.style.display = 'none';
        processArea.classList.remove('hidden');
        
        // Display file names
        const fileArray = Array.from(files);
        fileListDisplay.innerHTML = `
            <div style="margin-bottom: 1rem; color: var(--text-main);">
                <strong>Files selected:</strong><br>
                ${fileArray.map(f => `<span style="display:block; font-size: 0.9em; color: var(--text-muted); margin-top:0.2rem;">📄 ${f.name} (${formatBytes(f.size)})</span>`).join('')}
            </div>
        `;
    }

    // === Process Simulation ===
    processBtn.addEventListener('click', () => {
        processBtn.disabled = true;
        processBtn.textContent = 'Processing...';
        document.getElementById('progress-container').classList.remove('hidden');
        
        // Simulate progress
        let width = 0;
        const interval = setInterval(() => {
            if (width >= 100) {
                clearInterval(interval);
                progressText.textContent = 'Complete! Your file is ready.';
                processBtn.textContent = 'Download File';
                processBtn.disabled = false;
                
                // Reset for "Download" action (mock)
                processBtn.onclick = () => {
                     alert("In a real environment, your file would download now!");
                     closeModalFunc();
                };
            } else {
                width += Math.random() * 10; // Randomize progress speed
                if (width > 100) width = 100;
                progressBar.style.width = width + '%';
            }
        }, 200);
    });

    cancelBtn.addEventListener('click', () => {
        resetModal();
    });

    // Helper: Format Bytes
    function formatBytes(bytes, decimals = 2) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const dm = decimals < 0 ? 0 : decimals;
        const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
    }
    
    // === Scroll Effect for Navbar ===
    window.addEventListener('scroll', () => {
        const nav = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            nav.style.boxShadow = 'var(--shadow-sm)';
        } else {
            nav.style.boxShadow = 'none';
        }
    });
});
