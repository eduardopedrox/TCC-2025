// MedCare Senes Application JavaScript

// Application state
let currentScreen = 'welcome';
let userType = null;
let selectedPatient = null;
let userData = {
    name: 'Nome',
    age: 'Idade'
};

// Mock data
const patients = [
    { id: 1, nome: 'Maria Silva', idade: 78, especialidade: 'Fisioterapia' },
    { id: 2, nome: 'João Santos', idade: 82, especialidade: 'Cardiologia' },
    { id: 3, nome: 'Ana Costa', idade: 75, especialidade: 'Neurologia' }
];

const doctors = [
    { id: 1, nome: 'Dr. Lucas Viana', especialidade: 'Cardiologista', distancia: '2KM', rating: '4.8', tipo: 'presencial' },
    { id: 2, nome: 'Dra. Sabrina P.', especialidade: 'Fisioterapeuta', distancia: 'Telemedicina', rating: '5', tipo: 'online' },
    { id: 3, nome: 'Dr. Maykon S.', especialidade: 'Clínico Geral', distancia: '8KM / Telemedicina', rating: '4.6', tipo: 'hibrido' }
];

const appointments = [
    { id: 1, horario: '09:00', tipo: 'Consulta', paciente: 'Maria Silva', especialidade: 'Cardiologia' },
    { id: 2, horario: '14:00', tipo: 'Fisioterapia', paciente: 'João Santos', especialidade: 'Fisioterapia' },
    { id: 3, horario: '16:30', tipo: 'Medicação', paciente: 'Ana Costa', especialidade: 'Geral' }
];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    showScreen('welcome');
    initializeFormValidation();
});

// Navigation function
function navigateTo(screenName) {
    if (screenName === currentScreen) return;
    
    const currentElement = document.getElementById(currentScreen + '-screen');
    const nextElement = document.getElementById(screenName + '-screen');
    
    if (!nextElement) {
        console.error('Screen not found:', screenName);
        return;
    }
    
    // Add slide-out class to current screen
    if (currentElement) {
        currentElement.classList.add('slide-out');
    }
    
    // Show next screen after a short delay
    setTimeout(() => {
        showScreen(screenName);
        
        // Clean up the slide-out class
        if (currentElement) {
            currentElement.classList.remove('slide-out');
        }
    }, 150);
}

// Show specific screen
function showScreen(screenName) {
    // Hide all screens
    const screens = document.querySelectorAll('.screen');
    screens.forEach(screen => {
        screen.classList.remove('active');
    });
    
    // Show target screen
    const targetScreen = document.getElementById(screenName + '-screen');
    if (targetScreen) {
        targetScreen.classList.add('active');
        currentScreen = screenName;
    }
    
    // Handle screen-specific logic
    handleScreenEnter(screenName);
}

// Handle screen-specific logic when entering a screen
function handleScreenEnter(screenName) {
    switch(screenName) {
        case 'patient-home':
            updatePatientInfo();
            break;
        case 'patient-detail':
            updatePatientDetail();
            break;
        case 'staff-home':
            // Staff home logic
            break;
        case 'schedule':
            // Schedule logic
            break;
    }
}

// Handle registration form
function handleModalidadeChange() {
    const modalidadeSelect = document.getElementById('modalidade');
    const additionalField = document.getElementById('additional-field');
    const additionalInput = document.getElementById('additional-input');
    
    const selectedValue = modalidadeSelect.value;
    
    if (selectedValue) {
        additionalField.style.display = 'block';
        
        // Update placeholder based on selection
        switch(selectedValue) {
            case 'idoso':
                additionalInput.placeholder = 'IDADE';
                break;
            case 'medico':
                additionalInput.placeholder = 'CRM';
                break;
            case 'cuidador':
                additionalInput.placeholder = 'EXPERIÊNCIA (ANOS)';
                break;
            case 'personal':
                additionalInput.placeholder = 'CREF';
                break;
            case 'nutricionista':
                additionalInput.placeholder = 'CRN';
                break;
            default:
                additionalInput.placeholder = 'INFORMAÇÃO ADICIONAL';
        }
    } else {
        additionalField.style.display = 'none';
    }
}

