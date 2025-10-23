const { ipcRenderer } = require('electron');

// Timer state
let timerInterval = null;
let timeLeft = 0;
let isRunning = false;
let currentPreset = null;
let tomatoCycle = 1;
let totalTomatoCycles = 4;

// P Tasks state
let tasks = [];
let currentEditTaskId = null;
let continuousAlarmInterval = null;
let continuousAlarmTimeout = null;
let reminderCheckInterval = null;
let currentTaskSettingsId = null;

// Settings
let settings = {
    alwaysOnTop: true,
    primaryTimezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    timeFormat: '12hour',
    showSecondTimezone: false,
    secondTimezone: 'UTC',
    meeting60Alert: 50,
    meeting60Message: 'Create action items from meeting',
    meeting60Alarm: 'beep-triple',
    meeting30Alert: 25,
    meeting30Message: 'Create action items from meeting',
    meeting30Alarm: 'beep-triple',
    tomatoWorkDuration: 25,
    tomatoShortBreak: 5,
    tomatoLongBreak: 15,
    tomatoCycles: 4,
    soundEnabled: true,
    alarmSound: 'beep-triple'
};

// DOM elements
const elements = {
    localTime: document.getElementById('localTime'),
    secondTime: document.getElementById('secondTime'),
    secondTimezone: document.getElementById('secondTimezone'),
    secondTimezoneLabel: document.getElementById('secondTimezoneLabel'),
    timerDisplay: document.getElementById('timerDisplay'),
    startBtn: document.getElementById('startBtn'),
    pauseBtn: document.getElementById('pauseBtn'),
    resetBtn: document.getElementById('resetBtn'),
    hours: document.getElementById('hours'),
    minutes: document.getElementById('minutes'),
    seconds: document.getElementById('seconds'),
    meeting60Btn: document.getElementById('meeting60Btn'),
    meeting30Btn: document.getElementById('meeting30Btn'),
    tomatoBtn: document.getElementById('tomatoBtn'),
    tomatoOptions: document.getElementById('tomatoOptions'),
    currentCycle: document.getElementById('currentCycle'),
    totalCycles: document.getElementById('totalCycles'),
    cycleIndicators: document.getElementById('cycleIndicators'),
    nextBreakInfo: document.getElementById('nextBreakInfo'),
    settingsBtn: document.getElementById('settingsBtn'),
    settingsModal: document.getElementById('settingsModal'),
    closeSettings: document.getElementById('closeSettings'),
    saveSettings: document.getElementById('saveSettings'),
    cancelSettings: document.getElementById('cancelSettings'),
    timerSound: document.getElementById('timerSound'),
    tasksList: document.getElementById('tasksList'),
    addTaskBtn: document.getElementById('addTaskBtn')
};

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    console.log('App initializing...');
    
    try {
        // Test basic functionality first
        document.getElementById('currentDate').textContent = 'App Starting...';
        
        loadSettings();
        setupEventListeners();
        setupTaskEventListeners();
        updateClocks();
        updateDisplay();
        
        // Start clock updates
        setInterval(updateClocks, 1000);
        
        console.log('App initialized successfully');
        document.getElementById('currentDate').textContent = new Date().toLocaleDateString();
        
    } catch (error) {
        console.error('Initialization error:', error);
        document.getElementById('currentDate').textContent = 'Error: ' + error.message;
    }
});

// Load settings from localStorage
function loadSettings() {
    const saved = localStorage.getItem('podertimerSettings');
    if (saved) {
        settings = { ...settings, ...JSON.parse(saved) };
    }
}

// Save settings to localStorage
function saveSettings() {
    localStorage.setItem('podertimerSettings', JSON.stringify(settings));
}

// Update clocks
function updateClocks() {
    const now = new Date();
    
    // Update current date
    const dateOptions = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    document.getElementById('currentDate').textContent = now.toLocaleDateString('en-US', dateOptions);
    
    // Update local time
    const timeOptions = {
        hour12: settings.timeFormat === '12hour',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    };
    if (elements.localTime) {
        elements.localTime.textContent = now.toLocaleTimeString('en-US', timeOptions);
    }
    
    // Update second timezone if enabled
    if (settings.showSecondTimezone && elements.secondTime) {
        elements.secondTime.textContent = now.toLocaleTimeString('en-US', {
            ...timeOptions,
            timeZone: settings.secondTimezone
        });
        elements.secondTimezone.style.display = 'block';
        elements.secondTimezoneLabel.textContent = settings.secondTimezone;
    } else if (elements.secondTimezone) {
        elements.secondTimezone.style.display = 'none';
    }
}

