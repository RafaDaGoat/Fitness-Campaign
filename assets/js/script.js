// Workout Data
const workouts = [
  { day: 1, title: "Full-Body Ignition", category: "Strength", duration: "30 min", desc: "Compound bodyweight & dumbbell circuits to wake up every major muscle group." },
  { day: 2, title: "Engine Builder HIIT", category: "Cardio", duration: "25 min", desc: "40s work / 20s rest intervals designed to boost VO2 max without equipment." },
  { day: 3, title: "Spine & Hip Unlock", category: "Mobility", duration: "20 min", desc: "Deep thoracic rotations and hip openers to reverse desk stiffness." },
  { day: 4, title: "Upper Push & Core", category: "Strength", duration: "30 min", desc: "Push-up progressions, overhead presses, and anti-rotation plank holds." },
  { day: 5, title: "Zone 2 Endurance", category: "Cardio", duration: "35 min", desc: "Steady-state brisk walk, jog, or cycle at conversational aerobic pace." },
  { day: 6, title: "Lower Body Power", category: "Strength", duration: "30 min", desc: "Split squats, glute bridges, and explosive step-ups for leg resilience." },
  { day: 7, title: "Active Breath & Flow", category: "Recovery", duration: "20 min", desc: "Parasympathetic down-regulation, light stretching, and guided breathwork." },
  { day: 8, title: "Athletic Conditioning", category: "Cardio", duration: "30 min", desc: "Agility footwork, lateral bounds, and core finishers to cap week one." }
];

let completedDays = new Set();
let currentFilter = 'all';

function renderWorkouts() {
  const grid = document.getElementById('workout-grid');
  grid.innerHTML = '';
  const filtered = currentFilter === 'all' ? workouts : workouts.filter(w => w.category === currentFilter);

  filtered.forEach(w => {
    const isDone = completedDays.has(w.day);
    const card = document.createElement('div');
    card.className = `cursor-pointer rounded-2xl p-6 border transition-all ${
      isDone
        ? 'bg-limeNeon/10 border-limeNeon'
        : 'bg-surface border-white/10 hover:border-white/25'
    }`;
    card.innerHTML = `
      <div class="flex items-center justify-between mb-4">
        <span class="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-white/5 text-gray-300">Day 0${w.day}</span>
        <span class="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
          isDone ? 'bg-limeNeon text-carbon' : 'border border-white/25 text-transparent'
        }">✓</span>
      </div>
      <div class="text-xs font-semibold text-orangeElectric uppercase tracking-wider mb-1">${w.category} • ${w.duration}</div>
      <h3 class="text-xl font-bold mb-2">${w.title}</h3>
      <p class="text-sm text-gray-400 leading-relaxed">${w.desc}</p>
    `;
    card.addEventListener('click', () => {
      if (completedDays.has(w.day)) {
        completedDays.delete(w.day);
      } else {
        completedDays.add(w.day);
      }
      updateProgress();
      renderWorkouts();
    });
    grid.appendChild(card);
  });
}

function updateProgress() {
  const count = completedDays.size;
  const pct = Math.round((count / workouts.length) * 100);
  document.getElementById('progress-text').textContent = `${count} / ${workouts.length} Completed (${pct}%)`;
  document.getElementById('progress-bar').style.width = `${pct}%`;
}

document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => {
      b.classList.remove('bg-limeNeon', 'text-carbon');
      b.classList.add('bg-surfaceLight', 'text-gray-300');
    });
    btn.classList.remove('bg-surfaceLight', 'text-gray-300');
    btn.classList.add('bg-limeNeon', 'text-carbon');
    currentFilter = btn.dataset.filter;
    renderWorkouts();
  });
});

renderWorkouts();

// Fuel & Hydration Calculator
let isImperial = true;
const btnImp = document.getElementById('unit-imperial');
const btnMet = document.getElementById('unit-metric');
const weightInput = document.getElementById('input-weight');
const heightInput = document.getElementById('input-height');