// Handle registration
function handleRegister() {
    const form = document.querySelector('.register-form');
    const inputs = form.querySelectorAll('input[required], select[required]');
    let isValid = true;
    
    // Simple validation
    inputs.forEach(input => {
        if (!input.value.trim()) {
            isValid = false;
            input.style.borderColor = '#ef4444';
        } else {
            input.style.borderColor = '';
        }
    });
    
    if (!isValid) {
        alert('Por favor, preencha todos os campos obrigatórios.');
        return;
    }
    
    // Store user type and data
    const modalidade = document.getElementById('modalidade').value;
    const nameInput = form.querySelector('input[type="text"]');
    const additionalInput = document.getElementById('additional-input');
    
    userType = modalidade;
    
    if (nameInput) {
        userData.name = nameInput.value;
    }
    
    if (modalidade === 'idoso' && additionalInput && additionalInput.value) {
        userData.age = additionalInput.value + ' anos';
    }
    
    // Navigate based on user type
    if (modalidade === 'idoso') {
        navigateTo('patient-home');
    } else {
        // Healthcare professionals go to staff home
        navigateTo('staff-home');
    }
    
    // Show success message
    setTimeout(() => {
        alert(`Cadastro realizado com sucesso! Bem-vindo(a), ${userData.name}!`);
    }, 500);
}

// Handle login
function handleLogin() {
    const form = document.querySelector('.login-form');
    const emailInput = form.querySelector('input[type="email"]');
    const passwordInput = form.querySelector('input[type="password"]');
    
    if (!emailInput.value || !passwordInput.value) {
        alert('Por favor, preencha todos os campos.');
        return;
    }
    
    // Simple email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailInput.value)) {
        alert('Por favor, insira um email válido.');
        return;
    }
    
    // Mock login - determine user type based on email domain
    const email = emailInput.value.toLowerCase();
    
    if (email.includes('medico') || email.includes('dr') || email.includes('equipe')) {
        userType = 'staff';
        userData.name = 'Dr(a). ' + email.split('@')[0];
        navigateTo('staff-home');
    } else {
        userType = 'patient';
        userData.name = email.split('@')[0];
        userData.age = '75 anos'; // Default age for demo
        navigateTo('patient-home');
    }
    
    // Show success message
    setTimeout(() => {
        alert(`Login realizado com sucesso! Bem-vindo(a), ${userData.name}!`);
    }, 500);
}

// Update patient info display
function updatePatientInfo() {
    const nameElement = document.getElementById('patient-name');
    const ageElement = document.getElementById('patient-age');
    
    if (nameElement) nameElement.textContent = userData.name || 'Nome';
    if (ageElement) ageElement.textContent = userData.age || 'Idade';
}

// Update patient detail display
function updatePatientDetail() {
    const nameElement = document.getElementById('selected-patient-name');
    const ageElement = document.getElementById('selected-patient-age');
    
    if (selectedPatient) {
        if (nameElement) nameElement.textContent = selectedPatient.name;
        if (ageElement) ageElement.textContent = selectedPatient.age + ' anos';
    }
}

// Handle patient selection
function handlePatientSelect(name, age, specialty) {
    selectedPatient = {
        name: name,
        age: age,
        specialty: specialty
    };
    
    // Visual feedback
    const patientCards = document.querySelectorAll('.patient-card');
    patientCards.forEach(card => {
        card.classList.remove('selected');
    });
    
    // Find and highlight selected card
    patientCards.forEach(card => {
        const cardContent = card.textContent;
        if (cardContent.includes(name) || cardContent.includes('Nome')) {
            card.classList.add('selected');
            card.style.background = 'rgba(34, 197, 94, 0.2)';
            card.style.borderLeft = '4px solid var(--medcare-green-500)';
        }
    });
    
    // Navigate to patient detail after short delay
    setTimeout(() => {
        navigateTo('patient-detail');
    }, 300);
}

// Handle schedule back navigation
function handleScheduleBack() {
    if (userType === 'staff') {
        navigateTo('staff-home');
    } else if (currentScreen === 'schedule' && document.getElementById('doctors-screen')) {
        navigateTo('doctors');
    } else {
        navigateTo('patient-home');
    }
}

// Handle emergency contact
function handleEmergencyContact() {
    if (confirm('Deseja contatar a equipe médica responsável?')) {
        alert('Conectando com a equipe médica...\nDr. Roberto Silva será notificado.');
    }
}

