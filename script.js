/**
 * 🎓 CGPA Calculator Pro
 * A professional academic dashboard.
 * @version 3.0.0
 * @license MIT
 */

class CGPACalculator {
    constructor() {
        this.semesters = [];
        this.currentEditingSemester = null;
        this.init();
    }

    init() {
        this.loadData();
        this.setupEventListeners();
        this.setupTheme();
        this.render();
        this.initCanvas();
    }

    loadData() {
        try {
            const data = localStorage.getItem('cgpa-data');
            this.semesters = data ? JSON.parse(data) : [];
        } catch (e) {
            console.error('Data corruption detected:', e);
            this.semesters = [];
        }
    }

    saveData() {
        localStorage.setItem('cgpa-data', JSON.stringify(this.semesters));
        this.render();
    }

    setupEventListeners() {
        // Core UI
        this.bind('themeToggle', 'click', () => this.toggleTheme());
        this.bind('addSemesterBtn', 'click', () => this.openModal());
        this.bind('saveSemesterBtn', 'click', () => this.saveSemester());
        this.bind('addCourseBtn', 'click', () => this.addCourseInput());
        this.bind('predictBtn', 'click', () => this.predictGPA());
        
        // Modals
        this.bind('closeModal', 'click', () => this.closeModal('semesterModal'));
        this.bind('cancelBtn', 'click', () => this.closeModal('semesterModal'));
        this.bind('infoBtn', 'click', () => this.openModal('infoModal'));
        this.bind('closeInfoModal', 'click', () => this.closeModal('infoModal'));

        // Data
        this.bind('exportBtn', 'click', () => this.exportData());
        this.bind('importBtn', 'click', () => document.getElementById('importFile').click());
        this.bind('importFile', 'change', (e) => this.importData(e));
        this.bind('clearBtn', 'click', () => this.clearData());

        // Keyboard
        document.addEventListener('keydown', (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
                e.preventDefault();
                this.openModal();
            }
            if (e.key === 'Escape') this.closeAllModals();
        });

