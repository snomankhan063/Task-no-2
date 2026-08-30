/**
 * ==========================================================================
 * Bright Future School — Events
 * Vanilla JavaScript Implementation
 * ==========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  // ------------------------------------------------------------------------
  // 1. Data Store: School Events
  // ------------------------------------------------------------------------
  const EVENTS_DATA = [
    {
      id: 'sports-day-2026',
      title: 'Annual Sports Day 2026',
      category: 'Sports',
      categoryClass: 'sports',
      date: 'September 15, 2026',
      isoDate: '2026-09-15T09:00:00',
      time: '9:00 AM – 3:00 PM',
      venue: 'School Sports Ground',
      shortDesc: 'Join us for a fun-filled day of sports, athletic competitions, track races, and team spirit.',
      fullDesc: 'Annual Sports Day brings students, teachers, and parents together for an exciting celebration of athletic excellence, sportsmanship, and teamwork. Students will participate in sprint races, relays, field events, and thrilling house matches.',
      schedule: [
        { time: '09:00 AM', activity: 'Opening Ceremony & March Past' },
        { time: '10:00 AM', activity: 'Track Events & 100m/200m Sprint Heats' },
        { time: '12:00 PM', activity: 'Team Games & Inter-House Tug of War' },
        { time: '02:00 PM', activity: 'Prize Distribution & Closing Remarks' }
      ],
      coordinator: 'Coach Miller (Athletics Dept)',
      isFeatured: true
    },
    {
      id: 'science-exhibition-2026',
      title: 'Science Exhibition & Innovation Fair',
      category: 'Workshops',
      categoryClass: 'workshop',
      date: 'September 20, 2026',
      isoDate: '2026-09-20T10:00:00',
      time: '10:00 AM – 2:00 PM',
      venue: 'Science Laboratory & Atrium',
      shortDesc: 'Showcase your creative science projects, working models, and sustainable technology experiments.',
      fullDesc: 'The Annual Science Exhibition is the premier platform for young innovators to demonstrate practical working models across Physics, Chemistry, Biology, and Environmental Sciences. Guest judges will evaluate and award the best projects.',
      schedule: [
        { time: '10:00 AM', activity: 'Exhibition Hall Opens for Visitors' },
        { time: '11:00 AM', activity: 'Judges Project Evaluation Rounds' },
        { time: '01:00 PM', activity: 'Live Interactive Science Experiments' },
        { time: '01:45 PM', activity: 'Young Innovator Awards Ceremony' }
      ],
      coordinator: 'Dr. Sarah Jenkins (Science Dept)',
      isFeatured: false
    },
    {
      id: 'quiz-competition-2026',
      title: 'Inter-School Quiz Competition',
      category: 'Competitions',
      categoryClass: 'competition',
      date: 'September 25, 2026',
      isoDate: '2026-09-25T11:00:00',
      time: '11:00 AM – 1:30 PM',
      venue: 'School Auditorium',
      shortDesc: 'Test your general knowledge, history, current affairs, and pop culture across fast-paced buzzer rounds.',
      fullDesc: 'Teams from eight regional schools will compete in a battle of intellect covering Science, History, Geography, Literature, and Current Affairs. Come represent our school or cheer for our home team!',
      schedule: [
        { time: '11:00 AM', activity: 'Team Introduction & Briefing' },
        { time: '11:15 AM', activity: 'Preliminary & Elimination Rounds' },
        { time: '12:15 PM', activity: 'Rapid-Fire Buzzer Finale' },
        { time: '01:15 PM', activity: 'Trophy Presentation & Certificates' }
      ],
      coordinator: 'Prof. David Vance (Quiz Society)',
      isFeatured: false
    },
    {
      id: 'art-club-exhibition-2026',
      title: 'Art Club Gallery & Craft Exhibition',
      category: 'Clubs',
      categoryClass: 'club',
      date: 'October 2, 2026',
      isoDate: '2026-10-02T10:00:00',
      time: '10:00 AM – 4:00 PM',
      venue: 'Art Room & East Gallery',
      shortDesc: 'Experience an expressive showcase of student paintings, pottery, digital art, and sculptures.',
      fullDesc: 'Bright Future School’s Art Club invites all students and families to immerse themselves in stunning visual artworks created throughout the term. Includes interactive watercolor and clay modeling mini-stations.',
      schedule: [
        { time: '10:00 AM', activity: 'Gallery Walkthrough & Curated Tour' },
        { time: '11:30 AM', activity: 'Live Watercolor Demonstration' },
        { time: '02:00 PM', activity: 'Hands-on Clay Craft Workshop' },
        { time: '03:30 PM', activity: 'People’s Choice Artwork Voting' }
      ],
      coordinator: 'Ms. Elena Torres (Fine Arts Dept)',
      isFeatured: false
    },
    {
      id: 'robotics-workshop-2026',
      title: 'Robotics & AI Hands-On Workshop',
      category: 'Workshops',
      categoryClass: 'workshop',
      date: 'October 10, 2026',
      isoDate: '2026-10-10T13:00:00',
      time: '1:00 PM – 4:00 PM',
      venue: 'Computer Lab 2',
      shortDesc: 'Build and code autonomous micro-rovers using Arduino sensors and beginner-friendly visual block coding.',
      fullDesc: 'A practical workshop designed for beginners and tech enthusiasts alike. Learn the fundamentals of robotics sensors, motor controllers, and obstacle avoidance algorithms in collaborative groups.',
      schedule: [
        { time: '01:00 PM', activity: 'Intro to Microcontrollers & Sensors' },
        { time: '02:00 PM', activity: 'Hardware Assembly & Motor Wiring' },
        { time: '03:00 PM', activity: 'Logic Programming & Testing' },
        { time: '03:45 PM', activity: 'Mini Rover Obstacle Course Run' }
      ],
      coordinator: 'Mr. Alex Rivera (STEM Coordinator)',
      isFeatured: false
    },
    {
      id: 'debate-championship-2026',
      title: 'Annual Parliamentary Debate Championship',
      category: 'Competitions',
      categoryClass: 'competition',
      date: 'October 18, 2026',
      isoDate: '2026-10-18T09:30:00',
      time: '9:30 AM – 1:00 PM',
      venue: 'Main Hall',
      shortDesc: 'Debate pressing global ethics, climate action, and technology policy in a structured debate format.',
      fullDesc: 'Sharpen your public speaking, persuasive rhetoric, and critical reasoning. Teams of two will debate provocative motions with structured preparation and cross-examination periods.',
      schedule: [
        { time: '09:30 AM', activity: 'Motion Announcement & Prep Time' },
        { time: '10:00 AM', activity: 'First Round Matchups' },
        { time: '11:30 AM', activity: 'Semi-Finals & Grand Debate' },
        { time: '12:45 PM', activity: 'Best Speaker & Team Accolades' }
      ],
      coordinator: 'Mrs. Claire Sterling (Debate Union)',
      isFeatured: false
    },
    {
      id: 'music-drama-night-2026',
      title: 'Music & Drama Club Autumn Showcase',
      category: 'Clubs',
      categoryClass: 'club',
      date: 'October 28, 2026',
      isoDate: '2026-10-28T17:00:00',
      time: '5:00 PM – 8:00 PM',
      venue: 'School Amphitheatre',
      shortDesc: 'An evening of live acoustic bands, classical orchestra pieces, and student-written one-act plays.',
      fullDesc: 'Join our performing arts department under the evening lights for musical numbers, choir harmonies, and theatrical performances prepared by the Drama Club.',
      schedule: [
        { time: '05:00 PM', activity: 'Acoustic Ensembles & Choir Overture' },
        { time: '06:00 PM', activity: 'One-Act Play: "Voices of Tomorrow"' },
        { time: '07:00 PM', activity: 'School Rock & Jazz Bands' },
        { time: '07:45 PM', activity: 'Grand Finale & Teacher Performance' }
      ],
      coordinator: 'Mr. Thomas Hayes (Music Faculty)',
      isFeatured: false
    },
    {
      id: 'swimming-gala-2026',
      title: 'Junior & Senior Swimming Gala',
      category: 'Sports',
      categoryClass: 'sports',
      date: 'November 5, 2026',
      isoDate: '2026-11-05T08:30:00',
      time: '8:30 AM – 1:00 PM',
      venue: 'Aquatic Center Pool',
      shortDesc: 'Freestyle, breaststroke, and medley relay races across all age divisions with school house points.',
      fullDesc: 'The annual swimming gala gathers our fastest swimmers to compete for individual medals and the coveted House Championship Shield. Lifeguards and medical staff will be on duty.',
      schedule: [
        { time: '08:30 AM', activity: 'Warm-up Laps & Marshal Call' },
        { time: '09:00 AM', activity: 'Junior 50m & 100m Races' },
        { time: '11:00 AM', activity: 'Senior Division & Medley Relays' },
        { time: '12:30 PM', activity: 'House Shield Presentation' }
      ],
      coordinator: 'Coach Rebecca Scott (Aquatics)',
      isFeatured: false
    }
  ];

  // ------------------------------------------------------------------------
  // 2. DOM Elements
  // ------------------------------------------------------------------------
  const eventsGrid = document.getElementById('events-grid');
  const emptyState = document.getElementById('empty-state');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const searchInput = document.getElementById('search-events-input');
  const mobileMenuBtn = document.getElementById('mobile-menu-toggle');
  const siteNav = document.getElementById('site-nav');
  const navLinks = document.querySelectorAll('.nav-link');
  
  // Featured event elements
  const countdownDays = document.getElementById('countdown-days');
  const countdownHours = document.getElementById('countdown-hours');
  const countdownMins = document.getElementById('countdown-mins');
  const countdownSecs = document.getElementById('countdown-secs');
  const btnViewFeatured = document.getElementById('btn-view-featured');
  const btnHeroFeatured = document.getElementById('btn-hero-featured');
  const btnExploreEvents = document.getElementById('btn-explore-events');
  const btnResetFilter = document.getElementById('btn-reset-filter');

  // Modals
  const detailsModalOverlay = document.getElementById('details-modal-overlay');
  const detailsModalClose = document.getElementById('details-modal-close');
  const detailsModalContent = document.getElementById('details-modal-content');

  const regModalOverlay = document.getElementById('reg-modal-overlay');
  const regModalClose = document.getElementById('reg-modal-close');
  const registrationForm = document.getElementById('event-registration-form');
  const regFormView = document.getElementById('reg-form-view');
  const regSuccessView = document.getElementById('reg-success-view');
  const btnSuccessBack = document.getElementById('btn-success-back');

  // Registrations drawer / list modal
  const btnMyRegistrations = document.getElementById('btn-my-registrations');
  const regCountBadge = document.getElementById('reg-count-badge');
  const regListModalOverlay = document.getElementById('reg-list-modal-overlay');
  const regListModalClose = document.getElementById('reg-list-modal-close');
  const regListContainer = document.getElementById('reg-list-container');

  // ------------------------------------------------------------------------
  // 3. State Management
  // ------------------------------------------------------------------------
  let currentCategory = 'All';
  let currentSearch = '';
  let activeEventForRegistration = null;

  // LocalStorage Key
  const STORAGE_KEY = 'bright_future_school_registrations_v1';

  function getSavedRegistrations() {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.error('Error reading localStorage:', e);
      return [];
    }
  }

  function saveRegistration(item) {
    const list = getSavedRegistrations();
    list.unshift(item); // prepend latest
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    updateRegistrationCount();
  }

  function deleteRegistration(regId) {
    let list = getSavedRegistrations();
    list = list.filter(r => r.id !== regId);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    updateRegistrationCount();
    renderRegistrationsList();
    showToast('Registration cancelled successfully.');
  }

  function updateRegistrationCount() {
    const list = getSavedRegistrations();
    if (regCountBadge) {
      regCountBadge.textContent = list.length;
      regCountBadge.style.display = list.length > 0 ? 'inline-block' : 'none';
    }
  }

  // ------------------------------------------------------------------------
  // 4. Render Event Cards
  // ------------------------------------------------------------------------
  function getCategorySvgIcon(catClass) {
    switch (catClass) {
      case 'sports':
        return `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.45 1-1 1H7c-.55 0-1-.45-1-1v-2.34"/><path d="M14 14.66V17c0 .55.45 1 1 1h2c.55 0 1-.45 1-1v-2.34"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>`;
      case 'workshop':
        return `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>`;
      case 'competition':
        return `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>`;
      case 'club':
        return `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>`;
      default:
        return `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>`;
    }
  }

  function renderEvents() {
    if (!eventsGrid) return;

    // Filter by category & search string
    const filtered = EVENTS_DATA.filter(event => {
      const matchesCat = (currentCategory === 'All') || 
        (currentCategory === 'Sports' && event.category === 'Sports') ||
        (currentCategory === 'Workshops' && event.category === 'Workshops') ||
        (currentCategory === 'Competitions' && event.category === 'Competitions') ||
        (currentCategory === 'Clubs' && event.category === 'Clubs');

      const matchesSearch = currentSearch === '' || 
        event.title.toLowerCase().includes(currentSearch.toLowerCase()) ||
        event.venue.toLowerCase().includes(currentSearch.toLowerCase()) ||
        event.shortDesc.toLowerCase().includes(currentSearch.toLowerCase()) ||
        event.category.toLowerCase().includes(currentSearch.toLowerCase());

      return matchesCat && matchesSearch;
    });

    if (filtered.length === 0) {
      eventsGrid.innerHTML = '';
      if (emptyState) emptyState.style.display = 'block';
      return;
    }

    if (emptyState) emptyState.style.display = 'none';

    eventsGrid.innerHTML = filtered.map(event => `
      <article class="event-card" id="card-${event.id}">
        <div class="event-card-top">
          <div class="event-icon-box ${event.categoryClass}">
            ${getCategorySvgIcon(event.categoryClass)}
          </div>
          <span class="event-category-badge ${event.categoryClass}">${event.category}</span>
        </div>
        <h3 class="event-card-title">${event.title}</h3>
        <p class="event-card-desc">${event.shortDesc}</p>
        
        <div class="event-card-details">
          <div class="detail-item">
            <span class="detail-item-icon">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>
            </span>
            <span><strong>${event.date}</strong></span>
          </div>
          <div class="detail-item">
            <span class="detail-item-icon">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            </span>
            <span>${event.time}</span>
          </div>
          <div class="detail-item">
            <span class="detail-item-icon">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
            </span>
            <span>${event.venue}</span>
          </div>
        </div>

        <div class="event-card-footer">
          <button class="btn btn-secondary btn-full btn-sm btn-open-details" data-event-id="${event.id}">
            <span>View Details</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 18 6-6-6-6"/></svg>
          </button>
        </div>
      </article>
    `).join('');

    // Attach click listeners to "View Details" buttons
    const detailBtns = eventsGrid.querySelectorAll('.btn-open-details');
    detailBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-event-id');
        openEventDetailsModal(id);
      });
    });
  }

  // ------------------------------------------------------------------------
  // 5. Category Filtering & Search Listeners
  // ------------------------------------------------------------------------
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentCategory = btn.getAttribute('data-category');
      renderEvents();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      currentSearch = e.target.value.trim();
      renderEvents();
    });
  }

  if (btnResetFilter) {
    btnResetFilter.addEventListener('click', () => {
      currentCategory = 'All';
      currentSearch = '';
      if (searchInput) searchInput.value = '';
      filterButtons.forEach(b => {
        if (b.getAttribute('data-category') === 'All') {
          b.classList.add('active');
        } else {
          b.classList.remove('active');
        }
      });
      renderEvents();
    });
  }

  // ------------------------------------------------------------------------
  // 6. Featured Event Countdown Timer
  // ------------------------------------------------------------------------
  function startFeaturedCountdown() {
    const featuredEvent = EVENTS_DATA.find(e => e.isFeatured);
    if (!featuredEvent) return;

    // Target date from featured event ISO string
    const targetDate = new Date(featuredEvent.isoDate).getTime();

    function updateTimer() {
      const now = new Date().getTime();
      const diff = targetDate - now;

      if (diff <= 0) {
        if (countdownDays) countdownDays.textContent = '00';
        if (countdownHours) countdownHours.textContent = '00';
        if (countdownMins) countdownMins.textContent = '00';
        if (countdownSecs) countdownSecs.textContent = '00';
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const secs = Math.floor((diff % (1000 * 60)) / 1000);

      if (countdownDays) countdownDays.textContent = String(days).padStart(2, '0');
      if (countdownHours) countdownHours.textContent = String(hours).padStart(2, '0');
      if (countdownMins) countdownMins.textContent = String(mins).padStart(2, '0');
      if (countdownSecs) countdownSecs.textContent = String(secs).padStart(2, '0');
    }

    updateTimer();
    setInterval(updateTimer, 1000);
  }

  // ------------------------------------------------------------------------
  // 7. Event Details Modal
  // ------------------------------------------------------------------------
  function openEventDetailsModal(eventId) {
    const event = EVENTS_DATA.find(e => e.id === eventId);
    if (!event || !detailsModalContent) return;

    activeEventForRegistration = event;

    const scheduleHtml = event.schedule.map(item => `
      <div class="schedule-item">
        <span class="schedule-time">${item.time}</span>
        <span class="schedule-activity">${item.activity}</span>
      </div>
    `).join('');

    detailsModalContent.innerHTML = `
      <div class="modal-header-banner" style="background: ${getCategoryBannerGradient(event.categoryClass)};">
        <span class="modal-banner-tag">${event.category}</span>
        <button class="modal-close-btn" id="btn-close-details-inner" aria-label="Close modal">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </button>
      </div>
      <div class="modal-body">
        <h2 class="modal-title">${event.title}</h2>

        <div class="details-meta-grid">
          <div class="meta-item">
            <span class="meta-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>
            </span>
            <div class="meta-content">
              <span class="meta-label">Date</span>
              <span class="meta-value">${event.date}</span>
            </div>
          </div>
          <div class="meta-item">
            <span class="meta-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            </span>
            <div class="meta-content">
              <span class="meta-label">Time</span>
              <span class="meta-value">${event.time}</span>
            </div>
          </div>
          <div class="meta-item">
            <span class="meta-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
            </span>
            <div class="meta-content">
              <span class="meta-label">Venue</span>
              <span class="meta-value">${event.venue}</span>
            </div>
          </div>
          <div class="meta-item">
            <span class="meta-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
            </span>
            <div class="meta-content">
              <span class="meta-label">Coordinator</span>
              <span class="meta-value">${event.coordinator}</span>
            </div>
          </div>
        </div>

        <h4 class="details-section-title">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
          About this Event
        </h4>
        <p class="details-desc-text">${event.fullDesc}</p>

        <h4 class="details-section-title">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          Event Schedule
        </h4>
        <div class="schedule-timeline">
          ${scheduleHtml}
        </div>

        <div class="details-footer-actions">
          <button class="btn btn-secondary" id="btn-back-to-events-modal">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m15 18-6-6 6-6"/></svg>
            Back to Events
          </button>
          <button class="btn btn-primary btn-lg" id="btn-modal-register-now">
            <span>Register Now</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </button>
        </div>
      </div>
    `;

    // Modal close and action listeners
    const innerCloseBtn = document.getElementById('btn-close-details-inner');
    const backBtn = document.getElementById('btn-back-to-events-modal');
    const registerBtn = document.getElementById('btn-modal-register-now');

    if (innerCloseBtn) innerCloseBtn.addEventListener('click', closeDetailsModal);
    if (backBtn) backBtn.addEventListener('click', closeDetailsModal);
    if (registerBtn) {
      registerBtn.addEventListener('click', () => {
        closeDetailsModal();
        openRegistrationModal(event);
      });
    }

    detailsModalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function getCategoryBannerGradient(catClass) {
    switch (catClass) {
      case 'sports': return 'linear-gradient(135deg, #1e3a8a, #0284c7)';
      case 'workshop': return 'linear-gradient(135deg, #065f46, #059669)';
      case 'competition': return 'linear-gradient(135deg, #5b21b6, #7c3aed)';
      case 'club': return 'linear-gradient(135deg, #9a3412, #ea580c)';
      default: return 'linear-gradient(135deg, #1e3a8a, #2563eb)';
    }
  }

  function closeDetailsModal() {
    if (detailsModalOverlay) detailsModalOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (detailsModalClose) detailsModalClose.addEventListener('click', closeDetailsModal);
  if (detailsModalOverlay) {
    detailsModalOverlay.addEventListener('click', (e) => {
      if (e.target === detailsModalOverlay) closeDetailsModal();
    });
  }

  // ------------------------------------------------------------------------
  // 8. Registration Modal & Form Handling
  // ------------------------------------------------------------------------
  function openRegistrationModal(event) {
    activeEventForRegistration = event;

    // Reset Form views
    if (regFormView) regFormView.style.display = 'block';
    if (regSuccessView) regSuccessView.style.display = 'none';

    // Populate summary and fields
    const summaryEventName = document.getElementById('reg-event-summary-name');
    const summaryEventInfo = document.getElementById('reg-event-summary-info');
    const eventNameInput = document.getElementById('reg-event-name-input');

    if (summaryEventName) summaryEventName.textContent = event.title;
    if (summaryEventInfo) summaryEventInfo.textContent = `${event.date} • ${event.venue}`;
    if (eventNameInput) eventNameInput.value = event.title;

    // Clear form inputs
    const studentNameInput = document.getElementById('reg-student-name');
    const classSelect = document.getElementById('reg-student-class');
    const emailInput = document.getElementById('reg-student-email');

    if (studentNameInput) studentNameInput.value = '';
    if (classSelect) classSelect.value = '';
    if (emailInput) emailInput.value = '';

    // Clear errors
    clearFormErrors();

    if (regModalOverlay) {
      regModalOverlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeRegistrationModal() {
    if (regModalOverlay) regModalOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (regModalClose) regModalClose.addEventListener('click', closeRegistrationModal);
  if (regModalOverlay) {
    regModalOverlay.addEventListener('click', (e) => {
      if (e.target === regModalOverlay) closeRegistrationModal();
    });
  }

  function clearFormErrors() {
    const errorMessages = document.querySelectorAll('.field-error-msg');
    const errorInputs = document.querySelectorAll('.input-error');
    errorMessages.forEach(el => el.classList.remove('visible'));
    errorInputs.forEach(el => el.classList.remove('input-error'));
  }

  function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
  }

  if (registrationForm) {
    registrationForm.addEventListener('submit', (e) => {
      e.preventDefault();
      clearFormErrors();

      const studentNameInput = document.getElementById('reg-student-name');
      const classSelect = document.getElementById('reg-student-class');
      const emailInput = document.getElementById('reg-student-email');

      const studentName = studentNameInput ? studentNameInput.value.trim() : '';
      const studentClass = classSelect ? classSelect.value.trim() : '';
      const email = emailInput ? emailInput.value.trim() : '';

      let hasError = false;

      // Validate Name
      if (!studentName || studentName.length < 2) {
        hasError = true;
        studentNameInput.classList.add('input-error');
        const err = document.getElementById('error-student-name');
        if (err) err.classList.add('visible');
      }

      // Validate Class
      if (!studentClass) {
        hasError = true;
        classSelect.classList.add('input-error');
        const err = document.getElementById('error-student-class');
        if (err) err.classList.add('visible');
      }

      // Validate Email
      if (!email || !validateEmail(email)) {
        hasError = true;
        emailInput.classList.add('input-error');
        const err = document.getElementById('error-student-email');
        if (err) err.classList.add('visible');
      }

      if (hasError) return;

      // Registration record
      const regId = 'BFS-' + Math.floor(100000 + Math.random() * 900000);
      const newRegistration = {
        id: regId,
        studentName: studentName,
        studentClass: studentClass,
        email: email,
        eventId: activeEventForRegistration ? activeEventForRegistration.id : 'general',
        eventName: activeEventForRegistration ? activeEventForRegistration.title : 'School Event',
        eventDate: activeEventForRegistration ? activeEventForRegistration.date : 'Upcoming',
        eventVenue: activeEventForRegistration ? activeEventForRegistration.venue : 'School Campus',
        registeredAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
      };

      // Save to localStorage
      saveRegistration(newRegistration);

      // Populate Success Screen
      document.getElementById('success-student-name').textContent = newRegistration.studentName;
      document.getElementById('success-student-class').textContent = newRegistration.studentClass;
      document.getElementById('success-event-name').textContent = newRegistration.eventName;
      document.getElementById('success-event-date').textContent = newRegistration.eventDate;
      document.getElementById('success-event-venue').textContent = newRegistration.eventVenue;
      document.getElementById('success-reg-id').textContent = newRegistration.id;

      // Show Success View
      if (regFormView) regFormView.style.display = 'none';
      if (regSuccessView) regSuccessView.style.display = 'block';

      showToast(`Registration confirmed for ${newRegistration.studentName}!`);
    });
  }

  if (btnSuccessBack) {
    btnSuccessBack.addEventListener('click', () => {
      closeRegistrationModal();
      // Smooth scroll back to events section
      const eventsSection = document.getElementById('events');
      if (eventsSection) {
        eventsSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  // ------------------------------------------------------------------------
  // 9. My Registrations Drawer / Modal
  // ------------------------------------------------------------------------
  function renderRegistrationsList() {
    if (!regListContainer) return;
    const list = getSavedRegistrations();

    if (list.length === 0) {
      regListContainer.innerHTML = `
        <div style="text-align: center; padding: 2.5rem 1rem; color: var(--text-muted);">
          <svg style="margin: 0 auto 1rem; color: var(--text-light);" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>
          <p style="font-weight: 600; color: var(--primary-navy-dark); margin-bottom: 0.25rem;">No Active Registrations</p>
          <p style="font-size: 0.88rem;">You have not registered for any events yet.</p>
        </div>
      `;
      return;
    }

    regListContainer.innerHTML = `
      <div class="registrations-list">
        ${list.map(item => `
          <div class="reg-item-card">
            <div class="reg-item-info">
              <h4>${item.eventName}</h4>
              <p>👤 <strong>${item.studentName}</strong> (${item.studentClass})</p>
              <p>📅 ${item.eventDate} • 📍 ${item.eventVenue}</p>
              <p style="font-size: 0.75rem; color: var(--accent-gold); font-weight: 600;">ID: ${item.id} • ${item.registeredAt}</p>
            </div>
            <button class="reg-item-cancel" data-reg-id="${item.id}" title="Cancel registration">
              Cancel
            </button>
          </div>
        `).join('')}
      </div>
    `;

    // Attach cancel listeners
    const cancelBtns = regListContainer.querySelectorAll('.reg-item-cancel');
    cancelBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-reg-id');
        deleteRegistration(id);
      });
    });
  }

  if (btnMyRegistrations) {
    btnMyRegistrations.addEventListener('click', () => {
      renderRegistrationsList();
      if (regListModalOverlay) {
        regListModalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  }

  if (regListModalClose) {
    regListModalClose.addEventListener('click', () => {
      if (regListModalOverlay) regListModalOverlay.classList.remove('active');
      document.body.style.overflow = '';
    });
  }

  if (regListModalOverlay) {
    regListModalOverlay.addEventListener('click', (e) => {
      if (e.target === regListModalOverlay) {
        regListModalOverlay.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  }

  // ------------------------------------------------------------------------
  // 10. Featured Event Quick Links
  // ------------------------------------------------------------------------
  if (btnViewFeatured) {
    btnViewFeatured.addEventListener('click', () => {
      openEventDetailsModal('sports-day-2026');
    });
  }

  if (btnHeroFeatured) {
    btnHeroFeatured.addEventListener('click', () => {
      openEventDetailsModal('sports-day-2026');
    });
  }

  if (btnExploreEvents) {
    btnExploreEvents.addEventListener('click', () => {
      const el = document.getElementById('events');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    });
  }

  // ------------------------------------------------------------------------
  // 11. Mobile Navigation & Smooth Scrolling
  // ------------------------------------------------------------------------
  if (mobileMenuBtn && siteNav) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = siteNav.classList.toggle('open');
      mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
    });
  }

  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const targetHref = link.getAttribute('href');
      if (targetHref && targetHref.startsWith('#')) {
        e.preventDefault();
        const targetSection = document.querySelector(targetHref);
        if (targetSection) {
          targetSection.scrollIntoView({ behavior: 'smooth' });
        }
      }

      navLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');

      if (siteNav && siteNav.classList.contains('open')) {
        siteNav.classList.remove('open');
      }
    });
  });

  // ------------------------------------------------------------------------
  // 12. Keyboard Navigation (ESC to close modals)
  // ------------------------------------------------------------------------
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeDetailsModal();
      closeRegistrationModal();
      if (regListModalOverlay) {
        regListModalOverlay.classList.remove('active');
        document.body.style.overflow = '';
      }
    }
  });

  // ------------------------------------------------------------------------
  // 13. Toast Notification Helper
  // ------------------------------------------------------------------------
  function showToast(message) {
    let container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      container.className = 'toast-container';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4ade80" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
      <span>${message}</span>
    `;

    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  }

  // ------------------------------------------------------------------------
  // Initial Boot
  // ------------------------------------------------------------------------
  renderEvents();
  startFeaturedCountdown();
  updateRegistrationCount();
});