// Handle video call
function handleVideoCall() {
    if (confirm('Deseja iniciar uma videochamada?')) {
        alert('Iniciando chamada de vídeo...\nAguarde enquanto conectamos você com a equipe.');
    }
}

// Handle appointment booking
function handleAppointmentBooking(doctorName) {
    alert(`Agendamento iniciado com ${doctorName}.\nVocê será direcionado para seleção de horários.`);
}

// Form validation initialization
function initializeFormValidation() {
    // Real-time validation for email
    const emailInputs = document.querySelectorAll('input[type="email"]');
    emailInputs.forEach(input => {
        input.addEventListener('blur', function() {
            const email = this.value;
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            
            if (email && !emailRegex.test(email)) {
                this.style.borderColor = '#ef4444';
                showFieldError(this, 'Email inválido');
            } else {
                this.style.borderColor = '';
                hideFieldError(this);
            }
        });
        
        input.addEventListener('input', function() {
            if (this.style.borderColor === 'rgb(239, 68, 68)') {
                this.style.borderColor = '';
                hideFieldError(this);
            }
        });
    });
    
    // Phone number formatting
    const phoneInputs = document.querySelectorAll('input[type="tel"]');
    phoneInputs.forEach(input => {
        input.addEventListener('input', function() {
            let value = this.value.replace(/\D/g, '');
            
            // Format as (XX) XXXXX-XXXX
            if (value.length >= 11) {
                value = value.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
            } else if (value.length >= 7) {
                value = value.replace(/(\d{2})(\d{4})(\d+)/, '($1) $2-$3');
            } else if (value.length >= 3) {
                value = value.replace(/(\d{2})(\d+)/, '($1) $2');
            }
            
            this.value = value;
        });
    });
    
    // Password strength indicator (basic)
    const passwordInputs = document.querySelectorAll('input[type="password"]');
    passwordInputs.forEach(input => {
        input.addEventListener('input', function() {
            const password = this.value;
            if (password.length > 0 && password.length < 6) {
                this.style.borderColor = '#ef4444';
                showFieldError(this, 'Senha deve ter pelo menos 6 caracteres');
            } else {
                this.style.borderColor = '';
                hideFieldError(this);
            }
        });
    });
}

// Utility functions for form validation
function showFieldError(field, message) {
    hideFieldError(field);
    
    const errorDiv = document.createElement('div');
    errorDiv.className = 'field-error';
    errorDiv.textContent = message;
    errorDiv.style.color = '#ef4444';
    errorDiv.style.fontSize = '12px';
    errorDiv.style.marginTop = '4px';
    errorDiv.style.fontWeight = '500';
    
    field.parentNode.appendChild(errorDiv);
}

function hideFieldError(field) {
    const existingError = field.parentNode.querySelector('.field-error');
    if (existingError) {
        existingError.remove();
    }
}

// Show feature coming soon message
function showFeatureComingSoon(featureName) {
    alert(`${featureName}\n\nEsta funcionalidade estará disponível em breve.\n\nObrigado pela paciência!`);
}

// Add click handlers to action buttons that don't have specific navigation
document.addEventListener('DOMContentLoaded', function() {
    // Add click handlers to action buttons
    const actionButtons = document.querySelectorAll('.action-btn');
    actionButtons.forEach(button => {
        if (!button.onclick) {
            const buttonText = button.querySelector('span')?.textContent || button.textContent;
            
            button.addEventListener('click', function() {
                switch(buttonText.toLowerCase()) {
                    case 'histórico médico':
                        showFeatureComingSoon('Histórico Médico');
                        break;
                    case 'consultas':
                        showFeatureComingSoon('Consultas');
                        break;
                    case 'diagnóstico':
                        showFeatureComingSoon('Diagnóstico');
                        break;
                    case 'contatar equipe responsável':
                        handleEmergencyContact();
                        break;
                    case 'abrir chamada':
                        handleVideoCall();
                        break;
                }
            });
        }
    });
    
    // Add click handlers to patient action cards
    const patientActionCards = document.querySelectorAll('.patient-action-card');
    patientActionCards.forEach(card => {
        if (!card.onclick) {
            const cardText = card.querySelector('h3')?.textContent || card.textContent;
            
            card.addEventListener('click', function() {
                switch(cardText.toLowerCase()) {
                    case 'visualizar histórico':
                        showFeatureComingSoon('Histórico Médico');
                        break;
                    case 'medicamentos':
                        showFeatureComingSoon('Controle de Medicamentos');
                        break;
                }
            });
        }
    });
    
    // Add click handlers to schedule buttons in doctor cards
    const scheduleButtons = document.querySelectorAll('.schedule-btn');
    scheduleButtons.forEach(button => {
        if (!button.onclick) {
            button.addEventListener('click', function(e) {
                e.stopPropagation();
                const doctorCard = this.closest('.doctor-card');
                const doctorName = doctorCard.querySelector('h3').textContent;
                handleAppointmentBooking(doctorName);
                navigateTo('schedule');
            });
        }
    });
});