// Update timer display
function updateDisplay() {
    const hours = Math.floor(timeLeft / 3600);
    const minutes = Math.floor((timeLeft % 3600) / 60);
    const seconds = timeLeft % 60;
    
    const display = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    if (elements.timerDisplay) {
        elements.timerDisplay.textContent = display;
    }
}

// Update inputs from timer
function updateInputsFromTimer() {
    if (!isRunning) {
        const hours = Math.floor(timeLeft / 3600);
        const minutes = Math.floor((timeLeft % 3600) / 60);
        const seconds = timeLeft % 60;
        
        if (elements.hours) elements.hours.value = hours;
        if (elements.minutes) elements.minutes.value = minutes;
        if (elements.seconds) elements.seconds.value = seconds;
    }
}

// Update timer from inputs
function updateTimerFromInputs() {
    if (!isRunning) {
        const hours = parseInt(elements.hours?.value) || 0;
        const minutes = parseInt(elements.minutes?.value) || 0;
        const seconds = parseInt(elements.seconds?.value) || 0;
        
        timeLeft = hours * 3600 + minutes * 60 + seconds;
        updateDisplay();
    }
}

// Start timer
function startTimer() {
    if (timeLeft <= 0 && !currentPreset) {
        updateTimerFromInputs();
    }
    
    if (timeLeft > 0) {
        isRunning = true;
        if (elements.startBtn) elements.startBtn.style.display = 'none';
        if (elements.pauseBtn) elements.pauseBtn.style.display = 'inline-block';
        
        timerInterval = setInterval(() => {
            timeLeft--;
            updateDisplay();
            
            if (timeLeft <= 0) {
                timerFinished();
            }
        }, 1000);
    }
}

// Pause timer
function pauseTimer() {
    isRunning = false;
    clearInterval(timerInterval);
    if (elements.startBtn) elements.startBtn.style.display = 'inline-block';
    if (elements.pauseBtn) elements.pauseBtn.style.display = 'none';
}

// Reset timer
function resetTimer() {
    pauseTimer();
    
    if (currentPreset) {
        setPreset(currentPreset);
    } else {
        timeLeft = 0;
        updateDisplay();
        updateInputsFromTimer();
    }
}

// Set preset timer
function setPreset(preset) {
    if (isRunning) {
        pauseTimer();
    }
    
    currentPreset = preset;
    
    switch (preset) {
        case 'meeting60':
            timeLeft = settings.meeting60Alert * 60;
            if (elements.tomatoOptions) elements.tomatoOptions.style.display = 'none';
            break;
        case 'meeting30':
            timeLeft = settings.meeting30Alert * 60;
            if (elements.tomatoOptions) elements.tomatoOptions.style.display = 'none';
            break;
        case 'tomato':
            timeLeft = settings.tomatoWorkDuration * 60;
            if (elements.tomatoOptions) elements.tomatoOptions.style.display = 'block';
            tomatoCycle = 1;
            updateTomatoIndicators();
            break;
    }
    
    updateDisplay();
    updateInputsFromTimer();
}

// Timer finished
function timerFinished() {
    pauseTimer();
    
    let message = 'Timer finished!';
    let alarmType = settings.alarmSound;
    
    if (currentPreset === 'meeting60') {
        message = settings.meeting60Message;
        alarmType = settings.meeting60Alarm;
    } else if (currentPreset === 'meeting30') {
        message = settings.meeting30Message;
        alarmType = settings.meeting30Alarm;
    } else if (currentPreset === 'tomato') {
        handleTomatoCompletion();
        return;
    }
    
    playAlarmSound(alarmType);
    showNotification('Timer Complete', message);
}

