const FLIGHT_TYPES = {
    ROUND_TRIP: 'roundtrip',
    ONE_WAY: 'oneway'
};

const VALIDATION_PATTERNS = {
    NAME: /^[a-zA-Z\s]{2,50}$/,
    EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    PHONE: /^[\+]?[1-9][\d]{0,15}$/,
    PASSPORT: /^[A-Z0-9]{6,12}$/
};

const ERROR_MESSAGES = {
    REQUIRED_FIELD: 'This field is required',
    INVALID_NAME: 'Please enter a valid name (2-50 letters)',
    INVALID_EMAIL: 'Please enter a valid email address',
    INVALID_PHONE: 'Please enter a valid phone number',
    INVALID_PASSPORT: 'Please enter a valid passport number',
    INVALID_AGE: 'Passenger must be at least 2 years old',
    INVALID_DOB: 'Please enter a valid date of birth',
    INCOMPLETE_ADDRESS: 'Please enter a complete address'
};

// Promo Code System //
const PROMO_CODES = {
    EVEN_PASSENGERS: [
        {
            code: 'EVEN20',
            discount: 20,
            type: 'percentage',
            description: '20% off for even number of passengers',
            terms: 'Valid for 2, 4, or 6 passengers. Minimum purchase $300.',
            category: 'promo'
        },
        {
            code: 'PAIRUP15',
            discount: 15,
            type: 'percentage',
            description: '15% off when traveling in pairs',
            terms: 'Valid for even number of passengers. Cannot be combined with other offers.',
            category: 'promo'
        },
        {
            code: 'DUO50',
            discount: 50,
            type: 'fixed',
            description: '$50 off for duo travelers',
            terms: 'Valid for exactly 2 passengers. Maximum discount $50.',
            category: 'promo'
        }
    ],
    ODD_PASSENGERS: [
        {
            code: 'SOLO10',
            discount: 10,
            type: 'percentage',
            description: '10% off for solo travelers',
            terms: 'Valid for 1, 3, or 5 passengers. Applies to base fare only.',
            category: 'regular'
        },
        {
            code: 'TRIPLE25',
            discount: 25,
            type: 'fixed',
            description: '$25 off for groups of three',
            terms: 'Valid for exactly 3 passengers. One-time use per booking.',
            category: 'regular'
        },
        {
            code: 'ODDSAVE',
            discount: 12,
            type: 'percentage',
            description: '12% off for odd number bookings',
            terms: 'Valid for 1, 3, or 5 passengers. Limited time offer.',
            category: 'regular'
        }
    ]
};

class Flight {
    constructor({ id, from, to, departDate, returnDate, departTime, returnTime, price, seatsAvailable, duration, flightNumber, fareType, terminal }) {
        this.id = id;
        this.from = from;
        this.to = to;
        this.departDate = departDate;
        this.returnDate = returnDate;
        this.departTime = departTime;
        this.returnTime = returnTime;
        this.price = price;
        this.seatsAvailable = seatsAvailable;
        this.duration = duration;
        this.flightNumber = flightNumber;
        this.fareType = fareType;
        this.terminal = terminal;
    }
}

class Passenger {
    constructor() {
        this.firstName = '';
        this.lastName = '';
        this.email = '';
        this.phone = '';
        this.dob = '';
        this.gender = '';
        this.address = '';
        this.passport = '';
        this.nationality = '';
    }
}

class BookingData {
    constructor() {
        this.searchCriteria = {};
        this.selectedFlight = null;
        this.passengers = [];
        this.bookingSummary = {};
        this.appliedPromo = null;
        this.finalPrice = 0;
    }
}

const flightSchedules = {
    [FLIGHT_TYPES.ROUND_TRIP]: [
        new Flight({
            id: 'RT001', from: 'New York (JFK)', to: 'London (LHR)',
            departDate: '2024-02-15', returnDate: '2024-02-22',
            departTime: '08:00', returnTime: '14:00', price: 650,
            seatsAvailable: 45, duration: '7h 30m', flightNumber: 'IA 501',
            fareType: 'Promo Fare', terminal: 'T4'
        }),
        new Flight({
            id: 'RT002', from: 'New York (JFK)', to: 'London (LHR)',
            departDate: '2024-02-15', returnDate: '2024-02-22',
            departTime: '14:30', returnTime: '20:30', price: 720,
            seatsAvailable: 32, duration: '7h 30m', flightNumber: 'IA 502',
            fareType: 'Standard', terminal: 'T4'
        }),
        new Flight({
            id: 'RT003', from: 'New York (JFK)', to: 'London (LHR)',
            departDate: '2024-02-15', returnDate: '2024-02-22',
            departTime: '19:15', returnTime: '10:45', price: 850,
            seatsAvailable: 18, duration: '7h 30m', flightNumber: 'IA 503',
            fareType: 'Business', terminal: 'T4'
        })
    ],
    [FLIGHT_TYPES.ONE_WAY]: [
        new Flight({
            id: 'OW001', from: 'New York (JFK)', to: 'London (LHR)',
            departDate: '2024-02-15', departTime: '11:15', price: 450,
            seatsAvailable: 28, duration: '7h 30m', flightNumber: 'IA 301',
            fareType: 'Promo Fare', terminal: 'T4'
        }),
        new Flight({
            id: 'OW002', from: 'New York (JFK)', to: 'London (LHR)',
            departDate: '2024-02-15', departTime: '19:45', price: 520,
            seatsAvailable: 15, duration: '7h 30m', flightNumber: 'IA 302',
            fareType: 'Standard', terminal: 'T4'
        })
    ]
};

