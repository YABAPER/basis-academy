// Quiz client-side JavaScript
export function initQuizClient() {
  const quizContainers = document.querySelectorAll('.quiz-container');

  quizContainers.forEach(container => {
    const quizId = container.dataset.quizId;
    const form = container.querySelector('.quiz-form');
    const submitBtn = container.querySelector('.submit-btn');
    const progressBar = container.querySelector('#progress-' + quizId);
    const resultsModal = container.querySelector('.results-modal');
    const closeButtons = container.querySelectorAll('.close-results, .close-results-btn');
    const retakeBtn = container.querySelector('.retake-btn');
    const questions = container.querySelectorAll('.question-card');
    const timerEl = container.querySelector('#timer-' + quizId);
    const passingScore = parseInt(container.querySelector('#quiz-passing-score')?.value || '70');
    const timeLimit = parseInt(container.querySelector('#quiz-time-limit')?.value || '0');

    let timeRemaining = 0;
    let timerInterval = null;

    // Initialize timer
    if (timeLimit && timerEl) {
      timeRemaining = timeLimit;
      startTimer();
    }

    function startTimer() {
      timerInterval = window.setInterval(() => {
        timeRemaining--;
        const mins = Math.floor(timeRemaining / 60);
        const secs = timeRemaining % 60;
        timerEl.textContent = mins + ':' + String(secs).padStart(2, '0');

        if (timeRemaining <= 60) {
          timerEl.parentElement?.classList.remove('bg-amber-100', 'text-amber-700', 'dark:bg-amber-900/30', 'dark:text-amber-300');
          timerEl.parentElement?.classList.add('bg-red-100', 'text-red-700', 'dark:bg-red-900/30', 'dark:text-red-300');
        }

        if (timeRemaining <= 0) {
          clearInterval(timerInterval);
          submitQuiz();
        }
      }, 1000);
    }

    // Track answered questions
    function updateProgress() {
      let answered = 0;
      questions.forEach(q => {
        const inputs = q.querySelectorAll('input[type="radio"], input[type="checkbox"]');
        const hasAnswer = Array.from(inputs).some(i => i.checked);
        if (hasAnswer) answered++;
      });
      const percent = (answered / questions.length) * 100;
      progressBar.style.width = percent + '%';
      submitBtn.disabled = answered < questions.length;
    }

    // Add listeners to all inputs
    container.querySelectorAll('input[type="radio"], input[type="checkbox"]').forEach(input => {
      input.addEventListener('change', updateProgress);
    });

    // Form submission
    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      submitQuiz();
    });

    function submitQuiz() {
      if (timerInterval) clearInterval(timerInterval);

      let score = 0;
      let totalPoints = 0;
      const results = [];

      questions.forEach((q, qIndex) => {
        const questionData = JSON.parse(q.dataset.questionData || '{}');
        const inputs = q.querySelectorAll('input[type="radio"], input[type="checkbox"]');
        const feedback = q.querySelector('.feedback');

        let userAnswers = [];
        let isCorrect = false;

        if (questionData.type === 'multiple') {
          userAnswers = Array.from(inputs)
            .filter(i => i.checked)
            .map(i => parseInt(i.value));
          const correctAnswers = questionData.options
            .map((o, i) => o.correct ? i : -1)
            .filter(i => i !== -1);
          isCorrect = userAnswers.length === correctAnswers.length &&
            userAnswers.every((v, i) => v === correctAnswers[i]);
        } else {
          const selected = Array.from(inputs).find(i => i.checked);
          if (selected) {
            userAnswers = [parseInt(selected.value)];
            isCorrect = selected.dataset.correct === 'true';
          }
        }

        totalPoints += questionData.points;
        if (isCorrect) score += questionData.points;

        // Show feedback
        const correctOpt = questionData.options.find(o => o.correct);
        feedback.innerHTML = `
          <div class="flex items-start gap-3 p-3 rounded-lg ${isCorrect ? 'bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800' : 'bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800'}">
            <svg class="w-5 h-5 flex-shrink-0 ${isCorrect ? 'text-emerald-500' : 'text-red-500'}" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              ${isCorrect ? '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />' : '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />'}
            </svg>
            <div>
              <p class="font-medium ${isCorrect ? 'text-emerald-800 dark:text-emerald-200' : 'text-red-800 dark:text-red-200'}">
                ${isCorrect ? 'Correct!' : 'Incorrect'}
              </p>
              <p class="text-sm text-slate-600 dark:text-slate-400 mt-1">${questionData.explanation}</p>
              ${correctOpt?.explanation ? '<p class="text-sm text-slate-500 dark:text-slate-400 mt-1"><strong>Note:</strong> ' + correctOpt.explanation + '</p>' : ''}
            </div>
          </div>
        `;
        feedback.classList.remove('hidden');

        // Disable inputs
        inputs.forEach(i => i.disabled = true);

        // Highlight correct answers
        inputs.forEach((input, i) => {
          const label = input.closest('label');
          if (input.dataset.correct === 'true') {
            label?.classList.add('border-emerald-500', 'bg-emerald-50', 'dark:bg-emerald-900/20');
          } else if (input.checked && !isCorrect) {
            label?.classList.add('border-red-500', 'bg-red-50', 'dark:bg-red-900/20');
          }
        });

        results.push({
          question: questionData.question,
          correct: isCorrect,
          userAnswer: userAnswers.map(v => questionData.options[v]?.text).join(', '),
          correctAnswer: questionData.options.filter(o => o.correct).map(o => o.text).join(', '),
          explanation: questionData.explanation,
          points: questionData.points,
        });
      });

      const percentage = Math.round((score / totalPoints) * 100);
      const passed = percentage >= passingScore;

      // Save result
      const history = JSON.parse(localStorage.getItem('quiz-history-' + quizId) || '[]');
      history.push({ date: new Date().toISOString(), score: percentage, passed });
      localStorage.setItem('quiz-history-' + quizId, JSON.stringify(history.slice(-10)));

      // Show results
      showResults(percentage, passed, score, totalPoints, results);
    }

    function showResults(percentage, passed, score, total, results) {
      const summary = resultsModal.querySelector('#results-summary');
      const details = resultsModal.querySelector('#results-details');

      summary.innerHTML = `
        <div class="text-5xl font-bold ${passed ? 'text-emerald-600' : 'text-red-600'}">${percentage}%</div>
        <div class="text-2xl font-semibold text-slate-900 dark:text-white mt-2">${passed ? '🎉 Passed!' : '📚 Keep Learning'}</div>
        <div class="mt-4 text-slate-600 dark:text-slate-400">${score} / ${total} points · Need ${passingScore}% to pass</div>
      `;

      details.innerHTML = results.map((r, i) => `
        <div class="p-4 rounded-lg border ${r.correct ? 'border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-900/20' : 'border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-900/20'}">
          <div class="flex items-center justify-between mb-2">
            <span class="font-medium text-slate-900 dark:text-white">Q${i + 1}</span>
            <span class="text-sm ${r.correct ? 'text-emerald-600' : 'text-red-600'} font-medium">${r.correct ? '✓' : '✗'} ${r.points} pts</span>
          </div>
          <p class="text-sm text-slate-700 dark:text-slate-300 mb-2">${r.question}</p>
          <p class="text-xs text-slate-500 dark:text-slate-400">${r.explanation}</p>
        </div>
      `).join('');

      resultsModal.classList.remove('hidden');
      resultsModal.classList.add('flex');
    }

    // Close modal
    [...closeButtons, retakeBtn].forEach(btn => {
      btn.addEventListener('click', () => {
        resultsModal.classList.add('hidden');
        resultsModal.classList.remove('flex');
        if (btn === retakeBtn) {
          resetQuiz();
        }
      });
    });

    // Close on backdrop click
    resultsModal?.addEventListener('click', (e) => {
      if (e.target === resultsModal) {
        resultsModal.classList.add('hidden');
        resultsModal.classList.remove('flex');
      }
    });

    function resetQuiz() {
      form?.reset();
      questions.forEach(q => {
        const feedback = q.querySelector('.feedback');
        feedback.classList.add('hidden');
        feedback.innerHTML = '';
        q.querySelectorAll('input').forEach(i => {
          i.disabled = false;
          i.closest('label')?.classList.remove('border-emerald-500', 'bg-emerald-50', 'dark:bg-emerald-900/20', 'border-red-500', 'bg-red-50', 'dark:bg-red-900/20');
        });
      });
      submitBtn.disabled = true;
      progressBar.style.width = '0%';

      if (timeLimit) {
        timeRemaining = timeLimit;
        const mins = Math.floor(timeRemaining / 60);
        const secs = timeRemaining % 60;
        timerEl.textContent = mins + ':' + String(secs).padStart(2, '0');
        timerEl.parentElement?.classList.remove('bg-red-100', 'text-red-700', 'dark:bg-red-900/30', 'dark:text-red-300');
        timerEl.parentElement?.classList.add('bg-amber-100', 'text-amber-700', 'dark:bg-amber-900/30', 'dark:text-amber-300');
        startTimer();
      }
    }

    // Store question data for client-side access
    questions.forEach((q, i) => {
      const questionData = {
        type: q.querySelector('input')?.getAttribute('type') === 'checkbox' ? 'multiple' : 'single',
        options: Array.from(q.querySelectorAll('input')).map((input, idx) => ({
          text: input.closest('label')?.querySelector('span')?.textContent || '',
          correct: input.dataset.correct === 'true',
          explanation: '',
        })),
        explanation: q.querySelector('.feedback')?.textContent || '',
        points: parseInt(q.querySelector('legend')?.textContent?.match(/· (\d+) pt/)?.[1] || '1'),
      };
      q.dataset.questionData = JSON.stringify(questionData);
    });
  });
}

// Auto-initialize
initQuizClient();