btnImp.addEventListener('click', () => {
  if (isImperial) return;
  isImperial = true;
  btnImp.className = 'px-4 py-1.5 rounded-full text-xs font-bold bg-limeNeon text-carbon transition';
  btnMet.className = 'px-4 py-1.5 rounded-full text-xs font-bold text-gray-400 hover:text-white transition';
  document.getElementById('weight-label').textContent = 'Weight (lbs)';
  document.getElementById('height-label').textContent = 'Height (inches)';
  weightInput.value = Math.round(parseFloat(weightInput.value) * 2.20462);
  heightInput.value = Math.round(parseFloat(heightInput.value) / 2.54);
  calculateFuel();
});

btnMet.addEventListener('click', () => {
  if (!isImperial) return;
  isImperial = false;
  btnMet.className = 'px-4 py-1.5 rounded-full text-xs font-bold bg-limeNeon text-carbon transition';
  btnImp.className = 'px-4 py-1.5 rounded-full text-xs font-bold text-gray-400 hover:text-white transition';
  document.getElementById('weight-label').textContent = 'Weight (kg)';
  document.getElementById('height-label').textContent = 'Height (cm)';
  weightInput.value = Math.round(parseFloat(weightInput.value) / 2.20462);
  heightInput.value = Math.round(parseFloat(heightInput.value) * 2.54);
  calculateFuel();
});

function calculateFuel() {
  let w = parseFloat(weightInput.value) || 165;
  let h = parseFloat(heightInput.value) || 69;
  const goal = document.getElementById('input-goal').value;

  let weightKg = isImperial ? w * 0.453592 : w;
  let heightM = isImperial ? (h * 2.54) / 100 : h / 100;

  const bmi = weightKg / (heightM * heightM);
  let baseCalories = Math.round(weightKg * 30.5);
  if (goal === 'lean') baseCalories -= 350;
  if (goal === 'build') baseCalories += 300;

  const protein = Math.round(weightKg * 1.9);
  const waterOz = Math.round((weightKg * 2.20462) * 0.58);

  document.getElementById('res-calories').textContent = baseCalories.toLocaleString();
  document.getElementById('res-protein').textContent = `${protein}g`;
  document.getElementById('res-water').textContent = isImperial ? `${waterOz} oz` : `${(waterOz * 0.02957).toFixed(1)} L`;
  document.getElementById('res-bmi').textContent = bmi.toFixed(1);

  let cat = 'Optimal Range';
  if (bmi < 18.5) cat = 'Underweight Range';
  else if (bmi >= 25 && bmi < 30) cat = 'Elevated Range';
  else if (bmi >= 30) cat = 'High Range';
  document.getElementById('res-bmi-cat').textContent = cat;
}

document.getElementById('calc-btn').addEventListener('click', calculateFuel);

// Goal Selection & Instant Pass
let selectedGoal = 'Build Strength';
document.querySelectorAll('.goal-choice').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.goal-choice').forEach(b => {
      b.classList.remove('border-limeNeon', 'bg-limeNeon/10');
      b.classList.add('border-white/10', 'bg-carbon');
      b.querySelector('div').classList.remove('text-limeNeon');
      b.querySelector('div').classList.add('text-white');
    });
    btn.classList.remove('border-white/10', 'bg-carbon');
    btn.classList.add('border-limeNeon', 'bg-limeNeon/10');
    btn.querySelector('div').classList.remove('text-white');
    btn.querySelector('div').classList.add('text-limeNeon');
    selectedGoal = btn.dataset.goal;
  });
});

document.getElementById('pledge-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('pledge-name').value.trim();
  if (!name) return;

  document.getElementById('pass-name').textContent = name.toUpperCase();
  document.getElementById('pass-goal').textContent = selectedGoal;
  document.getElementById('pass-id').textContent = `#MB-${Math.floor(10000 + Math.random() * 90000)}`;

  document.getElementById('signup-card').classList.add('hidden');
  document.getElementById('pass-card').classList.remove('hidden');
});

document.getElementById('reset-pass-btn').addEventListener('click', () => {
  document.getElementById('pass-card').classList.add('hidden');
  document.getElementById('signup-card').classList.remove('hidden');
  document.getElementById('copy-feedback').textContent = '';
});

document.getElementById('copy-pledge-btn').addEventListener('click', () => {
  const text = `I just joined MOVE BEYOND: 30 Days to Unstoppable! My focus: ${selectedGoal}. Who's joining me? #MoveBeyond30`;
  navigator.clipboard.writeText(text);
  document.getElementById('copy-feedback').textContent = 'Pledge copied to clipboard — ready to share!';
});
