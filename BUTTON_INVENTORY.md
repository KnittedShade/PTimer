# PoderTimer - Button & Feature Inventory

## Navigation & Tab Controls
| Button/Element | ID | Function | Location |
|---|---|---|---|
| ⏰ P Timer Tab | `data-tab="timer"` | Switch to timer tab | Top navigation |
| 📋 P Tasks Tab | `data-tab="tasks"` | Switch to tasks tab | Top navigation |

## Timer Controls (Main Interface)
| Button/Element | ID | Function | Location |
|---|---|---|---|
| ▶️ Start | `startBtn` | Start/resume timer | Timer controls |
| ⏸️ Pause | `pauseBtn` | Pause running timer | Timer controls |
| 🔄 Reset | `resetBtn` | Reset timer to 0 or preset value | Timer controls |

## Manual Timer Inputs
| Element | ID | Function | Location |
|---|---|---|---|
| Hours Input | `hours` | Set hours (0-23) | Manual timer section |
| Minutes Input | `minutes` | Set minutes (0-59) | Manual timer section |
| Seconds Input | `seconds` | Set seconds (0-59) | Manual timer section |

## Preset Timer Buttons
| Button | ID | Function | Location |
|---|---|---|---|
| ⏱️ 5 min | `quick5Btn` | Set 5-minute timer | Quick timers row |
| ⏱️ 10 min | `quick10Btn` | Set 10-minute timer | Quick timers row |
| 📋 Meeting (1 hr) | `meeting60Btn` | Set meeting timer (configurable) | Presets section |
| 📋 Meeting (30 min) | `meeting30Btn` | Set meeting timer (configurable) | Presets section |
| 🍅 Tomato | `tomatoBtn` | Start Pomodoro timer | Presets section |

## Pomodoro Controls
| Button/Element | ID | Function | Location |
|---|---|---|---|
| ⚙️ Adjust Settings | `pomodoroControlsToggle` | Toggle Pomodoro controls visibility | Tomato options |
| Work Time −− | `data-setting="tomatoWorkDuration" data-direction="-5"` | Decrease work time by 5 min | Pomodoro controls |
| Work Time − | `data-setting="tomatoWorkDuration" data-direction="-1"` | Decrease work time by 1 min | Pomodoro controls |
| Work Time + | `data-setting="tomatoWorkDuration" data-direction="1"` | Increase work time by 1 min | Pomodoro controls |
| Work Time ++ | `data-setting="tomatoWorkDuration" data-direction="5"` | Increase work time by 5 min | Pomodoro controls |
| Short Break − | `data-setting="tomatoShortBreak" data-direction="-1"` | Decrease short break by 1 min | Pomodoro controls |
| Short Break + | `data-setting="tomatoShortBreak" data-direction="1"` | Increase short break by 1 min | Pomodoro controls |
| Long Break −− | `data-setting="tomatoLongBreak" data-direction="-5"` | Decrease long break by 5 min | Pomodoro controls |
| Long Break − | `data-setting="tomatoLongBreak" data-direction="-1"` | Decrease long break by 1 min | Pomodoro controls |
| Long Break + | `data-setting="tomatoLongBreak" data-direction="1"` | Increase long break by 1 min | Pomodoro controls |
| Long Break ++ | `data-setting="tomatoLongBreak" data-direction="5"` | Increase long break by 5 min | Pomodoro controls |
| Total Cycles − | `data-setting="tomatoCycles" data-direction="-1"` | Decrease cycle count by 1 | Pomodoro controls |
| Total Cycles + | `data-setting="tomatoCycles" data-direction="1"` | Increase cycle count by 1 | Pomodoro controls |
| ✅ Mark Current Complete | `markCycleComplete` | Mark current cycle as complete | Cycle progress |
| 🔄 Reset All Cycles | `resetAllCycles` | Reset all cycles to beginning | Cycle progress |

