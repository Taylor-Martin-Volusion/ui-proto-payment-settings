// Payment Settings Dashboard JavaScript
class PaymentSettingsDashboard {
    constructor() {
        this.mobileNavOpen = false;
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.setupResponsiveLayout();
        this.initializeAnimations();
        this.setupModal();
    }

    setupEventListeners() {
        // Navigation menu clicks
        this.setupNavigationMenu();

        // Window resize handler
        window.addEventListener('resize', () => this.handleResize());

        // Mobile navigation toggle
        this.setupMobileNavigation();

        // Keyboard navigation
        this.setupKeyboardNavigation();
    }

    setupNavigationMenu() {
        const navLinks = document.querySelectorAll('.nav-link');
        
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                
                // Remove active class from all nav items
                document.querySelectorAll('.nav-item').forEach(item => {
                    item.classList.remove('active');
                });
                
                // Add active class to clicked item
                link.closest('.nav-item').classList.add('active');
                
                // Handle navigation based on href
                const href = link.getAttribute('href');
                this.handleNavigation(href);
                
                // Close mobile nav if open
                if (this.mobileNavOpen) {
                    this.toggleMobileNav();
                }
            });
        });
    }

    setupMobileNavigation() {
        // Create mobile menu toggle button for very small screens
        if (window.innerWidth <= 640) {
            this.createMobileMenuToggle();
        }
    }

    createMobileMenuToggle() {
        const navRight = document.querySelector('.nav-right');
        let mobileToggle = document.getElementById('mobileNavToggle');
        
        if (!mobileToggle) {
            mobileToggle = document.createElement('button');
            mobileToggle.id = 'mobileNavToggle';
            mobileToggle.className = 'nav-action-btn mobile-nav-toggle';
            mobileToggle.innerHTML = '<i class="fas fa-bars"></i>';
            mobileToggle.style.display = 'block';
            
            // Insert before user menu
            navRight.insertBefore(mobileToggle, navRight.firstChild);
            
            mobileToggle.addEventListener('click', () => this.toggleMobileNav());
        }
    }

    toggleMobileNav() {
        let overlay = document.querySelector('.mobile-nav-overlay');
        
        if (!overlay) {
            overlay = this.createMobileNavOverlay();
        }
        
        this.mobileNavOpen = !this.mobileNavOpen;
        
        if (this.mobileNavOpen) {
            overlay.classList.add('active');
        } else {
            overlay.classList.remove('active');
        }
    }

    createMobileNavOverlay() {
        const overlay = document.createElement('div');
        overlay.className = 'mobile-nav-overlay';
        
        const menuItems = [
            { href: '#dashboard', text: 'DASHBOARD' },
            { href: '#orders', text: 'ORDERS' },
            { href: '#customers', text: 'CUSTOMERS' },
            { href: '#inventory', text: 'INVENTORY' },
            { href: '#marketing', text: 'MARKETING' },
            { href: '#design', text: 'DESIGN' },
            { href: '#reports', text: 'REPORTS' },
            { href: '#settings', text: 'SETTINGS' }
        ];
        
        const mobileMenu = document.createElement('div');
        mobileMenu.className = 'mobile-nav-menu';
        
        menuItems.forEach(item => {
            const menuItem = document.createElement('div');
            menuItem.className = 'mobile-nav-item';
            
            const menuLink = document.createElement('a');
            menuLink.href = item.href;
            menuLink.className = 'mobile-nav-link';
            menuLink.textContent = item.text;
            
            if (item.href === '#settings') {
                menuLink.classList.add('active');
            }
            
            menuLink.addEventListener('click', (e) => {
                e.preventDefault();
                this.handleNavigation(item.href);
                this.toggleMobileNav();
                
                // Update active state
                document.querySelectorAll('.mobile-nav-link').forEach(link => {
                    link.classList.remove('active');
                });
                menuLink.classList.add('active');
            });
            
            menuItem.appendChild(menuLink);
            mobileMenu.appendChild(menuItem);
        });
        
        overlay.appendChild(mobileMenu);
        document.body.appendChild(overlay);
        
        return overlay;
    }

    handleNavigation(href) {
        // Update page title and content based on navigation
        const pageTitle = document.querySelector('.page-title');
        const contentBody = document.querySelector('.content-body');
        
        switch(href) {
            case '#settings':
                pageTitle.textContent = 'Payment Settings';
                this.loadPaymentSettingsContent();
                break;
            case '#dashboard':
                pageTitle.textContent = 'Dashboard';
                this.loadDashboardContent();
                break;
            case '#orders':
                pageTitle.textContent = 'Orders';
                this.loadOrdersContent();
                break;
            case '#customers':
                pageTitle.textContent = 'Customers';
                this.loadCustomersContent();
                break;
            case '#inventory':
                pageTitle.textContent = 'Inventory';
                this.loadInventoryContent();
                break;
            case '#marketing':
                pageTitle.textContent = 'Marketing';
                this.loadMarketingContent();
                break;
            case '#design':
                pageTitle.textContent = 'Design';
                this.loadDesignContent();
                break;
            case '#reports':
                pageTitle.textContent = 'Reports';
                this.loadReportsContent();
                break;
            default:
                this.loadPaymentSettingsContent();
        }
        
        // Add fade-in animation
        contentBody.classList.add('fade-in');
        setTimeout(() => contentBody.classList.remove('fade-in'), 300);
    }

    loadPaymentSettingsContent() {
        const contentBody = document.querySelector('.content-body');
        contentBody.innerHTML = `
            <div class="payment-settings-container">
                <!-- Payment Methods Section -->
                <div class="settings-section" id="payment-methods">
                    <div class="section-header">
                        <h2 class="section-title">
                            <i class="fas fa-credit-card"></i>
                            Payment Methods
                        </h2>
                        <p class="section-description">Configure accepted payment methods and their settings</p>
                    </div>
                    <div class="section-content">
                        <div class="placeholder-content">
                            <i class="fas fa-credit-card placeholder-icon"></i>
                            <h3>Payment Methods Configuration</h3>
                            <p>This section will contain payment method settings and configurations.</p>
                        </div>
                    </div>
                </div>
                
                <!-- Processing Settings Section -->
                <div class="settings-section" id="processing-settings">
                    <div class="section-header">
                        <h2 class="section-title">
                            <i class="fas fa-cogs"></i>
                            Processing Settings
                        </h2>
                        <p class="section-description">Manage payment processing rules and preferences</p>
                    </div>
                    <div class="section-content">
                        <div class="placeholder-content">
                            <i class="fas fa-cogs placeholder-icon"></i>
                            <h3>Processing Configuration</h3>
                            <p>This section will contain payment processing settings and rules.</p>
                        </div>
                    </div>
                </div>
                
                <!-- Security Settings Section -->
                <div class="settings-section" id="security-settings">
                    <div class="section-header">
                        <h2 class="section-title">
                            <i class="fas fa-shield-alt"></i>
                            Security Settings
                        </h2>
                        <p class="section-description">Configure fraud protection and security measures</p>
                    </div>
                    <div class="section-content">
                        <div class="placeholder-content">
                            <i class="fas fa-shield-alt placeholder-icon"></i>
                            <h3>Security Configuration</h3>
                            <p>This section will contain security and fraud protection settings.</p>
                        </div>
                    </div>
                </div>
                
                <!-- Webhooks Section -->
                <div class="settings-section" id="webhooks">
                    <div class="section-header">
                        <h2 class="section-title">
                            <i class="fas fa-link"></i>
                            Webhooks & Notifications
                        </h2>
                        <p class="section-description">Manage payment event notifications and webhooks</p>
                    </div>
                    <div class="section-content">
                        <div class="placeholder-content">
                            <i class="fas fa-link placeholder-icon"></i>
                            <h3>Webhook Configuration</h3>
                            <p>This section will contain webhook and notification settings.</p>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    loadDashboardContent() {
        const contentBody = document.querySelector('.content-body');
        contentBody.innerHTML = `
            <div class="dashboard-overview">
                <div class="placeholder-content">
                    <i class="fas fa-home placeholder-icon"></i>
                    <h3>Dashboard Overview</h3>
                    <p>This section will contain the main dashboard with key metrics and summaries.</p>
                </div>
            </div>
        `;
    }

    loadOrdersContent() {
        const contentBody = document.querySelector('.content-body');
        contentBody.innerHTML = `
            <div class="orders-overview">
                <div class="placeholder-content">
                    <i class="fas fa-shopping-cart placeholder-icon"></i>
                    <h3>Orders Management</h3>
                    <p>This section will contain order management and tracking functionality.</p>
                </div>
            </div>
        `;
    }

    loadProductsContent() {
        const contentBody = document.querySelector('.content-body');
        contentBody.innerHTML = `
            <div class="inventory-overview">
                <div class="placeholder-content">
                    <i class="fas fa-box placeholder-icon"></i>
                    <h3>Inventory Management</h3>
                    <p>This section will contain product catalog and inventory management.</p>
                </div>
            </div>
        `;
    }

    loadInventoryContent() {
        const contentBody = document.querySelector('.content-body');
        contentBody.innerHTML = `
            <div class="inventory-overview">
                <div class="placeholder-content">
                    <i class="fas fa-boxes placeholder-icon"></i>
                    <h3>Inventory Management</h3>
                    <p>This section will contain stock tracking and inventory controls.</p>
                </div>
            </div>
        `;
    }

    loadMarketingContent() {
        const contentBody = document.querySelector('.content-body');
        contentBody.innerHTML = `
            <div class="marketing-overview">
                <div class="placeholder-content">
                    <i class="fas fa-bullhorn placeholder-icon"></i>
                    <h3>Marketing Tools</h3>
                    <p>This section will contain marketing campaigns and promotional tools.</p>
                </div>
            </div>
        `;
    }

    loadDesignContent() {
        const contentBody = document.querySelector('.content-body');
        contentBody.innerHTML = `
            <div class="design-overview">
                <div class="placeholder-content">
                    <i class="fas fa-paint-brush placeholder-icon"></i>
                    <h3>Design & Themes</h3>
                    <p>This section will contain store design and theme customization options.</p>
                </div>
            </div>
        `;
    }

    loadReportsContent() {
        const contentBody = document.querySelector('.content-body');
        contentBody.innerHTML = `
            <div class="reports-overview">
                <div class="placeholder-content">
                    <i class="fas fa-chart-line placeholder-icon"></i>
                    <h3>Reports & Analytics</h3>
                    <p>This section will contain business reports and analytics dashboards.</p>
                </div>
            </div>
        `;
    }

    loadCustomersContent() {
        const contentBody = document.querySelector('.content-body');
        contentBody.innerHTML = `
            <div class="customers-overview">
                <div class="placeholder-content">
                    <i class="fas fa-users placeholder-icon"></i>
                    <h3>Customer Management</h3>
                    <p>This section will contain customer profiles and relationship management.</p>
                </div>
            </div>
        `;
    }

    loadAnalyticsContent() {
        const contentBody = document.querySelector('.content-body');
        contentBody.innerHTML = `
            <div class="analytics-overview">
                <div class="placeholder-content">
                    <i class="fas fa-chart-bar placeholder-icon"></i>
                    <h3>Analytics & Reports</h3>
                    <p>This section will contain business analytics and reporting tools.</p>
                </div>
            </div>
        `;
    }

    loadSettingsContent() {
        const contentBody = document.querySelector('.content-body');
        contentBody.innerHTML = `
            <div class="settings-overview">
                <div class="placeholder-content">
                    <i class="fas fa-cog placeholder-icon"></i>
                    <h3>General Settings</h3>
                    <p>This section will contain general application settings and preferences.</p>
                </div>
            </div>
        `;
    }

    setupSidebarOverlay() {
        // This method is no longer needed for top navigation
        console.log('Sidebar overlay setup skipped for top navigation');
    }

    setupResponsiveLayout() {
        this.handleResize();
    }

    handleResize() {
        // Handle responsive layout changes
        if (window.innerWidth <= 640) {
            this.createMobileMenuToggle();
        } else {
            // Remove mobile toggle if screen is larger
            const mobileToggle = document.getElementById('mobileNavToggle');
            if (mobileToggle) {
                mobileToggle.remove();
            }
            
            // Close mobile nav if open
            if (this.mobileNavOpen) {
                this.toggleMobileNav();
            }
        }
    }

    setupKeyboardNavigation() {
        document.addEventListener('keydown', (e) => {
            // ESC key to close mobile nav
            if (e.key === 'Escape' && this.mobileNavOpen) {
                this.toggleMobileNav();
            }
            
            // Alt + M to toggle mobile nav
            if (e.altKey && e.key === 'm' && window.innerWidth <= 640) {
                e.preventDefault();
                this.toggleMobileNav();
            }
        });
    }

    initializeAnimations() {
        // Add entrance animations to sections
        const sections = document.querySelectorAll('.settings-section');
        sections.forEach((section, index) => {
            section.style.animationDelay = `${index * 0.1}s`;
            section.classList.add('fade-in');
        });
    }

    setupModal() {
        const addPaymentBtn = document.getElementById('addPaymentMethodBtn');
        const modal = document.getElementById('paymentMethodModal');
        const closeBtn = document.getElementById('closeModalBtn');
        const paymentOptions = document.querySelectorAll('.payment-option');
        
        // Open modal
        if (addPaymentBtn) {
            addPaymentBtn.addEventListener('click', () => {
                modal.classList.add('active');
                document.body.style.overflow = 'hidden';
            });
        }
        
        // Close modal
        const closeModal = () => {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        };
        
        if (closeBtn) {
            closeBtn.addEventListener('click', closeModal);
        }
        
        // Close modal when clicking overlay
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal();
            }
        });
        
        // Close modal with ESC key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.classList.contains('active')) {
                closeModal();
            }
        });
        
        // Handle payment option selection
        paymentOptions.forEach(option => {
            option.addEventListener('click', () => {
                const paymentType = option.getAttribute('data-payment');
                this.handlePaymentMethodSelection(paymentType);
                closeModal();
            });
        });
        
        // Handle Volusion Payments promo actions with modals
        const getStartedBtn = document.getElementById('getStartedVolusionBtn');
        const learnMoreBtn = document.getElementById('learnMoreVolusionBtn');
        const getStartedModal = document.getElementById('getStartedModal');
        const learnMoreModal = document.getElementById('learnMoreModal');
        
        if (getStartedBtn && getStartedModal) {
            getStartedBtn.addEventListener('click', () => {
                this.openModal(getStartedModal);
            });
        }
        
        if (learnMoreBtn && learnMoreModal) {
            learnMoreBtn.addEventListener('click', () => {
                this.openModal(learnMoreModal);
            });
        }
        
        // Setup additional modal functionality
        this.setupAdditionalModals();
        
        // Setup highlight button modals
        this.setupHighlightButtonModals();
        
        // Setup sign-up modal functionality
        this.setupSignUpModal();
        
        // Setup payment capture settings modal
        this.setupPaymentCaptureModal();
    }
    
    openModal(modal) {
        if (modal) {
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    }
    
    closeModal(modal) {
        if (modal) {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }
    }
    
    setupAdditionalModals() {
        // Setup close buttons for all modals
        const closeButtons = document.querySelectorAll('[data-modal]');
        closeButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const modalId = btn.getAttribute('data-modal');
                const modal = document.getElementById(modalId);
                this.closeModal(modal);
            });
        });
        
        // Setup overlay clicks for all modals
        const allModals = document.querySelectorAll('.modal-overlay');
        allModals.forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.closeModal(modal);
                }
            });
        });
        
        // Enhanced ESC key handling
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                const activeModal = document.querySelector('.modal-overlay.active');
                if (activeModal) {
                    this.closeModal(activeModal);
                }
            }
        });
        
        // Setup modal action buttons
        this.setupModalActions();
    }
    
    setupModalActions() {
        // Get Started modal actions
        const startSetupBtn = document.querySelector('#getStartedModal .btn-primary');
        if (startSetupBtn) {
            startSetupBtn.addEventListener('click', () => {
                // Close the Get Started modal first
                this.closeModal(document.getElementById('getStartedModal'));
                
                // Open the sign-up modal
                setTimeout(() => {
                    this.openModal(document.getElementById('signUpModal'));
                }, 200);
                
                console.log('Starting Volusion Payments setup - opening sign up');
            });
        }
        
        // Learn More modal actions
        const getStartedNowBtn = document.querySelector('#learnMoreModal .btn-primary');
        const visitSiteBtn = document.querySelector('#learnMoreModal .btn-secondary-outline');
        
        if (getStartedNowBtn) {
            getStartedNowBtn.addEventListener('click', () => {
                Utils.showNotification('Redirecting to Volusion Payments setup...', 'success');
                this.closeModal(document.getElementById('learnMoreModal'));
                console.log('Get Started Now clicked from Learn More modal');
            });
        }
        
        if (visitSiteBtn) {
            visitSiteBtn.addEventListener('click', () => {
                Utils.showNotification('Opening Volusion Payments website...', 'info');
                console.log('Visit website clicked');
                // In a real app, this would open volusion.com/payments
            });
        }
    }
    
    setupHighlightButtonModals() {
        // Setup click handlers for highlight buttons
        const highlightButtons = document.querySelectorAll('.highlight-btn[data-modal]');
        highlightButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const modalId = btn.getAttribute('data-modal');
                const modal = document.getElementById(modalId);
                this.openModal(modal);
            });
        });
        
        // Setup action buttons for individual highlight modals
        this.setupHighlightModalActions();
    }
    
    setupHighlightModalActions() {
        // Instant Setup modal actions
        const instantSetupBtn = document.querySelector('#instantSetupModal .btn-primary');
        if (instantSetupBtn) {
            instantSetupBtn.addEventListener('click', () => {
                Utils.showNotification('Starting instant setup process...', 'success');
                this.closeModal(document.getElementById('instantSetupModal'));
                console.log('Instant Setup action clicked');
            });
        }
        
        // Fraud Protection modal actions
        const fraudProtectionBtn = document.querySelector('#fraudProtectionModal .btn-primary');
        if (fraudProtectionBtn) {
            fraudProtectionBtn.addEventListener('click', () => {
                Utils.showNotification('Enabling fraud protection features...', 'success');
                this.closeModal(document.getElementById('fraudProtectionModal'));
                console.log('Fraud Protection action clicked');
            });
        }
        
        // Apple Pay modal actions
        const applePayBtn = document.querySelector('#applePayModal .btn-primary');
        if (applePayBtn) {
            applePayBtn.addEventListener('click', () => {
                Utils.showNotification('Configuring wallet payment options...', 'success');
                this.closeModal(document.getElementById('applePayModal'));
                console.log('Apple Pay & More action clicked');
            });
        }
        
        // No Gateway Fees modal actions
        const noFeesBtn = document.querySelector('#noGatewayFeesModal .btn-primary');
        if (noFeesBtn) {
            noFeesBtn.addEventListener('click', () => {
                Utils.showNotification('Opening savings calculator...', 'info');
                this.closeModal(document.getElementById('noGatewayFeesModal'));
                console.log('Calculate Savings action clicked');
            });
        }
    }
    
    handlePaymentMethodSelection(paymentType) {
        let message = '';
        let notificationType = 'info';
        
        switch(paymentType) {
            case 'volusion':
                message = 'Setting up Volusion Payments - our recommended solution!';
                notificationType = 'success';
                break;
            case 'paypal':
                message = 'Configuring PayPal payment integration...';
                notificationType = 'info';
                break;
            case 'other':
                message = 'Setting up third-party credit card processor...';
                notificationType = 'warning';
                break;
            default:
                message = 'Payment method selected';
        }
        
        // Show notification
        Utils.showNotification(message, notificationType);
        
        // Here you would typically redirect to the specific payment method configuration
        console.log(`Selected payment method: ${paymentType}`);
    }
    
    setupSignUpModal() {
        console.log('Setting up sign-up modal...');
        
        // Handle sign-up form submission
        const signUpForm = document.getElementById('signupForm');
        console.log('Sign-up form found:', signUpForm);
        
        if (signUpForm) {
            signUpForm.addEventListener('submit', (e) => {
                e.preventDefault();
                console.log('Form submitted!');
                
                const email = document.getElementById('emailAddress').value;
                console.log('Email value:', email);
                
                if (email && email.trim() !== '') {
                    Utils.showNotification('Email verified! Proceeding to business information...', 'success');
                    
                    console.log('Closing sign-up modal...');
                    // Close sign-up modal and open business info modal
                    this.closeModal(document.getElementById('signUpModal'));
                    
                    setTimeout(() => {
                        console.log('Opening business info modal...');
                        const businessModal = document.getElementById('businessInfoModal');
                        console.log('Business modal found:', businessModal);
                        this.openModal(businessModal);
                    }, 300);
                    
                    console.log('Email submitted:', email);
                } else {
                    console.log('Email validation failed');
                    Utils.showNotification('Please enter a valid email address.', 'error');
                }
            });
        }
        
        // Handle business information form submission
        const businessInfoForm = document.getElementById('businessInfoForm');
        if (businessInfoForm) {
            businessInfoForm.addEventListener('submit', (e) => {
                e.preventDefault();
                
                // Get form data
                const formData = new FormData(businessInfoForm);
                const businessData = Object.fromEntries(formData.entries());
                
                // Validate required fields
                const requiredFields = ['businessName', 'businessType', 'taxId', 'businessAddress', 'city', 'state', 'zipCode', 'businessPhone', 'monthlyVolume'];
                const missingFields = requiredFields.filter(field => !businessData[field]);
                
                if (missingFields.length > 0) {
                    Utils.showNotification('Please fill in all required fields.', 'error');
                    return;
                }
                
                Utils.showNotification('Processing business information...', 'info');
                
                // Simulate processing delay
                setTimeout(() => {
                    Utils.showNotification('Business information saved! Account setup is in progress.', 'success');
                    this.closeModal(document.getElementById('businessInfoModal'));
                }, 1500);
                
                console.log('Business information submitted:', businessData);
            });
        }
        
        // Handle back to Volusion link (from sign-up modal)
        const backLink = document.querySelector('.back-link');
        if (backLink) {
            backLink.addEventListener('click', () => {
                this.closeModal(document.getElementById('signUpModal'));
                Utils.showNotification('Returned to Payment Settings', 'info');
                console.log('Back to Volusion clicked');
            });
        }
        
        // Handle back button (from business info modal)
        const businessBackLink = document.getElementById('businessBackLink');
        if (businessBackLink) {
            businessBackLink.addEventListener('click', () => {
                this.closeModal(document.getElementById('businessInfoModal'));
                setTimeout(() => {
                    this.openModal(document.getElementById('signUpModal'));
                }, 200);
                console.log('Back to email step clicked');
            });
        }
    }
    
    setupPaymentCaptureModal() {
        // Handle payment capture settings button click
        const captureBtn = document.getElementById('paymentCaptureBtn');
        if (captureBtn) {
            captureBtn.addEventListener('click', () => {
                this.openModal(document.getElementById('paymentCaptureModal'));
                console.log('Opening Payment Capture Settings modal');
            });
        }
        
        // Handle capture settings form submission
        const captureForm = document.getElementById('captureSettingsForm');
        if (captureForm) {
            captureForm.addEventListener('submit', (e) => {
                e.preventDefault();
                
                // Get selected capture method
                const formData = new FormData(captureForm);
                const captureMethod = formData.get('captureMethod');
                
                let methodName = '';
                switch(captureMethod) {
                    case 'automatic':
                        methodName = 'Automatic Authorize and Capture';
                        break;
                    case 'authorize_manual':
                        methodName = 'Automatic Authorize, Manual Capture';
                        break;
                    case 'manual':
                        methodName = 'Manual Authorize and Capture';
                        break;
                    default:
                        methodName = 'Unknown method';
                }
                
                Utils.showNotification(`Payment capture method updated to: ${methodName}`, 'success');
                this.closeModal(document.getElementById('paymentCaptureModal'));
                
                console.log('Capture method saved:', captureMethod, methodName);
            });
        }
        
        // Handle help link click
        const helpLink = document.querySelector('.help-link');
        if (helpLink) {
            helpLink.addEventListener('click', (e) => {
                e.preventDefault();
                Utils.showNotification('Opening payment processing help article...', 'info');
                console.log('Help link clicked');
                // In a real app, this would open the help center article
            });
        }
    }
}

// Payment Settings Specific Functions
class PaymentSettingsManager {
    constructor() {
        this.setupPaymentMethodToggles();
        this.setupFormValidation();
    }

    setupPaymentMethodToggles() {
        // This function can be expanded to handle payment method toggles
        console.log('Payment method toggles initialized');
    }

    setupFormValidation() {
        // This function can be expanded to handle form validation
        console.log('Form validation initialized');
    }

    // Method to expand sections dynamically
    expandSection(sectionId) {
        const section = document.getElementById(sectionId);
        if (section) {
            section.scrollIntoView({ behavior: 'smooth' });
            section.classList.add('highlight');
            setTimeout(() => section.classList.remove('highlight'), 2000);
        }
    }
}

// Utility Functions
class Utils {
    static formatCurrency(amount, currency = 'USD') {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: currency
        }).format(amount);
    }

    static showNotification(message, type = 'info') {
        // Create a simple notification system
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        
        // Style the notification
        Object.assign(notification.style, {
            position: 'fixed',
            top: '20px',
            right: '20px',
            padding: '12px 24px',
            borderRadius: '6px',
            color: 'white',
            fontWeight: '500',
            zIndex: '9999',
            opacity: '0',
            transform: 'translateY(-10px)',
            transition: 'all 0.3s ease'
        });
        
        // Set background color based on type
        const colors = {
            success: '#10b981',
            error: '#ef4444',
            warning: '#f59e0b',
            info: '#3b82f6'
        };
        notification.style.backgroundColor = colors[type] || colors.info;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.opacity = '1';
            notification.style.transform = 'translateY(0)';
        }, 10);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.opacity = '0';
            notification.style.transform = 'translateY(-10px)';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const dashboard = new PaymentSettingsDashboard();
    const paymentSettings = new PaymentSettingsManager();
    
    // Welcome message
    console.log('Payment Settings Dashboard initialized successfully!');
    
    // Example of how to use the notification system
    setTimeout(() => {
        Utils.showNotification('Welcome to Payment Settings Dashboard!', 'success');
    }, 1000);
});

// Export for potential module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        PaymentSettingsDashboard,
        PaymentSettingsManager,
        Utils
    };
}