// Handle Pomodoro completion
function handleTomatoCompletion() {
    // Simple Pomodoro handling
    if (tomatoCycle < totalTomatoCycles) {
        tomatoCycle++;
        timeLeft = settings.tomatoShortBreak * 60;
        showNotification('Work Complete!', `Take a ${settings.tomatoShortBreak} minute break`);
    } else {
        tomatoCycle = 1;
        timeLeft = settings.tomatoLongBreak * 60;
        showNotification('Cycle Complete!', `Take a ${settings.tomatoLongBreak} minute long break`);
    }
    
    updateTomatoIndicators();
    playAlarmSound(settings.alarmSound);
    updateDisplay();
    updateInputsFromTimer();
}

// Update tomato indicators
function updateTomatoIndicators() {
    if (elements.currentCycle) elements.currentCycle.textContent = tomatoCycle;
    if (elements.totalCycles) elements.totalCycles.textContent = totalTomatoCycles;
    
    // Update cycle indicators
    if (elements.cycleIndicators) {
        elements.cycleIndicators.innerHTML = '';
        for (let i = 1; i <= totalTomatoCycles; i++) {
            const indicator = document.createElement('span');
            indicator.className = 'cycle-indicator';
            if (i < tomatoCycle) {
                indicator.classList.add('completed');
                indicator.textContent = '✅';
            } else if (i === tomatoCycle) {
                indicator.classList.add('current');
                indicator.textContent = '🔄';
            } else {
                indicator.textContent = '⭕';
            }
            elements.cycleIndicators.appendChild(indicator);
        }
    }
    
    // Update next break info
    if (elements.nextBreakInfo) {
        if (tomatoCycle % settings.tomatoCycles === 0) {
            elements.nextBreakInfo.textContent = `Next: ${settings.tomatoLongBreak} min long break`;
        } else {
            elements.nextBreakInfo.textContent = `Next: ${settings.tomatoShortBreak} min break`;
        }
    }
}

// Setup event listeners
function setupEventListeners() {
    // Timer controls
    if (elements.startBtn) elements.startBtn.addEventListener('click', startTimer);
    if (elements.pauseBtn) elements.pauseBtn.addEventListener('click', pauseTimer);
    if (elements.resetBtn) elements.resetBtn.addEventListener('click', resetTimer);
    
    // Manual time inputs
    if (elements.hours) elements.hours.addEventListener('change', updateTimerFromInputs);
    if (elements.minutes) elements.minutes.addEventListener('change', updateTimerFromInputs);
    if (elements.seconds) elements.seconds.addEventListener('change', updateTimerFromInputs);
    
    // Preset buttons
    if (elements.meeting60Btn) {
        elements.meeting60Btn.addEventListener('click', () => {
            setPreset('meeting60');
            startTimer();
        });
    }
    if (elements.meeting30Btn) {
        elements.meeting30Btn.addEventListener('click', () => {
            setPreset('meeting30');
            startTimer();
        });
    }
    
    // Meeting dropdown functionality
    setupMeetingDropdowns();
    
    if (elements.tomatoBtn) {
        elements.tomatoBtn.addEventListener('click', () => setPreset('tomato'));
    }
    
    // Quick timer buttons (additive)
    const quick1Btn = document.getElementById('quick1Btn');
    if (quick1Btn) {
        quick1Btn.addEventListener('click', () => {
            addTimeToTimer(1);
        });
    }
    
    const quick5Btn = document.getElementById('quick5Btn');
    if (quick5Btn) {
        quick5Btn.addEventListener('click', () => {
            addTimeToTimer(5);
        });
    }
    
    const quick10Btn = document.getElementById('quick10Btn');
    if (quick10Btn) {
        quick10Btn.addEventListener('click', () => {
            addTimeToTimer(10);
        });
    }
    
    // Settings button
    if (elements.settingsBtn) {
        elements.settingsBtn.addEventListener('click', openSettings);
    }
    
    // Tab navigation
    setupTabNavigation();
    
    // P Tasks functionality
    setupTaskEventListeners();
}

// Setup tab navigation
function setupTabNavigation() {
    const tabButtons = document.querySelectorAll('.nav-tab');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const tabName = button.dataset.tab;
            
            // Remove active class from all tabs and contents
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked tab and corresponding content
            button.classList.add('active');
            const targetContent = document.getElementById(tabName + 'Tab');
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });
}

