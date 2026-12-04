// Lab client-side JavaScript
export function initLabClient() {
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.lab-container').forEach(container => {
      const labId = container.dataset.labId;
      const steps = container.querySelectorAll('.lab-step');
      const stepNavs = container.querySelectorAll('.step-nav');
      const troubleNavs = container.querySelectorAll('.trouble-nav');
      const completeBtns = container.querySelectorAll('.complete-step-btn');
      const checkboxes = container.querySelectorAll('input[type="checkbox"][id^="step-check-"]');
      const copyCmdBtns = container.querySelectorAll('.copy-cmd-btn');
      const runValidationBtns = container.querySelectorAll('.run-validation');
      const downloadCert = container.querySelector('.download-cert');
      const prevBtn = container.querySelector('#prev-step');
      const nextBtn = container.querySelector('#next-step');
      const stepIndicator = container.querySelector('#step-indicator');
      const completionIcon = container.querySelector('.completion-icon');
      const mobileNav = container.querySelector('.lab-mobile-nav');

      let currentStep = 0;
      const totalSteps = steps.length;

      // Load saved progress
      const savedProgress = JSON.parse(localStorage.getItem('lab-progress-' + labId) || '{}');
      if (savedProgress.completedSteps) {
        savedProgress.completedSteps.forEach((stepIdx) => {
          const checkbox = container.querySelector('#step-check-' + stepIdx);
          if (checkbox) checkbox.checked = true;
          steps[stepIdx]?.classList.add('step-completed');
        });
        currentStep = savedProgress.currentStep || 0;
        updateNavigation();
      }

      // Step navigation (sidebar)
      stepNavs.forEach(nav => {
        nav.addEventListener('click', () => {
          const stepIndex = parseInt(nav.dataset.step || '0');
          goToStep(stepIndex);
        });
      });

      // Troubleshooting navigation
      troubleNavs.forEach(nav => {
        nav.addEventListener('click', () => {
          console.log('Troubleshooting:', nav.dataset.trouble);
        });
      });

      // Complete step button
      completeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          const stepIndex = parseInt(btn.dataset.step || '0');
          toggleStepComplete(stepIndex);
        });
      });

      // Checkbox change
      checkboxes.forEach(cb => {
        cb.addEventListener('change', () => {
          const stepIndex = parseInt(cb.id.split('-').pop() || '0');
          if (cb.checked) {
            markStepComplete(stepIndex);
          } else {
            unmarkStepComplete(stepIndex);
          }
        });
      });

      // Copy command
      copyCmdBtns.forEach(btn => {
        btn.addEventListener('click', async () => {
          const cmd = btn.dataset.command;
          if (cmd) {
            await navigator.clipboard.writeText(cmd);
            const svg = btn.querySelector('svg');
            const original = svg?.outerHTML;
            svg!.outerHTML = '<svg class="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>';
            setTimeout(() => {
              btn.querySelector('svg')!.outerHTML = original!;
            }, 1500);
          }
        });
      });

      // Run validation (simulated)
      runValidationBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          btn.textContent = 'Validating...';
          btn.disabled = true;
          setTimeout(() => {
            btn.textContent = '✓ Validation Passed';
            btn.classList.remove('bg-blue-100', 'hover:bg-blue-200', 'dark:bg-blue-900/30', 'dark:hover:bg-blue-900/50');
            btn.classList.add('bg-emerald-100', 'dark:bg-emerald-900/30', 'text-emerald-700', 'dark:text-emerald-300');
            setTimeout(() => {
              btn.textContent = 'Run Validation';
              btn.disabled = false;
              btn.classList.remove('bg-emerald-100', 'dark:bg-emerald-900/30', 'text-emerald-700', 'dark:text-emerald-300');
              btn.classList.add('bg-blue-100', 'dark:bg-blue-900/30', 'text-blue-700', 'dark:text-blue-300', 'hover:bg-blue-200', 'dark:hover:bg-blue-900/50');
            }, 3000);
          }, 1000);
        });
      });

      // Mobile navigation
      prevBtn?.addEventListener('click', () => {
        if (currentStep > 0) goToStep(currentStep - 1);
      });

      nextBtn?.addEventListener('click', () => {
        if (currentStep < totalSteps - 1) goToStep(currentStep + 1);
        else checkCompletion();
      });

      function goToStep(index) {
        currentStep = index;
        // Scroll to step
        steps[index]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // Update sidebar active state
        stepNavs.forEach((nav, i) => {
          const indicator = nav.querySelector('span');
          if (i === index) {
            nav.classList.add('bg-primary-100', 'dark:bg-primary-900/30', 'text-primary-700', 'dark:text-primary-300', 'border-l-2', 'border-primary-500', 'pl-2');
            indicator.classList.add('bg-primary-500', 'text-white');
            indicator.classList.remove('bg-slate-200', 'dark:bg-slate-700', 'text-slate-500', 'dark:text-slate-400');
          } else {
            nav.classList.remove('bg-primary-100', 'dark:bg-primary-900/30', 'text-primary-700', 'dark:text-primary-300', 'border-l-2', 'border-primary-500', 'pl-2');
            const checkbox = container.querySelector('#step-check-' + i);
            indicator.classList.remove('bg-primary-500', 'text-white');
            indicator.classList.add(checkbox?.checked ? 'bg-emerald-500' : 'bg-slate-200', 'dark:bg-slate-700');
            indicator.classList.add(checkbox?.checked ? 'text-white' : 'text-slate-500', 'dark:text-slate-400');
          }
        });
        updateNavigation();
        saveProgress();
      }

      function updateNavigation() {
        prevBtn!.disabled = currentStep === 0;
        nextBtn!.textContent = currentStep === totalSteps - 1 ? 'Finish' : 'Next';
        stepIndicator!.textContent = 'Step ' + (currentStep + 1) + ' of ' + totalSteps;
      }

      function toggleStepComplete(index) {
        const checkbox = container.querySelector('#step-check-' + index);
        checkbox.checked = !checkbox.checked;
        if (checkbox.checked) markStepComplete(index);
        else unmarkStepComplete(index);
      }

      function markStepComplete(index) {
        steps[index]?.classList.add('step-completed');
        const nav = stepNavs[index];
        const indicator = nav?.querySelector('span');
        indicator.classList.remove('bg-slate-200', 'dark:bg-slate-700', 'text-slate-500', 'dark:text-slate-400');
        indicator.classList.add('bg-emerald-500', 'text-white');
        saveProgress();
        checkCompletion();
      }

      function unmarkStepComplete(index) {
        steps[index]?.classList.remove('step-completed');
        const nav = stepNavs[index];
        const indicator = nav?.querySelector('span');
        indicator.classList.remove('bg-emerald-500', 'text-white');
        indicator.classList.add('bg-slate-200', 'dark:bg-slate-700', 'text-slate-500', 'dark:text-slate-400');
        saveProgress();
      }

      function checkCompletion() {
        const allComplete = Array.from(checkboxes).every(cb => cb.checked);
        if (allComplete) {
          completionIcon?.classList.remove('hidden');
          console.log('Lab completed!');
        }
      }

      function saveProgress() {
        const completedSteps = Array.from(checkboxes)
          .map((cb, i) => cb.checked ? i : -1)
          .filter(i => i !== -1);
        localStorage.setItem('lab-progress-' + labId, JSON.stringify({
          completedSteps,
          currentStep,
          timestamp: new Date().toISOString(),
        }));
      }

      // Download certificate
      downloadCert?.addEventListener('click', () => {
        const cert = generateCertificate(labId, container.querySelector('h1')?.textContent || 'Lab');
        const blob = new Blob([cert], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'certificate-' + labId + '.html';
        a.click();
        URL.revokeObjectURL(url);
      });

      function generateCertificate(labId, title) {
        return `<!DOCTYPE html>
<html>
<head>
  <title>Certificate - ${title}</title>
  <style>
    body { font-family: 'Georgia', serif; max-width: 800px; margin: 0 auto; padding: 40px; background: #fafafa; }
    .cert { background: white; border: 4px solid #10b981; border-radius: 8px; padding: 60px; text-align: center; box-shadow: 0 10px 40px rgba(0,0,0,0.1); }
    .logo { width: 80px; height: 80px; margin: 0 auto 30px; background: linear-gradient(135deg, #10b981, #059669); border-radius: 16px; display: flex; align-items: center; justify-content: center; color: white; font-size: 32px; }
    h1 { color: #065f46; margin-bottom: 10px; font-size: 36px; }
    .subtitle { color: #6b7280; font-size: 18px; margin-bottom: 40px; }
    .recipient { font-size: 28px; font-weight: bold; color: #111827; margin: 30px 0; text-transform: uppercase; letter-spacing: 2px; }
    .course { font-size: 20px; color: #374151; margin-bottom: 40px; }
    .details { display: flex; justify-content: space-around; margin-top: 40px; color: #6b7280; font-size: 14px; }
    .seal { width: 100px; height: 100px; border: 3px solid #10b981; border-radius: 50%; margin: 0 auto 20px; display: flex; align-items: center; justify-content: center; font-size: 12px; color: #10b981; }
  </style>
</head>
<body>
  <div class="cert">
    <div class="logo">BASIS</div>
    <h1>Certificate of Completion</h1>
    <p class="subtitle">This certifies that</p>
    <p class="recipient">Learner</p>
    <p class="subtitle">has successfully completed the hands-on lab</p>
    <p class="course">${title}</p>
    <p class="subtitle">Lab ID: ${labId}</p>
    <p class="subtitle">Completed on ${new Date().toLocaleDateString()}</p>
    <div class="seal">VERIFIED</div>
    <div class="details">
      <div>BASIS Tutorials Platform</div>
      <div>verify.basistutorials.dev/${labId}</div>
    </div>
  </div>
</body>
</html>`;
      }

      // Initialize first step
      goToStep(currentStep);
    });
  });
}

// Auto-initialize
initLabClient();