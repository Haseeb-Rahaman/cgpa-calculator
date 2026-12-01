document.addEventListener('DOMContentLoaded', () => {
    // Mode Switcher
    const btnNormalMode = document.getElementById('btn-normal-mode');
    const btnWhatIfMode = document.getElementById('btn-whatif-mode');
    const normalModeSection = document.getElementById('normal-mode-section');
    const whatifModeSection = document.getElementById('whatif-mode-section');
    
    // Containers
    const semestersContainer = document.getElementById('semesters-container');
    const futureSemestersContainer = document.getElementById('future-semesters-container');
    
    // Templates
    const semesterTemplate = document.getElementById('semester-template');
    const subjectTemplate = document.getElementById('subject-template');
    const futureSemesterTemplate = document.getElementById('future-semester-template');
    
    // Displays
    const overallCgpaDisplay = document.getElementById('overall-cgpa');
    const targetCgpaDisplay = document.getElementById('target-cgpa-display');
    
    // State
    let semesterCount = 0;
    
    // Switch Modes
    btnNormalMode.addEventListener('click', () => {
        btnNormalMode.classList.add('active');
        btnWhatIfMode.classList.remove('active');
        normalModeSection.classList.remove('hidden');
        whatifModeSection.classList.add('hidden');
        recalculateAll();
    });

    btnWhatIfMode.addEventListener('click', () => {
        btnWhatIfMode.classList.add('active');
        btnNormalMode.classList.remove('active');
        whatifModeSection.classList.remove('hidden');
        normalModeSection.classList.add('hidden');
        recalculateAll();
    });

    // Add normal semester
    document.getElementById('add-semester-btn').addEventListener('click', addSemester);
    
    // Add future semester
    document.getElementById('add-future-semester-btn').addEventListener('click', addFutureSemester);

    function addSemester() {
        semesterCount++;
        const clone = semesterTemplate.content.cloneNode(true);
        const card = clone.querySelector('.semester-card');
        
        card.querySelector('.sem-number').textContent = semesterCount;
        
        // Add one initial subject
        addSubject(card.querySelector('.subjects-list'));
        
        // Add events
        card.querySelector('.add-subject-btn').addEventListener('click', () => {
            addSubject(card.querySelector('.subjects-list'));
            recalculateAll();
        });
        
        card.querySelector('.delete-btn').addEventListener('click', () => {
            card.remove();
            updateSemesterNumbers();
            recalculateAll();
        });
        
        semestersContainer.appendChild(card);
        recalculateAll();
    }

    function updateSemesterNumbers() {
        const cards = semestersContainer.querySelectorAll('.semester-card');
        semesterCount = cards.length;
        cards.forEach((card, index) => {
            card.querySelector('.sem-number').textContent = index + 1;
        });
    }

    function addSubject(listContainer) {
        const clone = subjectTemplate.content.cloneNode(true);
        const row = clone.querySelector('.subject-row');
        
        row.querySelector('.delete-subject-btn').addEventListener('click', () => {
            row.remove();
            recalculateAll();
        });

        // Add input listeners
        const inputs = row.querySelectorAll('input, select');
        inputs.forEach(input => {
            input.addEventListener('input', recalculateAll);
        });

        listContainer.appendChild(row);
    }

    function addFutureSemester() {
        const clone = futureSemesterTemplate.content.cloneNode(true);
        const card = clone.querySelector('.future-semester-card');
        
        card.querySelector('.delete-btn').addEventListener('click', () => {
            card.remove();
            recalculateAll();
        });

        // Add input listeners
        const inputs = card.querySelectorAll('input');
        inputs.forEach(input => {
            input.addEventListener('input', recalculateAll);
        });

        futureSemestersContainer.appendChild(card);
    }

    function recalculateAll() {
        let totalCredits = 0;
        let totalPoints = 0;

        // Calculate Normal Mode
        const semesters = semestersContainer.querySelectorAll('.semester-card');
        semesters.forEach(sem => {
            let semCredits = 0;
            let semPoints = 0;

            const subjects = sem.querySelectorAll('.subject-row');
            subjects.forEach(sub => {
                const credits = parseFloat(sub.querySelector('.subject-credits').value) || 0;
                const grade = parseFloat(sub.querySelector('.subject-grade').value);
                
                if (credits > 0 && !isNaN(grade)) {
                    semCredits += credits;
                    semPoints += (credits * grade);
                }
            });

            totalCredits += semCredits;
            totalPoints += semPoints;

            // Update SGPA
            const sgpaDisplay = sem.querySelector('.sgpa-value');
            if (semCredits > 0) {
                sgpaDisplay.textContent = (semPoints / semCredits).toFixed(2);
            } else {
                sgpaDisplay.textContent = "0.00";
            }
        });

        // Update Overall CGPA
        let currentCgpa = 0;
        if (totalCredits > 0) {
            currentCgpa = totalPoints / totalCredits;
            overallCgpaDisplay.textContent = currentCgpa.toFixed(2);
        } else {
            overallCgpaDisplay.textContent = "0.00";
        }

        // Calculate What If Mode
        if (!whatifModeSection.classList.contains('hidden')) {
            let futureCredits = 0;
            let futurePoints = 0;

            const futureSemesters = futureSemestersContainer.querySelectorAll('.future-semester-card');
            futureSemesters.forEach(sem => {
                const credits = parseFloat(sem.querySelector('.future-credits').value) || 0;
                const expectedSgpa = parseFloat(sem.querySelector('.future-sgpa').value);
                
                if (credits > 0 && !isNaN(expectedSgpa) && expectedSgpa >= 0 && expectedSgpa <= 10) {
                    futureCredits += credits;
                    futurePoints += (credits * expectedSgpa);
                }
            });

            const overallTargetCredits = totalCredits + futureCredits;
            if (overallTargetCredits > 0) {
                const targetCgpa = (totalPoints + futurePoints) / overallTargetCredits;
                targetCgpaDisplay.textContent = targetCgpa.toFixed(2);
            } else {
                targetCgpaDisplay.textContent = "0.00";
            }
        }
    }

    // Initialize with one semester
    addSemester();
});