## Settings Modal
| Button/Element | ID | Function | Location |
|---|---|---|---|
| ⚙️ Settings | `settingsBtn` | Open settings modal | Settings section |
| × Close | `closeSettings` | Close settings modal | Settings modal header |
| Save Settings | `saveSettings` | Save and apply settings | Settings modal footer |
| Cancel | `cancelSettings` | Close without saving | Settings modal footer |
| 🔊 Test Sound | `testSoundBtn` | Test selected alarm sound | Sound settings |

## Settings Controls
| Element | ID | Function | Location |
|---|---|---|---|
| Always on Top Toggle | `alwaysOnTopToggle` | Toggle always-on-top window | Display options |
| Primary Timezone Select | `primaryTimezoneSelect` | Select primary timezone | Timezone settings |
| Time Format Select | `timeFormatSelect` | Select 12/24 hour format | Timezone settings |
| Show Second Timezone | `showSecondTimezone` | Toggle second timezone display | Timezone settings |
| Second Timezone Select | `secondTimezoneSelect` | Select second timezone | Timezone settings |
| Meeting 60 Alert Time | `meeting60Alert` | Set alert time for 60min meeting | Meeting settings |
| Meeting 60 Message | `meeting60Message` | Set alert message for 60min meeting | Meeting settings |
| Meeting 30 Alert Time | `meeting30Alert` | Set alert time for 30min meeting | Meeting settings |
| Meeting 30 Message | `meeting30Message` | Set alert message for 30min meeting | Meeting settings |
| Tomato Work Duration | `tomatoWorkDuration` | Set work session duration | Tomato settings |
| Tomato Short Break | `tomatoShortBreak` | Set short break duration | Tomato settings |
| Tomato Long Break | `tomatoLongBreak` | Set long break duration | Tomato settings |
| Tomato Cycles | `tomatoCycles` | Set cycles before long break | Tomato settings |
| Sound Enabled | `soundEnabled` | Toggle sound on/off | Sound settings |
| Alarm Sound Select | `alarmSoundSelect` | Select alarm sound type | Sound settings |

## P Tasks Interface
| Button/Element | ID | Function | Location |
|---|---|---|---|
| + Add Task | `addTaskBtn` | Open add task modal | Tasks header |

## Task Modal (Accordion)
| Button/Element | ID | Function | Location |
|---|---|---|---|
| × Close | `closeTaskModal` | Close task modal | Task modal header |
| 📝 Basic Information | `data-section="basic"` | Toggle basic info section | Task modal accordion |
| 📅 Scheduling & Reminders | `data-section="scheduling"` | Toggle scheduling section | Task modal accordion |
| 📋 Notes & Subtasks | `data-section="details"` | Toggle details section | Task modal accordion |

## Task Modal Controls
| Element | ID | Function | Location |
|---|---|---|---|
| Task Title | `taskTitle` | Enter task title | Basic information |
| Task Description | `taskDescription` | Enter task description | Basic information |
| Task Priority | `taskPriority` | Select task priority | Basic information |
| Due Date Input | `taskDueDate` | Set due date/time | Scheduling |
| Due Date − | `data-target="taskDueDate" data-direction="-1"` | Adjust due date backward | Scheduling |
| Due Date + | `data-target="taskDueDate" data-direction="1"` | Adjust due date forward | Scheduling |
| Reminder Input | `taskReminder` | Set reminder date/time | Scheduling |
| Reminder − | `data-target="taskReminder" data-direction="-1"` | Adjust reminder backward | Scheduling |
| Reminder + | `data-target="taskReminder" data-direction="1"` | Adjust reminder forward | Scheduling |
| Reminder Alarm Type | `taskAlarmType` | Select reminder alarm type | Scheduling |
| Task Notes | `taskNotes` | Enter additional notes | Details |
| + Add Subtask | `addSubtaskBtn` | Add new subtask input | Details |
| Save Task | `saveTask` | Save task and close modal | Task modal footer |
| Cancel | `cancelTask` | Close without saving | Task modal footer |