// Keyboard navigation support
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        handleBackNavigation();
    }
    
    // Handle enter key on focused elements
    if (event.key === 'Enter') {
        const activeElement = document.activeElement;
        if (activeElement && (activeElement.classList.contains('btn') || 
                             activeElement.classList.contains('main-btn') ||
                             activeElement.classList.contains('patient-card') ||
                             activeElement.classList.contains('action-btn') ||
                             activeElement.classList.contains('patient-action-card'))) {
            activeElement.click();
        }
    }
});

// Back navigation logic
function handleBackNavigation() {
    switch(currentScreen) {
        case 'login':
        case 'register':
            navigateTo('welcome');
            break;
        case 'patient-home':
        case 'staff-home':
            navigateTo('login');
            break;
        case 'patients':
        case 'schedule':
        case 'messages':
            navigateTo('staff-home');
            break;
        case 'patient-detail':
            navigateTo('patients');
            break;
        case 'doctors':
            navigateTo('patient-home');
            break;
        default:
            if (userType === 'staff') {
                navigateTo('staff-home');
            } else if (userType === 'patient') {
                navigateTo('patient-home');
            } else {
                navigateTo('welcome');
            }
    }
}

// Touch/swipe gesture support for mobile
let startX = 0;
let startY = 0;

document.addEventListener('touchstart', function(event) {
    startX = event.touches[0].clientX;
    startY = event.touches[0].clientY;
}, { passive: true });

document.addEventListener('touchend', function(event) {
    if (!startX || !startY) return;
    
    const endX = event.changedTouches[0].clientX;
    const endY = event.changedTouches[0].clientY;
    
    const diffX = startX - endX;
    const diffY = startY - endY;
    
    // Only handle horizontal swipes that are significant
    if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 50) {
        if (diffX < 0) {
            // Swiped right - go back
            handleBackNavigation();
        }
    }
    
    // Reset
    startX = 0;
    startY = 0;
}, { passive: true });

// Add subtle animations and interactions
document.addEventListener('DOMContentLoaded', function() {
    // Add hover effects to interactive elements
    const interactiveElements = document.querySelectorAll('.btn, .main-btn, .patient-card, .action-btn, .patient-action-card, .doctor-card');
    
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        element.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Add loading state simulation for better UX
    const buttons = document.querySelectorAll('.btn--primary');
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            if (this.textContent === 'LOGIN' || this.textContent === 'CADASTRAR') {
                this.style.opacity = '0.7';
                this.textContent = 'Carregando...';
                
                setTimeout(() => {
                    this.style.opacity = '1';
                    this.textContent = this.textContent === 'Carregando...' ? 'LOGIN' : 'CADASTRAR';
                }, 1000);
            }
        });
    });
});

// Logout function
function handleLogout() {
    if (confirm('Deseja realmente sair do aplicativo?')) {
        // Clear user data
        userType = null;
        selectedPatient = null;
        userData = { name: 'Nome', age: 'Idade' };
        
        // Navigate to welcome screen
        navigateTo('welcome');
        
        // Show logout message
        setTimeout(() => {
            alert('Logout realizado com sucesso!');
        }, 500);
    }
}

// Export functions for global access
window.navigateTo = navigateTo;
window.handleModalidadeChange = handleModalidadeChange;
window.handleRegister = handleRegister;
window.handleLogin = handleLogin;
window.handlePatientSelect = handlePatientSelect;
window.handleScheduleBack = handleScheduleBack;
window.handleLogout = handleLogout;

// Console log for debugging
console.log('MedCare Senes app loaded successfully');