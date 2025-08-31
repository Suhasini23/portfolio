// Terminal OS Portfolio System
class TerminalOS {
    constructor() {
        this.currentSection = 'about';
        this.commandHistory = [];
        this.historyIndex = -1;
        this.bootComplete = false;
        this.init();
    }

    init() {
        this.setupBootSequence();
        this.setupEventListeners();
        this.setupMatrixBackground();
        this.setupSkillAnimations();
    }

    setupBootSequence() {
        // Start the fast boot sequence immediately
        this.startFastBoot();
    }

    startFastBoot() {
        const typingCommand = document.getElementById('typing-command');
        const npmOutput = document.getElementById('npm-output');
        const asciiArt = document.getElementById('ascii-art');
        
        if (!typingCommand || !npmOutput || !asciiArt) return;

        // Type the command character by character (2-3 seconds)
        const command = 'npm run suhasini';
        let charIndex = 0;
        
        const typeInterval = setInterval(() => {
            if (charIndex < command.length) {
                typingCommand.textContent += command[charIndex];
                charIndex++;
            } else {
                clearInterval(typeInterval);
                
                // Hide cursor and show npm output
                setTimeout(() => {
                    document.querySelector('.cursor').style.display = 'none';
                    npmOutput.style.display = 'block';
                    
                    // Show ASCII art after npm output finishes
                    setTimeout(() => {
                        asciiArt.style.display = 'block';
                        asciiArt.style.animation = 'asciiArtAppear 0.5s ease-out forwards';
                        
                        // Enable command input after ASCII art appears
                        setTimeout(() => {
                            this.enableCommandInput();
                        }, 600);
                    }, 2000); // Wait for npm output to finish
                }, 500);
            }
        }, 150); // 150ms per character = ~2.25 seconds total
    }

    enableCommandInput() {
        this.bootComplete = true;
        
        // Focus on command input
        const commandInput = document.getElementById('command-input');
        if (commandInput) {
            commandInput.focus();
        }
        
        // Show welcome message
        this.addToHistory('Welcome to my portfolio! Type "help" for available commands.', 'system');
    }