## Task List Controls (Dynamic)
| Button/Element | Class/Action | Function | Location |
|---|---|---|---|
| Task Checkbox | `.task-checkbox` | Mark task complete/incomplete | Task item |
| Subtask Checkbox | `.subtask-checkbox` | Mark subtask complete/incomplete | Subtask item |
| ▼ Expand / ▲ Collapse | `.task-btn-expand` | Toggle task details view | Task actions |
| ⚙️ Settings | `.task-btn-settings` | Open task settings popout | Task actions |
| ✏️ Edit | `.task-btn-edit` | Edit task in modal | Task actions |
| 🗑️ Delete | `.task-btn-delete` | Delete task | Task actions |

## Task Settings Popout
| Button/Element | ID | Function | Location |
|---|---|---|---|
| × Close | `closeTaskSettings` | Close task settings popout | Popout header |
| Due Date Input | `popoutDueDate` | Edit due date | Popout body |
| Due Date − | `data-target="popoutDueDate" data-direction="-1"` | Adjust due date backward | Popout body |
| Due Date + | `data-target="popoutDueDate" data-direction="1"` | Adjust due date forward | Popout body |
| Clear Due Date | `clearDueDate` | Clear due date | Popout body |
| Reminder Input | `popoutReminder` | Edit reminder | Popout body |
| Reminder − | `data-target="popoutReminder" data-direction="-1"` | Adjust reminder backward | Popout body |
| Reminder + | `data-target="popoutReminder" data-direction="1"` | Adjust reminder forward | Popout body |
| Clear Reminder | `clearReminder` | Clear reminder | Popout body |
| Reminder Alarm Type | `popoutAlarmType` | Select alarm type | Popout body |
| Notes | `popoutNotes` | Edit notes | Popout body |
| Priority | `popoutPriority` | Select priority | Popout body |
| Save Settings | `saveTaskSettings` | Save changes | Popout footer |
| Cancel | `cancelTaskSettings` | Close without saving | Popout footer |

## Audio Elements
| Element | ID | Function | Location |
|---|---|---|---|
| Timer Sound | `timerSound` | Play timer completion sounds | Hidden audio |
| Continuous Alarm | `continuousAlarm` | Play continuous alarm loop | Hidden audio |

## Visual Indicators
| Element | ID | Function | Location |
|---|---|---|---|
| Always On Top Indicator | `alwaysOnTopIndicator` | Show when window is always on top | Fixed position |
| Current Date | `currentDate` | Display current date | Header |
| Local Time | `localTime` | Display primary timezone time | Header |
| Second Time | `secondTime` | Display secondary timezone time | Header |
| Timer Display | `timerDisplay` | Show current timer value | Main timer |
| Current Cycle | `currentCycle` | Show current Pomodoro cycle | Pomodoro status |
| Total Cycles | `totalCycles` | Show total Pomodoro cycles | Pomodoro status |
| Cycle Indicators | `cycleIndicators` | Visual cycle progress dots | Pomodoro status |
| Next Break Info | `nextBreakInfo` | Show next break duration | Pomodoro status |
| Cycle Progress Grid | `cycleProgressGrid` | Interactive cycle grid | Pomodoro controls |

## Dynamic Values Display
| Element | ID | Function | Location |
|---|---|---|---|
| Work Duration Display | `workDurationDisplay` | Show current work duration | Pomodoro controls |
| Short Break Display | `shortBreakDisplay` | Show current short break | Pomodoro controls |
| Long Break Display | `longBreakDisplay` | Show current long break | Pomodoro controls |
| Cycles Display | `cyclesDisplay` | Show current cycle count | Pomodoro controls |

## Special Features
- **Enter Key to Save**: Pressing Enter in task title saves the task
- **Context-Aware Date Buttons**: +/- buttons adjust different date components based on cursor position
- **Hold-to-Accelerate**: Holding +/- buttons accelerates adjustment speed
- **Responsive Design**: Layout adapts to iPhone, iPad, and Desktop screen sizes
- **Accordion Behavior**: Task modal sections collapse/expand for better mobile experience
- **Tab Navigation**: Switch between Timer and Tasks interfaces