// Setup meeting dropdown functionality
function setupMeetingDropdowns() {
    // Meeting 60 dropdowns
    const meeting60TimeSelect = document.getElementById('meeting60TimeSelect');
    const meeting60AlarmSelect = document.getElementById('meeting60AlarmSelect');
    const meeting60Dropdown = document.getElementById('meeting60Dropdown');
    
    if (meeting60TimeSelect) {
        meeting60TimeSelect.addEventListener('change', (e) => {
            settings.meeting60Alert = parseInt(e.target.value);
            saveSettings();
        });
    }
    
    if (meeting60AlarmSelect) {
        meeting60AlarmSelect.addEventListener('change', (e) => {
            settings.meeting60Alarm = e.target.value;
            saveSettings();
        });
    }
    
    // Meeting 30 dropdowns
    const meeting30TimeSelect = document.getElementById('meeting30TimeSelect');
    const meeting30AlarmSelect = document.getElementById('meeting30AlarmSelect');
    const meeting30Dropdown = document.getElementById('meeting30Dropdown');
    
    if (meeting30TimeSelect) {
        meeting30TimeSelect.addEventListener('change', (e) => {
            settings.meeting30Alert = parseInt(e.target.value);
            saveSettings();
        });
    }
    
    if (meeting30AlarmSelect) {
        meeting30AlarmSelect.addEventListener('change', (e) => {
            settings.meeting30Alarm = e.target.value;
            saveSettings();
        });
    }
    
    // Toggle dropdowns on button hover or click
    const meeting60Btn = document.getElementById('meeting60Btn');
    const meeting30Btn = document.getElementById('meeting30Btn');
    
    if (meeting60Btn && meeting60Dropdown) {
        meeting60Btn.addEventListener('mouseenter', () => {
            meeting60Dropdown.style.display = 'block';
        });
        meeting60Btn.addEventListener('mouseleave', () => {
            setTimeout(() => {
                if (!meeting60Dropdown.matches(':hover')) {
                    meeting60Dropdown.style.display = 'none';
                }
            }, 200);
        });
        if (meeting60Dropdown) {
            meeting60Dropdown.addEventListener('mouseleave', () => {
                meeting60Dropdown.style.display = 'none';
            });
        }
    }
    
    if (meeting30Btn && meeting30Dropdown) {
        meeting30Btn.addEventListener('mouseenter', () => {
            meeting30Dropdown.style.display = 'block';
        });
        meeting30Btn.addEventListener('mouseleave', () => {
            setTimeout(() => {
                if (!meeting30Dropdown.matches(':hover')) {
                    meeting30Dropdown.style.display = 'none';
                }
            }, 200);
        });
        if (meeting30Dropdown) {
            meeting30Dropdown.addEventListener('mouseleave', () => {
                meeting30Dropdown.style.display = 'none';
            });
        }
    }
    
    // Initialize dropdown values from settings
    if (meeting60TimeSelect) meeting60TimeSelect.value = settings.meeting60Alert;
    if (meeting60AlarmSelect) meeting60AlarmSelect.value = settings.meeting60Alarm;
    if (meeting30TimeSelect) meeting30TimeSelect.value = settings.meeting30Alert;
    if (meeting30AlarmSelect) meeting30AlarmSelect.value = settings.meeting30Alarm;
}

// Settings functions
function openSettings() {
    console.log('Opening settings...');
    if (elements.settingsModal) {
        elements.settingsModal.style.display = 'flex';
    }
}

// Basic audio system
function playAlarmSound(alarmType = 'beep-triple') {
    if (!settings.soundEnabled) return;
    
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.value = 800;
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.2);
        
        // Play multiple beeps for triple
        if (alarmType === 'beep-triple') {
            setTimeout(() => playAlarmSound('beep-once'), 300);
            setTimeout(() => playAlarmSound('beep-once'), 600);
        }
    } catch (error) {
        console.log('Audio not available');
    }
}

// Show notification
function showNotification(title, message) {
    if ('Notification' in window && Notification.permission === 'granted') {
        new Notification(title, { body: message });
    } else {
        alert(title + ': ' + message);
    }
}