    setupEventListeners() {
        // Command input handling
        const commandInput = document.getElementById('command-input');
        if (commandInput) {
            commandInput.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    this.processCommand(e.target.value);
                    e.target.value = '';
                } else if (e.key === 'ArrowUp') {
                    e.preventDefault();
                    this.navigateHistory('up');
                } else if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    this.navigateHistory('down');
                }
            });
        }

        // Navigation menu
        document.addEventListener('click', (e) => {
            if (e.target.closest('.nav-item')) {
                const navItem = e.target.closest('.nav-item');
                const command = navItem.dataset.command;
                if (command) {
                    this.processCommand(command);
                }
            }
        });

        // Terminal header controls
        this.setupTerminalControls();
    }

    setupTerminalControls() {
        const closeBtn = document.querySelector('.btn.close');
        const minimizeBtn = document.querySelector('.btn.minimize');
        const maximizeBtn = document.querySelector('.btn.maximize');

        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                this.showNotification('Terminal closed. Click anywhere to restore.');
                document.querySelector('.terminal-header').style.opacity = '0.3';
            });
        }

        if (minimizeBtn) {
            minimizeBtn.addEventListener('click', () => {
                this.minimizeTerminal();
            });
        }

        if (maximizeBtn) {
            maximizeBtn.addEventListener('click', () => {
                this.maximizeTerminal();
            });
        }
    }

    processCommand(command) {
        if (!command.trim()) return;

        // Add command to history
        this.addToHistory(command, 'command');
        this.commandHistory.push(command);
        this.historyIndex = this.commandHistory.length;

        // Process command
        switch (command.toLowerCase()) {
            case 'help':
                this.showHelp();
                break;
            case 'clear':
                this.clearTerminal();
                break;
            case 'whoami':
                this.showWhoami();
                break;
            case 'cat skills.json':
                this.showSkills();
                break;
            case 'ls projects/':
                this.showProjects();
                break;
            case './experience.sh':
                this.showExperience();
                break;
            case 'sudo contact':
                this.showContact();
                break;
            case 'reboot':
                this.reboot();
                break;
            default:
                this.showOutput(`Command not found: ${command}. Type 'help' for available commands.`);
        }
    }

    showHelp() {
        const helpText = `
Available Commands:
• help - Show this help message
• clear - Clear terminal output
• whoami - Show about section
• cat skills.json - Show skills section
• ls projects/ - Show projects section
• ./experience.sh - Show experience section
• sudo contact - Show contact section
• reboot - Restart the system
        `.trim();
        
        this.showOutput(helpText);
    }

    showSection(sectionName) {
        // Hide all sections
        document.querySelectorAll('.content-section').forEach(section => {
            section.classList.remove('active');
        });

        // Show selected section
        const targetSection = document.getElementById(sectionName);
        if (targetSection) {
            targetSection.classList.add('active');
            this.currentSection = sectionName;
            this.updateStatusBar(`${sectionName}.exe - Running...`);
        }

        // Update navigation
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
        });

        const activeNavItem = document.querySelector(`[onclick="showSection('${sectionName}')"]`);
        if (activeNavItem) {
            activeNavItem.classList.add('active');
        }
    }

    updateStatusBar(status) {
        const statusLeft = document.querySelector('.status-left');
        if (statusLeft) {
            statusLeft.textContent = status;
        }
    }

    addToHistory(content, type = 'output') {
        const commandHistory = document.getElementById('command-history');
        if (!commandHistory) return;

        let element;
        
        if (type === 'command') {
            // Add command line
            element = document.createElement('div');
            element.className = 'command-line';
            element.innerHTML = `
                <span class="prompt">[suhasini@portfolio]~$</span>
                <span class="user-input">${content}</span>
            `;
        } else if (type === 'output') {
            // Add command output
            element = document.createElement('div');
            element.className = 'command-output';
            element.textContent = content;
        } else if (type === 'system') {
            // Add system message
            element = document.createElement('div');
            element.className = 'command-output system-message';
            element.textContent = content;
        }
        
        if (element) {
            commandHistory.appendChild(element);
            // Scroll to bottom
            commandHistory.scrollTop = commandHistory.scrollHeight;
        }
    }

    showOutput(text) {
        this.addToHistory(text, 'output');
    }

    clearTerminal() {
        const commandHistory = document.getElementById('command-history');
        if (commandHistory) {
            commandHistory.innerHTML = '';
        }
        this.addToHistory('Terminal cleared.', 'system');
    }

    showWhoami() {
        this.showOutput(`Senior Software Engineer at Leena.ai | React.js & Node.js Expert
Specialized in scalable authentication systems & cross-platform interfaces
4+ years building impactful solutions from IoT to enterprise applications`);
    }

    showSkills() {
        this.showOutput(`Frontend: React.js, TypeScript, Redux, Next.js
Backend: Node.js, Express.js, MongoDB, RESTful APIs
IoT: Raspberry Pi, Computer Vision, Industrial Automation
DevOps: Git, Docker, AWS, CI/CD`);
    }

    showProjects() {
        this.showOutput(`🚀 Facial Recognition System - OpenCV + React.js
📊 Industrial Dashboard - IoT + Real-time Data
🔐 Authentication System - JWT + OAuth2
📱 Cross-Platform App - React Native + TypeScript`);
    }

    showExperience() {
        this.showOutput(`💼 Senior Software Engineer at Leena.ai (2022-Present)
   Leading scalable authentication systems & cross-platform interfaces
   
💼 Software Engineer at TechCorp Solutions (2020-2022)
   IoT applications & industrial automation systems
   
💼 Junior Developer at StartupXYZ (2019-2020)
   Full-stack web applications & modern development practices`);
    }

    showContact() {
        this.showOutput(`📧 Email: suhasini.singyan@example.com
🔗 LinkedIn: linkedin.com/in/suhasini-singyan
📱 Phone: +1 (555) 123-4567
🌐 Portfolio: suhasini.dev`);
    }

    navigateHistory(direction) {
        if (this.commandHistory.length === 0) return;

        const commandInput = document.getElementById('command-input');
        if (!commandInput) return;

        if (direction === 'up') {
            if (this.historyIndex > 0) {
                this.historyIndex--;
                commandInput.value = this.commandHistory[this.historyIndex];
            }
        } else if (direction === 'down') {
            if (this.historyIndex < this.commandHistory.length - 1) {
                this.historyIndex++;
                commandInput.value = this.commandHistory[this.historyIndex];
            } else {
                this.historyIndex = this.commandHistory.length;
                commandInput.value = '';
            }
        }
    }

    minimizeTerminal() {
        const terminal = document.querySelector('.terminal-header');
        terminal.style.transform = 'scale(0.8)';
        terminal.style.opacity = '0.6';
        this.showNotification('Terminal minimized. Click to restore.');
    }

    maximizeTerminal() {
        const terminal = document.querySelector('.terminal-header');
        terminal.style.transform = 'scale(1)';
        terminal.style.opacity = '1';
        this.showNotification('Terminal maximized.');
    }

    showNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }

    reboot() {
        this.showOutput('Rebooting system...');
        setTimeout(() => {
            location.reload();
        }, 2000);
    }

    setupMatrixBackground() {
        const canvas = document.getElementById('matrix-bg');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const matrix = "ABCDEFGHIJKLMNOPQRSTUVWXYZ123456789@#$%^&*()*&^%+-/~{[|`]}";
        const matrixArray = matrix.split("");

        const fontSize = 10;
        const columns = canvas.width / fontSize;

        const drops = [];
        for (let x = 0; x < columns; x++) {
            drops[x] = 1;
        }

        function draw() {
            ctx.fillStyle = 'rgba(0, 0, 0, 0.04)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            ctx.fillStyle = '#0F0';
            ctx.font = fontSize + 'px monospace';

            for (let i = 0; i < drops.length; i++) {
                const text = matrixArray[Math.floor(Math.random() * matrixArray.length)];
                ctx.fillText(text, i * fontSize, drops[i] * fontSize);

                if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                    drops[i] = 0;
                }
                drops[i]++;
            }
        }

        // Start matrix effect immediately
        draw();
        setInterval(draw, 35);
    }

    setupSkillAnimations() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate');
                }
            });
        });

        document.querySelectorAll('.skill-bar').forEach(bar => {
            observer.observe(bar);
        });
    }
}

// Global functions for HTML onclick handlers
function showSection(sectionName) {
    if (window.terminalOS) {
        window.terminalOS.showSection(sectionName);
    }
}

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleMatrix() {
    const canvas = document.getElementById('matrix-bg');
    if (canvas) {
        canvas.style.opacity = canvas.style.opacity === '0' ? '1' : '0';
    }
}

function showHelp() {
    if (window.terminalOS) {
        window.terminalOS.showHelp();
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.terminalOS = new TerminalOS();
});

// Konami Code Easter Egg
let konamiCode = [];
const konamiSequence = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.keyCode);
    if (konamiCode.length > konamiSequence.length) {
        konamiCode.shift();
    }
    
    if (konamiCode.join(',') === konamiSequence.join(',')) {
        document.body.style.animation = 'rainbow 2s infinite';
        setTimeout(() => {
            document.body.style.animation = '';
        }, 5000);
    }
});