        // Modal Backgrounds
        document.querySelectorAll('.modal').forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) this.closeModal(modal.id);
            });
        });
    }

    bind(id, event, handler) {
        const el = document.getElementById(id);
        if (el) el.addEventListener(event, handler);
    }

    setupTheme() {
        const savedTheme = localStorage.getItem('theme') || 'light';
        document.documentElement.setAttribute('data-theme', savedTheme);
    }

    toggleTheme() {
        const current = document.documentElement.getAttribute('data-theme');
        const next = current === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('theme', next);
    }

    // --- Logic ---

    calculateGPA(courses) {
        const totalPoints = courses.reduce((sum, c) => sum + (c.grade * c.credits), 0);
        const totalCredits = courses.reduce((sum, c) => sum + c.credits, 0);
        return totalCredits ? (totalPoints / totalCredits).toFixed(2) : 0;
    }

    getPerformance(cgpa) {
        if (cgpa >= 9.0) return { label: 'OUTSTANDING', color: 'var(--success)' };
        if (cgpa >= 8.0) return { label: 'EXCELLENT', color: 'var(--primary)' };
        if (cgpa >= 7.0) return { label: 'VERY GOOD', color: 'var(--accent-purple)' };
        if (cgpa >= 6.0) return { label: 'GOOD', color: 'var(--warning)' };
        return { label: 'AVERAGE', color: 'var(--danger)' };
    }

    // --- UI Rendering ---

    render() {
        this.renderStats();
        this.renderSemesters();
        this.renderAnalytics();
    }

    renderStats() {
        let totalPoints = 0, totalCredits = 0;
        this.semesters.forEach(sem => {
            sem.courses.forEach(c => {
                totalPoints += c.grade * c.credits;
                totalCredits += c.credits;
            });
        });

        const cgpa = totalCredits ? (totalPoints / totalCredits).toFixed(2) : "0.00";
        const perf = this.getPerformance(parseFloat(cgpa));

        this.animateValue('currentCGPA', parseFloat(cgpa));
        this.animateValue('totalCredits', totalCredits, true);
        
        document.getElementById('semesterCount').textContent = this.semesters.length;
        const perfEl = document.getElementById('performance');
        perfEl.textContent = perf.label;
        perfEl.style.color = perf.color;

        if (parseFloat(cgpa) >= 9.0) this.triggerConfetti();
    }

    renderSemesters() {
        const container = document.getElementById('semestersContainer');
        if (!this.semesters.length) {
            container.innerHTML = `
                <div class="empty-state">
                    <div style="font-size: 3rem; margin-bottom: 1rem;">📂</div>
                    <h3 style="font-weight: 800; margin-bottom: 0.5rem;">NO DATA FOUND</h3>
                    <p>ADD A SEMESTER TO BEGIN</p>
                </div>`;
            return;
        }

        container.innerHTML = this.semesters.map((sem, idx) => `
            <div class="semester-card">
                <div class="semester-header">
                    <h3 class="semester-title">${sem.name}</h3>
                    <div class="semester-actions">
                        <button class="icon-btn" onclick="app.editSemester(${idx})" title="Edit">✎</button>
                        <button class="icon-btn" onclick="app.deleteSemester(${idx})" title="Delete">✕</button>
                    </div>
                </div>
                <div class="semester-stats">
                    <div class="semester-stat">
                        <div class="semester-stat-label">GPA</div>
                        <div class="semester-stat-value" style="color: var(--primary)">${sem.gpa}</div>
                    </div>
                    <div class="semester-stat">
                        <div class="semester-stat-label">Credits</div>
                        <div class="semester-stat-value">${sem.credits}</div>
                    </div>
                </div>
                <div class="courses-summary" style="margin-top: 1rem; font-size: 0.9rem; color: var(--text-muted)">
                    ${sem.courses.length} Course${sem.courses.length !== 1 ? 's' : ''} • ${sem.courses.map(c => c.name).slice(0, 2).join(', ')}${sem.courses.length > 2 ? '...' : ''}
                </div>
            </div>
        `).join('');
    }

    renderAnalytics() {
        let section = document.getElementById('analyticsSection');
        if (!section) {
            section = document.createElement('div');
            section.id = 'analyticsSection';
            section.className = 'analytics-section';
            const container = document.getElementById('semestersContainer');
            container.parentNode.insertBefore(section, container);
        }

        if (this.semesters.length < 1) {
            section.style.display = 'none';
            return;
        }

        section.style.display = 'grid';
        section.innerHTML = `
            <div class="analytics-card">
                <h3 class="analytics-title">PERFORMANCE TREND</h3>
                ${this.semesters.length > 1 ? this.getTrendChart() : '<div style="text-align:center; padding: 2rem; font-weight:bold; color: var(--text-secondary)">NEED MORE DATA</div>'}
            </div>
            <div class="analytics-card">
                <h3 class="analytics-title">GRADE DISTRIBUTION</h3>
                ${this.getDistributionChart()}
            </div>
        `;
    }

    getTrendChart() {
        const h = 150, w = 600, p = 20;
        const points = this.semesters.map((s, i) => {
            const x = (i / (this.semesters.length - 1)) * (w - 2 * p) + p;
            const y = h - ((parseFloat(s.gpa) / 10) * (h - 2 * p)) - p;
            return `${x},${y}`;
        }).join(' ');

        return `
            <svg viewBox="0 0 ${w} ${h}" class="trend-chart" style="overflow: visible">
                <defs>
                </defs>
                <polyline points="${points}" fill="none" stroke="var(--primary)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
                ${this.semesters.map((s, i) => {
                    const [x, y] = points.split(' ')[i].split(',');
                    return `<circle cx="${x}" cy="${y}" r="6" fill="#fff" stroke="#000" stroke-width="3"/>`;
                }).join('')}
            </svg>`;
    }

    getDistributionChart() {
        const grades = { 'A+': 0, 'A': 0, 'B+': 0, 'B': 0, 'C+': 0, 'C': 0, 'D': 0, 'F': 0 };
        this.semesters.forEach(s => s.courses.forEach(c => {
            if (c.grade >= 10) grades['A+']++;
            else if (c.grade >= 9) grades['A']++;
            else if (c.grade >= 8) grades['B+']++;
            else if (c.grade >= 7) grades['B']++;
            else if (c.grade >= 6) grades['C+']++;
            else if (c.grade >= 5) grades['C']++;
            else if (c.grade >= 4) grades['D']++;
            else grades['F']++;
        }));

        const max = Math.max(...Object.values(grades)) || 1;
        return `
            <div class="distribution-chart" style="display: flex; align-items: flex-end; height: 150px; gap: 4px">
                ${Object.entries(grades).map(([g, c]) => `
                    <div style="flex: 1; display: flex; flex-direction: column; align-items: center; gap: 4px">
                        <div style="font-size: 0.7rem; font-weight: bold">${c || ''}</div>
                        <div style="width: 100%; background: var(--primary); border-radius: 4px 4px 0 0; height: ${(c/max)*100}%; transition: height 0.5s; opacity: ${c ? 1 : 0.1}"></div>
                        <div style="font-size: 0.7rem; color: var(--text-muted)">${g}</div>
                    </div>
                `).join('')}
            </div>`;
    }

    // --- Actions ---

    openModal(modalId = 'semesterModal') {
        if (modalId === 'semesterModal' && this.currentEditingSemester === null) {
            document.getElementById('modalTitle').textContent = 'NEW SEMESTER';
            document.getElementById('semesterName').value = '';
            document.getElementById('coursesList').innerHTML = '';
            this.addCourseInput();
        }
        document.getElementById(modalId).classList.add('show');
    }

    closeModal(modalId) {
        document.getElementById(modalId).classList.remove('show');
        if (modalId === 'semesterModal') this.currentEditingSemester = null;
    }

    closeAllModals() {
        document.querySelectorAll('.modal').forEach(m => m.classList.remove('show'));
    }

    editSemester(index) {
        this.currentEditingSemester = index;
        const sem = this.semesters[index];
        document.getElementById('modalTitle').textContent = 'EDIT SEMESTER';
        document.getElementById('semesterName').value = sem.name;
        const list = document.getElementById('coursesList');
        list.innerHTML = '';
        sem.courses.forEach(c => this.addCourseInput(c));
        this.openModal();
    }

    deleteSemester(index) {
        if (confirm('Delete this semester?')) {
            this.semesters.splice(index, 1);
            this.saveData();
        }
    }

    addCourseInput(data = null) {
        const div = document.createElement('div');
        div.className = 'course-item';
        div.innerHTML = `
            <div class="course-inputs">
                <div class="input-group"><label>Course</label><input type="text" class="course-name" value="${data?.name || ''}" placeholder="Subject"></div>
                <div class="input-group"><label>Credits</label><input type="number" class="course-credits" value="${data?.credits || ''}" placeholder="3"></div>
                <div class="input-group"><label>Grade</label>
                    <select class="course-grade">
                        <option value="">-</option>
                        ${[10,9,8,7,6,5,4,0].map(v => `<option value="${v}" ${data?.grade === v ? 'selected' : ''}>${v===10?'A+':v===0?'F':v}</option>`).join('')}
                    </select>
                </div>
            </div>
            <button class="btn-danger remove-course-btn">✕</button>
        `;
        div.querySelector('.remove-course-btn').onclick = () => div.remove();
        document.getElementById('coursesList').appendChild(div);
    }

    saveSemester() {
        const name = document.getElementById('semesterName').value.trim();
        if (!name) return alert('Semester name required');

        const courses = [...document.querySelectorAll('.course-item')].map(item => ({
            name: item.querySelector('.course-name').value.trim(),
            credits: parseFloat(item.querySelector('.course-credits').value),
            grade: parseFloat(item.querySelector('.course-grade').value)
        })).filter(c => c.name && !isNaN(c.credits) && !isNaN(c.grade));

        if (!courses.length) return alert('Add at least one valid course');

        const sem = {
            name,
            courses,
            gpa: this.calculateGPA(courses),
            credits: courses.reduce((s, c) => s + c.credits, 0)
        };

        if (this.currentEditingSemester !== null) this.semesters[this.currentEditingSemester] = sem;
        else this.semesters.push(sem);

        this.saveData();
        this.closeModal('semesterModal');
    }

    predictGPA() {
        const target = parseFloat(document.getElementById('targetCGPA').value);
        const upcoming = parseFloat(document.getElementById('upcomingCredits').value);
        if (!target || !upcoming) return;

        const currentCGPA = parseFloat(document.getElementById('currentCGPA').textContent);
        const currentCredits = parseFloat(document.getElementById('totalCredits').textContent);
        
        const required = ((target * (currentCredits + upcoming)) - (currentCGPA * currentCredits)) / upcoming;
        const result = document.getElementById('predictionResult');
        
        result.className = 'prediction-result show';
        if (required > 10) {
            result.textContent = `IMPOSSIBLE: NEED ${required.toFixed(2)} GPA`;
            result.style.color = 'var(--danger)';
        } else if (required <= 0) {
            result.textContent = `TARGET ACHIEVED! 🎉`;
            result.style.color = 'var(--success)';
        } else {
            result.textContent = `REQUIRED GPA: ${required.toFixed(2)}`;
            result.style.color = 'var(--primary)';
        }
    }

    // --- Utilities ---

    animateValue(id, end, isInt = false) {
        const el = document.getElementById(id);
        const start = parseFloat(el.textContent) || 0;
        if (start === end) return;
        
        const duration = 1000;
        const startTime = performance.now();
        
        const update = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const ease = 1 - Math.pow(1 - progress, 3); // Cubic ease out
            
            const current = start + (end - start) * ease;
            el.textContent = isInt ? Math.round(current) : current.toFixed(2);
            
            if (progress < 1) requestAnimationFrame(update);
        };
        requestAnimationFrame(update);
    }

    triggerConfetti() {
        const canvas = document.createElement('canvas');
        canvas.id = 'confetti-canvas';
        document.body.appendChild(canvas);
        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const particles = Array.from({length: 100}, () => ({
            x: Math.random() * canvas.width,
            y: -20,
            r: Math.random() * 10 + 5,
            d: Math.random() * 5 + 2,
            color: ['#8b5cf6', '#f472b6', '#34d399', '#fbbf24'][Math.floor(Math.random() * 4)],
            tilt: Math.random() * 10
        }));

        let angle = 0;
        const draw = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            angle += 0.01;
            particles.forEach((p, i) => {
                p.y += Math.cos(angle + p.d) + 1 + p.r / 2;
                p.x += Math.sin(angle);
                p.tilt = Math.sin(p.tilt * i - 100);
                ctx.beginPath();
                ctx.lineWidth = p.r;
                ctx.strokeStyle = '#000'; // Black outline for confetti
                ctx.moveTo(p.x + p.tilt + p.r / 2, p.y);
                ctx.lineTo(p.x + p.tilt, p.y + p.tilt + p.r / 2);
                ctx.stroke();
                
                if (p.y > canvas.height) particles[i] = { ...p, x: Math.random() * canvas.width, y: -20 };
            });
            if (document.getElementById('confetti-canvas')) requestAnimationFrame(draw);
        };
        draw();
        setTimeout(() => canvas.remove(), 5000);
    }

    exportData() {
        const data = JSON.stringify({ semesters: this.semesters, version: '2.0' }, null, 2);
        const blob = new Blob([data], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `cgpa-backup-${new Date().toISOString().slice(0,10)}.json`;
        a.click();
    }

    importData(e) {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (ev) => {
            try {
                const data = JSON.parse(ev.target.result);
                if (data.semesters) {
                    this.semesters = data.semesters;
                    this.saveData();
                    alert('Import Successful!');
                }
            } catch (err) { alert('Invalid file'); }
        };
        reader.readAsText(file);
    }

    clearData() {
        if (confirm('Clear all data?')) {
            this.semesters = [];
            this.saveData();
        }
    }

    // --- Canvas Background (Professional Network) ---
    initCanvas() {
        const canvas = document.getElementById('bg-canvas');
        if(!canvas) return;
        const ctx = canvas.getContext('2d');
        let width, height;
        let nodes = [];

        const resize = () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
            nodes = Array.from({length: 50}, () => ({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5
            }));
        };

        const animate = () => {
            ctx.clearRect(0, 0, width, height);
            ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--text-tertiary').trim();
            
            nodes.forEach(node => {
                node.x += node.vx;
                node.y += node.vy;
                if(node.x < 0 || node.x > width) node.vx *= -1;
                if(node.y < 0 || node.y > height) node.vy *= -1;
                
                ctx.beginPath();
                ctx.arc(node.x, node.y, 1.5, 0, Math.PI * 2);
                ctx.fill();
            });
            requestAnimationFrame(animate);
        };

        window.addEventListener('resize', resize);
        resize();
        animate();
    }
}

// Initialize Application
const app = new CGPACalculator();