// Collapsible controls (basic version)
function setupCollapsibleControls() {
    const pomodoroToggle = document.getElementById('pomodoroControlsToggle');
    const pomodoroContent = document.getElementById('pomodoroControlsContent');
    
    if (pomodoroToggle && pomodoroContent) {
        pomodoroToggle.addEventListener('click', () => {
            const isExpanded = pomodoroContent.style.display !== 'none';
            pomodoroContent.style.display = isExpanded ? 'none' : 'block';
            pomodoroToggle.classList.toggle('active', !isExpanded);
        });
    }
}

// P Tasks functionality
function setupTaskEventListeners() {
    const addTaskBtn = document.getElementById('addTaskBtn');
    if (addTaskBtn) {
        addTaskBtn.addEventListener('click', addTask);
    }
    
    // Load tasks from localStorage
    loadTasks();
    displayTasks();
}

function addTask() {
    const taskText = prompt('Enter task description:');
    if (taskText && taskText.trim()) {
        const newTask = {
            id: Date.now(),
            text: taskText.trim(),
            completed: false,
            created: new Date().toLocaleString(),
            priority: 'normal'
        };
        
        tasks.push(newTask);
        saveTasks();
        displayTasks();
    }
}

function toggleTask(taskId) {
    const task = tasks.find(t => t.id === taskId);
    if (task) {
        task.completed = !task.completed;
        saveTasks();
        displayTasks();
    }
}

function deleteTask(taskId) {
    if (confirm('Are you sure you want to delete this task?')) {
        tasks = tasks.filter(t => t.id !== taskId);
        saveTasks();
        displayTasks();
    }
}

function editTask(taskId) {
    const task = tasks.find(t => t.id === taskId);
    if (task) {
        const newText = prompt('Edit task description:', task.text);
        if (newText && newText.trim()) {
            task.text = newText.trim();
            saveTasks();
            displayTasks();
        }
    }
}

function displayTasks() {
    const tasksList = document.getElementById('tasksList');
    if (!tasksList) return;
    
    if (tasks.length === 0) {
        tasksList.innerHTML = `
            <div class="tasks-empty">
                <div class="tasks-empty-icon">📝</div>
                <div class="tasks-empty-text">No tasks yet. Click "+ Add Task" to get started!</div>
            </div>
        `;
        return;
    }
    
    tasksList.innerHTML = tasks.map(task => `
        <div class="task-item ${task.completed ? 'completed' : ''}">
            <input type="checkbox" ${task.completed ? 'checked' : ''} 
                   onchange="toggleTask(${task.id})">
            <span class="task-text">${escapeHtml(task.text)}</span>
            <div class="task-actions">
                <button onclick="editTask(${task.id})" title="Edit task">✏️</button>
                <button onclick="deleteTask(${task.id})" title="Delete task">🗑️</button>
            </div>
            <div class="task-meta">Created: ${task.created}</div>
        </div>
    `).join('');
}

function loadTasks() {
    const saved = localStorage.getItem('podertimerTasks');
    if (saved) {
        tasks = JSON.parse(saved);
    }
}

function saveTasks() {
    localStorage.setItem('podertimerTasks', JSON.stringify(tasks));
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Make task functions globally available
window.toggleTask = toggleTask;
window.deleteTask = deleteTask;
window.editTask = editTask;

// IPC listeners
ipcRenderer.on('always-on-top-changed', (event, isOnTop) => {
    settings.alwaysOnTop = isOnTop;
    saveSettings();
});

console.log('Renderer script loaded');

// Add time to current timer (for +1, +5, +10 minute buttons)
function addTimeToTimer(minutes) {
    // If timer is not running and timeLeft is 0, get current input values first
    if (!isRunning && timeLeft === 0) {
        updateTimerFromInputs();
    }
    
    // Add the specified minutes to the timer
    timeLeft += minutes * 60;
    
    // Clear any current preset since we're manually adjusting
    currentPreset = null;
    
    // Update the display and inputs
    updateDisplay();
    updateInputsFromTimer();
    
    // Hide tomato options since this is not a pomodoro session
    if (elements.tomatoOptions) elements.tomatoOptions.style.display = 'none';
}