let bookingData = new BookingData();
let completedSteps = new Set();

function initializeAuthModals() {
    const signInBtn = document.getElementById('signInBtn');
    const signUpBtn = document.getElementById('signUpBtn');
    const signInModal = document.getElementById('signInModal');
    const signUpModal = document.getElementById('signUpModal');
    const modalCloses = document.querySelectorAll('.modal-close');
    const switchToSignUp = document.getElementById('switchToSignUp');
    const switchToSignIn = document.getElementById('switchToSignIn');

    // Open Sign In Modal
    if (signInBtn && signInModal) {
        signInBtn.addEventListener('click', function() {
            signInModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }

    // Open Sign Up Modal
    if (signUpBtn && signUpModal) {
        signUpBtn.addEventListener('click', function() {
            signUpModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }

    // Close Modals
    modalCloses.forEach(closeBtn => {
        closeBtn.addEventListener('click', function() {
            if (signInModal) signInModal.classList.remove('active');
            if (signUpModal) signUpModal.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // Switch between Sign In and Sign Up
    if (switchToSignUp) {
        switchToSignUp.addEventListener('click', function(e) {
            e.preventDefault();
            if (signInModal) signInModal.classList.remove('active');
            if (signUpModal) signUpModal.classList.add('active');
        });
    }

    if (switchToSignIn) {
        switchToSignIn.addEventListener('click', function(e) {
            e.preventDefault();
            if (signUpModal) signUpModal.classList.remove('active');
            if (signInModal) signInModal.classList.add('active');
        });
    }

    // Close modal when clicking outside
    window.addEventListener('click', function(e) {
        if (e.target === signInModal) {
            signInModal.classList.remove('active');
            document.body.style.overflow = '';
        }
        if (e.target === signUpModal) {
            signUpModal.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            if (signInModal) signInModal.classList.remove('active');
            if (signUpModal) signUpModal.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    // Handle form submissions
    const authForms = document.querySelectorAll('.auth-form');
    authForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const modal = this.closest('.modal');
            if (modal) {
                modal.classList.remove('active');
                document.body.style.overflow = '';
                alert('Authentication successful!');
            }
        });
    });
}

class DomHelper {
    static getElement(selector) {
        return document.getElementById(selector);
    }

    static queryAll(selector) {
        return document.querySelectorAll(selector);
    }

    static showElement(element) {
        if (element) element.classList.remove('hidden');
    }

    static hideElement(element) {
        if (element) element.classList.add('hidden');
    }

    static setElementDisplay(element, shouldShow) {
        if (element) element.style.display = shouldShow ? 'block' : 'none';
    }

    static addClass(element, className) {
        if (element) element.classList.add(className);
    }

    static removeClass(element, className) {
        if (element) element.classList.remove(className);
    }

    static setInnerHTML(element, html) {
        if (element) element.innerHTML = html;
    }

    static resetForm(formId) {
        const form = DomHelper.getElement(formId);
        if (form) form.reset();
    }
}

class ValidationService {
    static validateName(name) {
        if (!name) return ERROR_MESSAGES.REQUIRED_FIELD;
        if (!VALIDATION_PATTERNS.NAME.test(name)) return ERROR_MESSAGES.INVALID_NAME;
        return null;
    }

    static validateEmail(email) {
        if (!email) return ERROR_MESSAGES.REQUIRED_FIELD;
        if (!VALIDATION_PATTERNS.EMAIL.test(email)) return ERROR_MESSAGES.INVALID_EMAIL;
        return null;
    }

    static validatePhone(phone) {
        if (!phone) return ERROR_MESSAGES.REQUIRED_FIELD;
        const cleanPhone = phone.replace(/[\s\-\(\)]/g, '');
        if (!VALIDATION_PATTERNS.PHONE.test(cleanPhone)) return ERROR_MESSAGES.INVALID_PHONE;
        return null;
    }

    static validateDateOfBirth(dob) {
        if (!dob) return ERROR_MESSAGES.REQUIRED_FIELD;
        
        const birthDate = new Date(dob);
        const today = new Date();
        const age = today.getFullYear() - birthDate.getFullYear();
        
        if (age < 2) return ERROR_MESSAGES.INVALID_AGE;
        if (age > 120) return ERROR_MESSAGES.INVALID_DOB;
        return null;
    }

    static validateAddress(address) {
        if (!address) return ERROR_MESSAGES.REQUIRED_FIELD;
        if (address.length < 10) return ERROR_MESSAGES.INCOMPLETE_ADDRESS;
        return null;
    }

    static validatePassport(passport) {
        if (passport && !VALIDATION_PATTERNS.PASSPORT.test(passport)) {
            return ERROR_MESSAGES.INVALID_PASSPORT;
        }
        return null;
    }

    static validateRequired(value, fieldName) {
        if (!value) return `${fieldName} is required`;
        return null;
    }
}

class PromoCodeService {
    static getApplicablePromos(passengerCount) {
        const isEven = passengerCount % 2 === 0;
        return isEven ? PROMO_CODES.EVEN_PASSENGERS : PROMO_CODES.ODD_PASSENGERS;
    }

    static calculateDiscount(basePrice, promo) {
        if (promo.type === 'percentage') {
            return (basePrice * promo.discount) / 100;
        } else {
            return Math.min(promo.discount, basePrice * 0.5); // Max 50% of base price
        }
    }

    static applyPromo(basePrice, promo) {
        const discount = this.calculateDiscount(basePrice, promo);
        const finalPrice = basePrice - discount;
        
        return {
            originalPrice: basePrice,
            discount: discount,
            finalPrice: finalPrice,
            appliedPromo: promo
        };
    }

    static validatePromo(promo, passengerCount) {
        const applicablePromos = this.getApplicablePromos(passengerCount);
        return applicablePromos.some(p => p.code === promo.code);
    }
}

class BookingService {
    static extractFormData(formId) {
        const form = DomHelper.getElement(formId);
        return new FormData(form);
    }

    static storeSearchCriteria(formData) {
        bookingData.searchCriteria = {
            from: formData.get('from'),
            to: formData.get('to'),
            flightType: formData.get('flightType'),
            departDate: formData.get('departDate'),
            returnDate: formData.get('returnDate'),
            passengers: parseInt(formData.get('passengers'))
        };
    }

    static validateSearchCriteria() {
        const criteria = bookingData.searchCriteria;
        
        if (!criteria.from || !criteria.to) {
            throw new Error('Please enter both departure and destination cities.');
        }
        
        if (!criteria.departDate) {
            throw new Error('Please select a departure date.');
        }
        
        if (criteria.flightType === FLIGHT_TYPES.ROUND_TRIP && !criteria.returnDate) {
            throw new Error('Please select a return date for round trip.');
        }
        
        if (criteria.returnDate && criteria.returnDate <= criteria.departDate) {
            throw new Error('Return date must be after departure date.');
        }
        
        return true;
    }

    static findFlightsByCriteria() {
        const { flightType, departDate, returnDate } = bookingData.searchCriteria;
        const flights = flightSchedules[flightType] || [];
        
        return flights.filter(flight => {
            if (flightType === FLIGHT_TYPES.ROUND_TRIP) {
                return flight.departDate === departDate && flight.returnDate === returnDate;
            }
            return flight.departDate === departDate;
        });
    }

    static selectFlight(flightId) {
        const { flightType } = bookingData.searchCriteria;
        const flights = flightSchedules[flightType];
        bookingData.selectedFlight = flights.find(flight => flight.id === flightId);
    }

    static generateBookingReference() {
        return Math.random().toString(36).substr(2, 6).toUpperCase();
    }

    static calculateTotalPrice() {
        const { selectedFlight, searchCriteria, appliedPromo } = bookingData;
        const basePrice = selectedFlight.price * searchCriteria.passengers;
        const taxes = Math.round(basePrice * 0.15);
        const serviceCharge = 25;
        
        let totalPrice = basePrice + taxes + serviceCharge;
        
        // Apply promo discount if available
        if (appliedPromo) {
            const discount = PromoCodeService.calculateDiscount(basePrice, appliedPromo);
            totalPrice -= discount;
        }
        
        bookingData.finalPrice = totalPrice;
        return totalPrice;
    }

    static getBasePrice() {
        const { selectedFlight, searchCriteria } = bookingData;
        return selectedFlight.price * searchCriteria.passengers;
    }
}

class FlightCardComponent {
    static create(flight) {
        const flightCard = document.createElement('div');
        flightCard.className = 'flight-card';
        flightCard.setAttribute('data-flight-id', flight.id);
        
        const isRoundTrip = bookingData.searchCriteria.flightType === FLIGHT_TYPES.ROUND_TRIP;
        flightCard.innerHTML = this.generateFlightCardHTML(flight, isRoundTrip);
        
        return flightCard;
    }

    static generateFlightCardHTML(flight, isRoundTrip) {
        const baseHTML = `
            <div class="flight-header">
                <div class="flight-route">
                    <div class="flight-cities">${flight.from} → ${flight.to}</div>
                    <div class="flight-dates">${this.formatFlightDates(flight, isRoundTrip)}</div>
                </div>
                <div class="flight-price">$${flight.price}</div>
            </div>
            
            <div class="flight-details">
                ${this.generateFlightDetails(flight, isRoundTrip)}
            </div>
            
            <div class="flight-footer">
                <div class="fare-type">${flight.fareType}</div>
                <button class="select-flight" data-flight-id="${flight.id}">
                    <i class="fas fa-check"></i>
                    Select Flight
                </button>
            </div>
        `;

        return baseHTML;
    }

    static formatFlightDates(flight, isRoundTrip) {
        if (isRoundTrip) {
            return `${this.formatDate(flight.departDate)} - ${this.formatDate(flight.returnDate)}`;
        }
        return this.formatDate(flight.departDate);
    }

    static generateFlightDetails(flight, isRoundTrip) {
        const details = [
            this.createDetailItem('Departure', flight.departTime),
            this.createDetailItem('Duration', flight.duration),
            this.createDetailItem('Flight No.', flight.flightNumber),
            this.createDetailItem('Seats Available', flight.seatsAvailable),
            this.createDetailItem('Terminal', flight.terminal)
        ];

        if (isRoundTrip) {
            details.splice(1, 0, this.createDetailItem('Return', flight.returnTime));
        }

        return details.join('');
    }

    static createDetailItem(label, value) {
        return `
            <div class="detail-item">
                <div class="detail-label">${label}</div>
                <div class="detail-value">${value}</div>
            </div>
        `;
    }

    static formatDate(dateString) {
        const options = { weekday: 'short', month: 'short', day: 'numeric' };
        return new Date(dateString).toLocaleDateString('en-US', options);
    }
}

class PromoCodeComponent {
    static generatePromoSection() {
        const promoContainer = DomHelper.getElement('promoContainer');
        const passengerCount = bookingData.searchCriteria.passengers;
        const applicablePromos = PromoCodeService.getApplicablePromos(passengerCount);
        
        if (applicablePromos.length === 0) {
            DomHelper.setInnerHTML(promoContainer, `
                <div class="no-promos">
                    <i class="fas fa-tag"></i>
                    <p>No special offers available for ${passengerCount} passenger(s)</p>
                </div>
            `);
            return;
        }

        const promosHTML = applicablePromos.map(promo => this.createPromoCard(promo)).join('');
        DomHelper.setInnerHTML(promoContainer, promosHTML);
        
        this.setupPromoHandlers();
    }

    static createPromoCard(promo) {
        const discountText = promo.type === 'percentage' 
            ? `${promo.discount}% OFF` 
            : `$${promo.discount} OFF`;
        
        const isApplied = bookingData.appliedPromo && bookingData.appliedPromo.code === promo.code;
        
        return `
            <div class="promo-card ${promo.category} ${isApplied ? 'applied' : ''}">
                <div class="promo-header">
                    <span class="promo-type ${promo.category}">${promo.category.toUpperCase()}</span>
                    <span class="promo-discount">${discountText}</span>
                </div>
                <div class="promo-code">${promo.code}</div>
                <div class="promo-description">${promo.description}</div>
                <div class="promo-terms">${promo.terms}</div>
                ${isApplied ? 
                    '<div class="promo-applied"><i class="fas fa-check"></i> Applied</div>' :
                    `<button class="apply-promo-btn" data-promo-code="${promo.code}">
                        <i class="fas fa-tag"></i>
                        Apply Code
                    </button>`
                }
            </div>
        `;
    }

    static setupPromoHandlers() {
        const applyButtons = DomHelper.queryAll('.apply-promo-btn');
        
        applyButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                const promoCode = e.target.getAttribute('data-promo-code');
                this.applyPromoCode(promoCode);
            });
        });
    }

    static applyPromoCode(promoCode) {
        const passengerCount = bookingData.searchCriteria.passengers;
        const applicablePromos = PromoCodeService.getApplicablePromos(passengerCount);
        const promo = applicablePromos.find(p => p.code === promoCode);
        
        if (!promo) {
            alert('Invalid promo code or not applicable for your booking.');
            return;
        }

        const basePrice = BookingService.getBasePrice();
        const discount = PromoCodeService.calculateDiscount(basePrice, promo);
        
        bookingData.appliedPromo = promo;
        
        // Update UI
        this.generatePromoSection();
        SummaryComponent.generate();
        
        // Show success message
        const discountText = promo.type === 'percentage' 
            ? `${promo.discount}%` 
            : `$${promo.discount}`;
            
        alert(`Promo code applied! You saved ${discountText}.`);
    }

    static removePromo() {
        bookingData.appliedPromo = null;
        this.generatePromoSection();
        SummaryComponent.generate();
    }
}

class PassengerFormComponent {
    static generateForms(passengerCount) {
        const passengerForms = DomHelper.getElement('passengerForms');
        DomHelper.setInnerHTML(passengerForms, '');
        
        bookingData.passengers = Array(passengerCount).fill().map(() => new Passenger());
        
        for (let i = 1; i <= passengerCount; i++) {
            const form = this.createPassengerForm(i);
            passengerForms.appendChild(form);
        }
    }

    static createPassengerForm(passengerNumber) {
        const form = document.createElement('div');
        form.className = 'passenger-form';
        form.innerHTML = this.generatePassengerFormHTML(passengerNumber);
        
        this.setupFormEvents(passengerNumber);
        return form;
    }

    static generatePassengerFormHTML(passengerNumber) {
        return `
            <div class="passenger-header">
                <h3>Passenger ${passengerNumber}</h3>
                <div class="passenger-number">#${passengerNumber}</div>
            </div>
            
            <div class="form-grid">
                ${this.generateFormFields(passengerNumber)}
            </div>
        `;
    }

    static generateFormFields(passengerNumber) {
        const fields = [
            this.createTextField('firstName', 'First Name', 'user', true, passengerNumber),
            this.createTextField('lastName', 'Last Name', 'user', true, passengerNumber),
            this.createTextField('email', 'Email Address', 'envelope', true, passengerNumber, 'email'),
            this.createTextField('phone', 'Phone Number', 'phone', true, passengerNumber, 'tel'),
            this.createDateField('dob', 'Date of Birth', 'birthday-cake', true, passengerNumber),
            this.createSelectField('gender', 'Gender', 'venus-mars', true, passengerNumber),
            this.createTextField('address', 'Address', 'home', true, passengerNumber),
            this.createTextField('passport', 'Passport Number', 'passport', false, passengerNumber),
            this.createTextField('nationality', 'Nationality', 'globe', true, passengerNumber)
        ];

        return fields.join('');
    }

    static createTextField(fieldName, label, icon, required, passengerNumber, type = 'text') {
        return `
            <div class="form-group">
                <label for="${fieldName}${passengerNumber}">
                    <i class="fas fa-${icon}"></i>
                    ${label} ${required ? '*' : ''}
                </label>
                <input type="${type}" id="${fieldName}${passengerNumber}" 
                       data-passenger="${passengerNumber}" data-field="${fieldName}"
                       ${required ? 'required' : ''} placeholder="Enter ${label.toLowerCase()}">
                <div class="error-message" id="${fieldName}Error${passengerNumber}"></div>
            </div>
        `;
    }

    static createDateField(fieldName, label, icon, required, passengerNumber) {
        return this.createTextField(fieldName, label, icon, required, passengerNumber, 'date');
    }

    static createSelectField(fieldName, label, icon, required, passengerNumber) {
        return `
            <div class="form-group">
                <label for="${fieldName}${passengerNumber}">
                    <i class="fas fa-${icon}"></i>
                    ${label} *
                </label>
                <select id="${fieldName}${passengerNumber}" 
                        data-passenger="${passengerNumber}" data-field="${fieldName}"
                        required>
                    <option value="">Select ${label}</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                    <option value="prefer-not-to-say">Prefer not to say</option>
                </select>
                <div class="error-message" id="${fieldName}Error${passengerNumber}"></div>
            </div>
        `;
    }

    static setupFormEvents(passengerNumber) {
        const inputs = DomHelper.queryAll(`[data-passenger="${passengerNumber}"]`);
        
        inputs.forEach(input => {
            input.addEventListener('blur', () => this.validateField(input));
            input.addEventListener('input', () => this.clearFieldError(input));
        });
    }

    static validateField(field) {
        const passengerIndex = parseInt(field.getAttribute('data-passenger')) - 1;
        const fieldName = field.getAttribute('data-field');
        const value = field.value.trim();
        
        const error = this.getFieldValidationError(fieldName, value);
        
        if (error) {
            this.showFieldError(field, error);
        } else {
            this.clearFieldError(field);
            bookingData.passengers[passengerIndex][fieldName] = value;
        }
        
        return !error;
    }

    static getFieldValidationError(fieldName, value) {
        const validators = {
            firstName: () => ValidationService.validateName(value),
            lastName: () => ValidationService.validateName(value),
            email: () => ValidationService.validateEmail(value),
            phone: () => ValidationService.validatePhone(value),
            dob: () => ValidationService.validateDateOfBirth(value),
            gender: () => ValidationService.validateRequired(value, 'Gender'),
            address: () => ValidationService.validateAddress(value),
            nationality: () => ValidationService.validateRequired(value, 'Nationality'),
            passport: () => ValidationService.validatePassport(value)
        };

        return validators[fieldName] ? validators[fieldName]() : null;
    }

    static showFieldError(field, message) {
        const fieldName = field.getAttribute('data-field');
        const passengerNumber = field.getAttribute('data-passenger');
        const errorElement = DomHelper.getElement(`${fieldName}Error${passengerNumber}`);
        
        DomHelper.addClass(field.parentElement, 'error');
        if (errorElement) {
            errorElement.textContent = message;
            DomHelper.showElement(errorElement);
        }
    }

    static clearFieldError(field) {
        const fieldName = field.getAttribute('data-field');
        const passengerNumber = field.getAttribute('data-passenger');
        const errorElement = DomHelper.getElement(`${fieldName}Error${passengerNumber}`);
        
        DomHelper.removeClass(field.parentElement, 'error');
        if (errorElement) {
            errorElement.textContent = '';
            DomHelper.hideElement(errorElement);
        }
    }

    static validateAllForms() {
        const passengerCount = bookingData.searchCriteria.passengers;
        
        for (let i = 1; i <= passengerCount; i++) {
            const requiredFields = DomHelper.queryAll(`[data-passenger="${i}"][required]`);
            
            for (const field of requiredFields) {
                if (!this.validateField(field)) {
                    return false;
                }
            }
        }
        
        return true;
    }
}

class SummaryComponent {
    static generate() {
        const summaryContent = DomHelper.getElement('summaryContent');
        const { selectedFlight, searchCriteria, appliedPromo } = bookingData;
        
        if (!selectedFlight || !summaryContent) return;
        
        DomHelper.setInnerHTML(summaryContent, this.generateEnhancedSummaryHTML(selectedFlight, searchCriteria, appliedPromo));
    }

    static generateEnhancedSummaryHTML(flight, criteria, appliedPromo) {
        const basePrice = flight.price * criteria.passengers;
        const taxes = Math.round(basePrice * 0.15);
        const serviceCharge = 25;
        const totalPrice = BookingService.calculateTotalPrice();
        
        return `
            <div class="summary-container">
                <div class="summary-header">
                    <h2><i class="fas fa-receipt"></i> Booking Summary</h2>
                    <p class="summary-subtitle">Review your booking details before confirmation</p>
                </div>
                
                ${this.generateFlightReceipt(flight, criteria)}
                ${this.generatePassengersReceipt()}
                ${this.generatePriceReceipt(basePrice, taxes, serviceCharge, totalPrice, appliedPromo)}
                ${this.generateBookingReceipt()}
                
                <div class="summary-actions">
                    <div class="action-note">
                        <i class="fas fa-info-circle"></i>
                        By confirming this booking, you agree to our terms and conditions
                    </div>
                </div>
            </div>
        `;
    }

    static generateFlightReceipt(flight, criteria) {
        const isRoundTrip = criteria.flightType === FLIGHT_TYPES.ROUND_TRIP;
        
        return `
            <div class="summary-section">
                <h3><i class="fas fa-plane"></i> Flight Details</h3>
                <div class="receipt-grid">
                    <div class="receipt-item">
                        <span class="receipt-label">Flight Number:</span>
                        <span class="receipt-value">${flight.flightNumber}</span>
                    </div>
                    <div class="receipt-item">
                        <span class="receipt-label">Route:</span>
                        <span class="receipt-value">${flight.from} → ${flight.to}</span>
                    </div>
                    <div class="receipt-item">
                        <span class="receipt-label">Departure:</span>
                        <span class="receipt-value">${this.formatDisplayDate(flight.departDate)} at ${flight.departTime}</span>
                    </div>
                    ${isRoundTrip ? `
                    <div class="receipt-item">
                        <span class="receipt-label">Return:</span>
                        <span class="receipt-value">${this.formatDisplayDate(flight.returnDate)} at ${flight.returnTime}</span>
                    </div>
                    ` : ''}
                    <div class="receipt-item">
                        <span class="receipt-label">Duration:</span>
                        <span class="receipt-value">${flight.duration}</span>
                    </div>
                    <div class="receipt-item">
                        <span class="receipt-label">Terminal:</span>
                        <span class="receipt-value">${flight.terminal}</span>
                    </div>
                    <div class="receipt-item">
                        <span class="receipt-label">Fare Type:</span>
                        <span class="receipt-value fare-badge">${flight.fareType}</span>
                    </div>
                </div>
            </div>
        `;
    }

    static generatePassengersReceipt() {
        const passengerCount = bookingData.searchCriteria.passengers;
        
        return `
            <div class="summary-section">
                <h3><i class="fas fa-users"></i> Passenger Information (${passengerCount})</h3>
                <div class="passengers-summary">
                    ${this.generatePassengersHTML()}
                </div>
            </div>
        `;
    }

    static generatePassengersHTML() {
        return bookingData.passengers.map((passenger, index) => `
            <div class="passenger-summary">
                <div class="passenger-header">
                    <h4>Passenger ${index + 1}</h4>
                    <span class="passenger-type">Adult</span>
                </div>
                <div class="passenger-details">
                    <div class="passenger-detail">
                        <span class="detail-label">Name:</span>
                        <span class="detail-value">${passenger.firstName} ${passenger.lastName}</span>
                    </div>
                    <div class="passenger-detail">
                        <span class="detail-label">Email:</span>
                        <span class="detail-value">${passenger.email}</span>
                    </div>
                    <div class="passenger-detail">
                        <span class="detail-label">Phone:</span>
                        <span class="detail-value">${passenger.phone}</span>
                    </div>
                    ${passenger.passport ? `
                    <div class="passenger-detail">
                        <span class="detail-label">Passport:</span>
                        <span class="detail-value">${passenger.passport}</span>
                    </div>
                    ` : ''}
                </div>
            </div>
        `).join('');
    }

    static generatePriceReceipt(basePrice, taxes, serviceCharge, totalPrice, appliedPromo) {
        const discount = appliedPromo ? PromoCodeService.calculateDiscount(basePrice, appliedPromo) : 0;
        
        return `
            <div class="summary-section">
                <h3><i class="fas fa-money-bill-wave"></i> Payment Summary</h3>
                <div class="price-receipt">
                    <div class="price-line">
                        <span>Base Fare:</span>
                        <span>$${basePrice}</span>
                    </div>
                    ${appliedPromo ? `
                    <div class="price-line discount">
                        <span>Promo Discount (${appliedPromo.code}):</span>
                        <span style="color: var(--success);">-$${discount}</span>
                    </div>
                    ` : ''}
                    <div class="price-line">
                        <span>Taxes & Fees:</span>
                        <span>$${taxes}</span>
                    </div>
                    <div class="price-line">
                        <span>Service Charge:</span>
                        <span>$25</span>
                    </div>
                    <div class="price-divider"></div>
                    <div class="price-line total">
                        <span><strong>Total Amount:</strong></span>
                        <span><strong>$${totalPrice}</strong></span>
                    </div>
                    ${appliedPromo ? `
                    <div class="price-savings">
                        <i class="fas fa-piggy-bank"></i>
                        You saved $${discount} with promo code ${appliedPromo.code}
                    </div>
                    ` : ''}
                </div>
            </div>
        `;
    }

    static generateBookingReceipt() {
        const bookingReference = `IA${BookingService.generateBookingReference()}`;
        
        return `
            <div class="summary-section">
                <h3><i class="fas fa-ticket-alt"></i> Booking Details</h3>
                <div class="booking-reference">
                    <div class="reference-number">
                        Booking Reference: <strong>${bookingReference}</strong>
                    </div>
                    <div class="booking-notes">
                        <p><i class="fas fa-info-circle"></i> Your booking reference will be sent to your email. Please keep it for check-in.</p>
                    </div>
                </div>
            </div>
        `;
    }

    static formatDisplayDate(dateString) {
        const options = { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' };
        return new Date(dateString).toLocaleDateString('en-US', options);
    }
}

class ApplicationController {
    static initialize() {
        initializeAuthModals();
        this.setupEventListeners();
        this.setMinDates();
        this.setTestData();
    }

    static setupEventListeners() {
        this.setupNavigation();
        this.setupBookingForm();
        this.setupFlightSelection();
        this.setupPassengerForms();
        this.setupSummary();
        this.setupBackButtons();
    }

    static setupNavigation() {
        const bookFlightBtn = DomHelper.getElement('bookFlightBtn');
        const navLinks = DomHelper.queryAll('.nav-link');
        const sections = DomHelper.queryAll('.section');

        bookFlightBtn?.addEventListener('click', () => this.showBookingProcess());

        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                this.handleNavigation(link, navLinks, sections);
            });
        });
    }

    static showBookingProcess() {
        const sections = DomHelper.queryAll('.section');
        sections.forEach(section => DomHelper.removeClass(section, 'active'));
        
        DomHelper.addClass(DomHelper.getElement('booking-process'), 'active');
        
        const navLinks = DomHelper.queryAll('.nav-link');
        navLinks.forEach(link => DomHelper.removeClass(link, 'active'));
        
        const bookingLink = document.querySelector('.nav-link[href="#booking"]');
        if (bookingLink) DomHelper.addClass(bookingLink, 'active');
    }

    static handleNavigation(clickedLink, allLinks, allSections) {
        allLinks.forEach(link => DomHelper.removeClass(link, 'active'));
        DomHelper.addClass(clickedLink, 'active');
        
        const targetId = clickedLink.getAttribute('href').substring(1);
        allSections.forEach(section => {
            DomHelper.removeClass(section, 'active');
            if (section.id === targetId) {
                DomHelper.addClass(section, 'active');
            }
        });
    }

    static setupBookingForm() {
        const flightTypeRadios = DomHelper.queryAll('input[name="flightType"]');
        const searchFlightsBtn = DomHelper.getElement('searchFlights');

        flightTypeRadios.forEach(radio => {
            radio.addEventListener('change', (e) => this.toggleReturnDateField(e.target.value));
        });

        searchFlightsBtn?.addEventListener('click', () => this.handleBookingFormSubmit());
    }

    static toggleReturnDateField(flightType) {
        const returnDateGroup = DomHelper.getElement('returnDateGroup');
        const returnDateInput = DomHelper.getElement('returnDate');
        
        if (flightType === FLIGHT_TYPES.ONE_WAY) {
            DomHelper.setElementDisplay(returnDateGroup, false);
            returnDateInput?.removeAttribute('required');
        } else {
            DomHelper.setElementDisplay(returnDateGroup, true);
            returnDateInput?.setAttribute('required', 'true');
        }
    }

    static handleBookingFormSubmit() {
        try {
            const formData = BookingService.extractFormData('bookingForm');
            BookingService.storeSearchCriteria(formData);
            BookingService.validateSearchCriteria();
            
            this.markStepComplete(1);
            this.showStep(2);
            this.displayAvailableFlights();
        } catch (error) {
            alert(error.message);
        }
    }

    static setupFlightSelection() {
        // Event handlers are set up in displayAvailableFlights
    }

    static displayAvailableFlights() {
        const flightsContainer = DomHelper.getElement('flightsContainer');
        DomHelper.setInnerHTML(flightsContainer, '');
        
        const availableFlights = BookingService.findFlightsByCriteria();
        
        if (availableFlights.length === 0) {
            this.showNoFlightsMessage();
            return;
        }
        
        availableFlights.forEach(flight => {
            const flightCard = FlightCardComponent.create(flight);
            flightsContainer.appendChild(flightCard);
        });
        
        this.setupFlightSelectionHandlers();
    }

    static showNoFlightsMessage() {
        const flightsContainer = DomHelper.getElement('flightsContainer');
        DomHelper.setInnerHTML(flightsContainer, `
            <div class="no-flights">
                <i class="fas fa-plane-slash"></i>
                <h3>No flights found</h3>
                <p>Sorry, we couldn't find any flights matching your criteria.</p>
                <button class="btn-secondary" onclick="ApplicationController.showStep(1)">Modify Search</button>
            </div>
        `);
    }

    static setupFlightSelectionHandlers() {
        const selectButtons = DomHelper.queryAll('.select-flight');
        
        selectButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                const flightId = e.target.getAttribute('data-flight-id');
                this.selectFlight(flightId);
            });
        });
    }

    static selectFlight(flightId) {
        BookingService.selectFlight(flightId);
        
        if (confirm(`Confirm selection: ${bookingData.selectedFlight.flightNumber} for $${bookingData.selectedFlight.price}?`)) {
            this.markStepComplete(2);
            this.showStep(3);
            PassengerFormComponent.generateForms(bookingData.searchCriteria.passengers);
        }
    }

    static setupPassengerForms() {
        const toSummaryBtn = DomHelper.getElement('toSummary');
        toSummaryBtn?.addEventListener('click', () => this.validateAndProceedToSummary());
    }

    static validateAndProceedToSummary() {
        if (PassengerFormComponent.validateAllForms()) {
            this.markStepComplete(3);
            this.showStep(4);
            PromoCodeComponent.generatePromoSection();
            SummaryComponent.generate();
        } else {
            alert('Please fix all validation errors before proceeding.');
            const firstError = document.querySelector('.error');
            firstError?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }

    static setupSummary() {
        const confirmBookingBtn = DomHelper.getElement('confirmBooking');
        const newBookingBtn = DomHelper.getElement('newBooking');
        
        confirmBookingBtn?.addEventListener('click', () => this.confirmBooking());
        newBookingBtn?.addEventListener('click', () => this.startNewBooking());
    }

    static confirmBooking() {
        const confirmBtn = DomHelper.getElement('confirmBooking');
        if (!confirmBtn) return;
        
        const originalText = confirmBtn.innerHTML;
        confirmBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
        confirmBtn.disabled = true;
        
        setTimeout(() => {
            this.finalizeBooking();
            confirmBtn.innerHTML = originalText;
            confirmBtn.disabled = false;
        }, 2000);
    }

    static finalizeBooking() {
        const bookingReference = `IA${BookingService.generateBookingReference()}`;
        const totalPrice = BookingService.calculateTotalPrice();
        
        bookingData.bookingSummary = {
            bookingReference: bookingReference,
            totalPrice: totalPrice,
            bookingTime: new Date().toLocaleString(),
            status: 'Confirmed'
        };
        
        this.markStepComplete(4);
        this.showSuccessMessage();
    }

    static showSuccessMessage() {
        DomHelper.queryAll('.form-step').forEach(step => DomHelper.removeClass(step, 'active'));
        
        const successMessage = DomHelper.getElement('successMessage');
        if (successMessage) {
            const { bookingReference } = bookingData.bookingSummary;
            const passengerEmail = bookingData.passengers[0]?.email || 'your email';
            const selectedFlight = bookingData.selectedFlight;
            const appliedPromo = bookingData.appliedPromo;
            
            let promoText = '';
            if (appliedPromo) {
                const discount = PromoCodeService.calculateDiscount(
                    BookingService.getBasePrice(), 
                    appliedPromo
                );
                promoText = `<p><strong>Promo Applied:</strong> ${appliedPromo.code} (Saved: $${discount})</p>`;
            }
            
            const detailsHTML = `
                <div class="success-details">
                    <h4><i class="fas fa-ticket-alt"></i> Booking Details</h4>
                    <p><strong>Booking Reference:</strong> ${bookingReference}</p>
                    <p><strong>Flight:</strong> ${selectedFlight.flightNumber} - ${selectedFlight.from} to ${selectedFlight.to}</p>
                    <p><strong>Departure:</strong> ${selectedFlight.departDate} at ${selectedFlight.departTime}</p>
                    <p><strong>Passengers:</strong> ${bookingData.searchCriteria.passengers}</p>
                    ${promoText}
                    <p><strong>Total Paid:</strong> $${bookingData.bookingSummary.totalPrice}</p>
                    <p><strong>Confirmation sent to:</strong> ${passengerEmail}</p>
                </div>
            `;
            
            const messageParagraph = successMessage.querySelector('p');
            if (messageParagraph) {
                messageParagraph.innerHTML = `Your booking has been confirmed! 🎉`;
                messageParagraph.insertAdjacentHTML('afterend', detailsHTML);
            }
            
            DomHelper.removeClass(successMessage, 'hidden');
        }
    }

    static startNewBooking() {
        bookingData = new BookingData();
        completedSteps.clear();
        DomHelper.hideElement(DomHelper.getElement('successMessage'));
        this.showStep(1);
        DomHelper.resetForm('bookingForm');
        this.setTestData();
        
        // Reset progress UI
        DomHelper.queryAll('.progress-step').forEach(step => {
            DomHelper.removeClass(step, 'completed');
            const stepNumber = step.getAttribute('data-step');
            const stepIcon = step.querySelector('.step-icon');
            if (stepIcon) {
                stepIcon.innerHTML = stepNumber;
            }
        });
        
        DomHelper.queryAll('.form-step').forEach(step => {
            DomHelper.removeClass(step, 'completed');
        });
    }

    static setupBackButtons() {
        DomHelper.getElement('backToBooking')?.addEventListener('click', () => this.showStep(1));
        DomHelper.getElement('backToFlights')?.addEventListener('click', () => this.showStep(2));
        DomHelper.getElement('backToPassengers')?.addEventListener('click', () => this.showStep(3));
    }

    static showStep(stepNumber) {
        DomHelper.queryAll('.form-step').forEach(step => DomHelper.removeClass(step, 'active'));
        DomHelper.hideElement(DomHelper.getElement('successMessage'));
        
        const targetStep = DomHelper.getElement(`step-${stepNumber}`);
        if (targetStep) DomHelper.addClass(targetStep, 'active');
        
        this.updateProgressBar(stepNumber);
    }

    static updateProgressBar(currentStep) {
        const progressSteps = DomHelper.queryAll('.progress-step');
        const progressFill = DomHelper.getElement('progressFill');
        
        progressSteps.forEach((step, index) => {
            if (index < currentStep) {
                DomHelper.addClass(step, 'active');
            } else {
                DomHelper.removeClass(step, 'active');
            }
            
            // Mark completed steps
            if (completedSteps.has(index + 1)) {
                DomHelper.addClass(step, 'completed');
                const stepIcon = step.querySelector('.step-icon');
                if (stepIcon) {
                    stepIcon.innerHTML = '<i class="fas fa-check"></i>';
                }
            }
        });
        
        if (progressFill) {
            const progressPercentage = ((currentStep - 1) / 3) * 100;
            progressFill.style.width = `${progressPercentage}%`;
        }
    }

    static markStepComplete(stepNumber) {
        completedSteps.add(stepNumber);
        this.updateStepUI(stepNumber, 'completed');
    }

    static updateStepUI(stepNumber, status) {
        const stepElement = DomHelper.getElement(`step-${stepNumber}`);
        const progressStep = document.querySelector(`[data-step="${stepNumber}"]`);
        
        if (stepElement) {
            DomHelper.addClass(stepElement, status);
        }
        
        if (progressStep && status === 'completed') {
            DomHelper.addClass(progressStep, 'completed');
            const stepIcon = progressStep.querySelector('.step-icon');
            if (stepIcon) {
                stepIcon.innerHTML = '<i class="fas fa-check"></i>';
            }
        }
    }

    static setMinDates() {
        const today = new Date().toISOString().split('T')[0];
        const departDate = DomHelper.getElement('departDate');
        const returnDate = DomHelper.getElement('returnDate');
        
        if (departDate) departDate.min = today;
        if (returnDate) returnDate.min = today;
    }

    static setTestData() {
        DomHelper.getElement('from').value = 'New York (JFK)';
        DomHelper.getElement('to').value = 'London (LHR)';
        DomHelper.getElement('departDate').value = '2024-02-15';
        DomHelper.getElement('returnDate').value = '2024-02-22';
    }
}

document.addEventListener('DOMContentLoaded', () => {
    ApplicationController.initialize();
});