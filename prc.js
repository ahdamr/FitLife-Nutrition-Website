const healthTips = [
    { title: "Smart Hydration", text: "Drink 500ml of water as soon as you wake up to activate your internal organs.", icon: "💧" },
    { title: "Healthy Snacking", text: "Feeling hungry? Try almonds instead of chips. They keep you full longer.", icon: "🥜" },
    { title: "Sugar Alert", text: "Replace sugary sodas with sparkling water and a slice of lemon.", icon: "🍋" },
    { title: "Fiber First", text: "Start your meal with a salad; it helps control your blood sugar levels.", icon: "🥗" },
    { title: "Green Tea", text: "Swap your second cup of coffee for green tea for more antioxidants.", icon: "🍵" },
    { title: "Salt Intake", text: "Reduce salt in your dinner to avoid water retention and morning bloating.", icon: "🧂" },
    { title: "Fruit Over Juice", text: "Eat whole fruits instead of juice to get all the healthy fibers.", icon: "🍎" },
    { title: "Protein Power", text: "Include protein in every meal to help repair and build your muscles.", icon: "🍗" },
    { title: "Fast Recovery", text: "Don't skip stretching after your workout; it reduces muscle soreness.", icon: "⚡" },
    { title: "Walk More", text: "Try to hit 10,000 steps a day. Use the stairs instead of the elevator.", icon: "👟" },
    { title: "Consistency", text: "It's better to workout for 15 minutes every day than 2 hours once a week.", icon: "📅" },
    { title: "Morning Stretch", text: "A 5-minute stretch in the morning improves blood flow and flexibility.", icon: "☀️" },
    { title: "Listen to Your Body", text: "If you feel sharp pain, stop. Rest is just as important as training.", icon: "🛑" },
    { title: "Warm Up", text: "Always spend 5-10 minutes warming up to prepare your heart and muscles.", icon: "🔥" },
    { title: "Move Every Hour", text: "If you sit for a long time, stand up and move for 2 minutes every hour.", icon: "🚶‍♂️" },
    { title: "Sleep Quality", text: "Try to get 7-9 hours of sleep. Your muscles grow while you sleep.", icon: "😴" },
    { title: "Digital Detox", text: "Avoid screens 30 minutes before bed to fall asleep faster and deeper.", icon: "📱" },
    { title: "Dark Room", text: "Sleep in a completely dark room to improve your melatonin production.", icon: "🌙" },
    { title: "Regular Schedule", text: "Go to bed and wake up at the same time every day, even on weekends.", icon: "⏰" },
    { title: "Posture Check", text: "Roll your shoulders back and sit up straight. Your spine will thank you.", icon: "🧘‍♂️" },
    { title: "Eye Rest", text: "Follow the 20-20-20 rule: Every 20 mins, look 20 feet away for 20 seconds.", icon: "👁️" },
    { title: "Deep Breathing", text: "Take 5 deep breaths when stressed to instantly lower your cortisol levels.", icon: "🌬️" },
    { title: "Sun Exposure", text: "Try to get 15 minutes of sunlight daily for your Vitamin D needs.", icon: "☀️" },
    { title: "Mindful Eating", text: "Avoid eating while watching TV to better recognize when you are full.", icon: "📺" },
    { title: "Cold Finish", text: "End your shower with 30 seconds of cold water to boost immunity.", icon: "🚿" }
];

function updateHealthTip() {
    const tipContainer = document.getElementById('health-tip-card');
    if (!tipContainer) return;
    const randomTip = healthTips[Math.floor(Math.random() * healthTips.length)];
    tipContainer.style.opacity = 0;
    setTimeout(() => {
        const titleEl = document.getElementById('tip-title');
        const textEl = document.getElementById('tip-text');
        const iconEl = document.querySelector('.tip-icon');
        
        if (titleEl) titleEl.innerText = randomTip.title;
        if (textEl) textEl.innerText = randomTip.text;
        if (iconEl) iconEl.innerText = randomTip.icon;
        tipContainer.style.opacity = 1;
    }, 300);
}

window.addEventListener('DOMContentLoaded', () => {
    updateHealthTip();
    setInterval(updateHealthTip, 10000);
    document.getElementById('health-tip-card')?.addEventListener('click', updateHealthTip);
});

let bmiChart;
let loadedExercises = []; 
let currentLevel = null;
let currentIntake = 0;
let dailyGoal = 2.5;
let workoutTimer;  

async function displayWorkoutCards() {
    currentLevel = null;
    const container = document.getElementById('workout-container');
    if (!container) return;

    try {
        if (loadedExercises.length === 0) {
            const response = await fetch('exercises.json');
            loadedExercises = await response.json();
        }

        container.innerHTML = `
            <div class="exercise-card level-card" onclick="filterExercisesByLevel('beginner')">
                <div style="min-height: 200px; display: flex; align-items: center; justify-content: center;">
                    <span style="font-size: 60px;">🟢</span>
                </div>
                <h3>Beginner</h3>
                <p>Perfect for newcomers</p>
            </div>

            <div class="exercise-card level-card" onclick="filterExercisesByLevel('intermediate')">
                <div style="min-height: 200px; display: flex; align-items: center; justify-content: center;">
                    <span style="font-size: 60px;">🟡</span>
                </div>
                <h3>Intermediate</h3>
                <p>For active individuals</p>
            </div>

            <div class="exercise-card level-card" onclick="filterExercisesByLevel('expert')">
                <div style="min-height: 200px; display: flex; align-items: center; justify-content: center;">
                    <span style="font-size: 60px;">🔴</span>
                </div>
                <h3>Expert</h3>
                <p>Challenging workouts</p>
            </div>
        `;

        const backBtn = document.getElementById('back-to-levels');
        if (backBtn) backBtn.style.display = 'none';
        const homeBack = document.getElementById('home-back');
        if (homeBack) homeBack.style.display = 'inline-flex';

    } catch (error) {
        console.error("Error loading exercises:", error);
    }
}

const bodyPartCards = [
    { name: "Core", subtitle: "Abs & obliques" },
    { name: "Arms", subtitle: "Biceps, triceps, forearms" },
    { name: "Legs", subtitle: "Quadriceps, hamstrings, calves" },
    { name: "Back", subtitle: "Lats, traps, erectors" },
    { name: "Shoulders", subtitle: "Delts & traps" },
    { name: "Chest", subtitle: "Pectorals & upper body" },
    { name: "Neck", subtitle: "Neck and upper spine" },
    { name: "Other", subtitle: "Mixed body part exercises" }
];

function getImagePathForIndex(index) {
    return index === 0 ? "exercises_images/0.jpg" : `exercises_images/0_${index}.jpg`;
}

function getRepresentativePartImage(partName) {
    const exerciseIndex = loadedExercises.findIndex(ex => getBodyPartGroup(ex.primaryMuscles) === partName);
    return exerciseIndex >= 0 ? getImagePathForIndex(exerciseIndex) : "exercises_images/0.jpg";
}

function renderBodyPartCards(parts) {
    return parts.map(part => {
        const imageSrc = part.image || getRepresentativePartImage(part.name);
        return `
            <div class="part-card" onclick="filterExercisesByPart('${part.name}')">
                <img src="${imageSrc}" alt="${part.name}">
                <div class="part-card-info">
                    <h3>${part.name}</h3>
                    <p>${part.subtitle}</p>
                </div>
            </div>
        `;
    }).join('');
}

function getBodyPartGroup(primaryMuscles) {
    const bodyPartMap = {
        abdominals: "Core",
        obliques: "Core",
        glutes: "Legs",
        quadriceps: "Legs",
        hamstrings: "Legs",
        calves: "Legs",
        adductors: "Legs",
        abductors: "Legs",
        "hip flexors": "Legs",
        chest: "Chest",
        pectorals: "Chest",
        biceps: "Arms",
        triceps: "Arms",
        forearms: "Arms",
        shoulders: "Shoulders",
        traps: "Shoulders",
        deltoids: "Shoulders",
        back: "Back",
        "lower back": "Back",
        "middle back": "Back",
        lats: "Back",
        erectors: "Back",
        "spinal erectors": "Back",
        rhomboids: "Back",
        neck: "Neck"
    };

    for (const muscle of primaryMuscles) {
        const key = muscle.toLowerCase();
        if (bodyPartMap[key]) return bodyPartMap[key];
    }

    const firstMuscle = primaryMuscles[0] || "Other";
    return firstMuscle.charAt(0).toUpperCase() + firstMuscle.slice(1);
}

function createOrUpdateBackButton(text, handler) {
    let backBtn = document.getElementById('back-to-levels');
    if (!backBtn) {
        backBtn = document.createElement('button');
        backBtn.id = 'back-to-levels';
        backBtn.style = "position: static; background: rgba(0, 229, 255, 0.08); color: #00e5ff; border: 1px solid rgba(0, 229, 255, 0.25); padding: 0.75rem 1.1rem; border-radius: 16px; text-decoration: none; font-weight: 700; font-size: 0.95rem; font-family: inherit; transition: all 0.3s ease; box-shadow: 0 10px 30px rgba(0, 229, 255, 0.08); cursor: pointer; margin-left: 16px;";
        const topBar = document.querySelector('.top-bar');
        if (topBar) {
            topBar.appendChild(backBtn);
        } else {
            const container = document.getElementById('workout-container');
            if (container && container.parentNode) {
                container.parentNode.insertBefore(backBtn, container);
            } else {
                document.body.appendChild(backBtn);
            }
        }
    }
    backBtn.innerText = text;
    backBtn.onclick = handler;
    backBtn.style.display = 'inline-flex';
}

function filterExercisesByLevel(level) {
    const container = document.getElementById('workout-container');
    container.innerHTML = "";

    createOrUpdateBackButton("⬅ Back to Levels", displayWorkoutCards);
    const homeBack = document.getElementById('home-back');
    if (homeBack) homeBack.style.display = 'none';

    currentLevel = level.toLowerCase();
    const filtered = loadedExercises.filter(ex => ex.level.toLowerCase() === currentLevel);

    if (filtered.length === 0) {
        container.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: #a0aec0;">No exercises found for ${level} level.</p>`;
        return;
    }

    const availableBodyParts = bodyPartCards.filter(part => filtered.some(ex => getBodyPartGroup(ex.primaryMuscles) === part.name));

    container.innerHTML = `
        <div class="body-part-selector">
            <h2 class="section-title">Choose a body part for ${level}</h2>
            <div class="body-part-grid">
                ${renderBodyPartCards(availableBodyParts)}
            </div>
        </div>
    `;
}

function filterExercisesByPart(partName) {
    const container = document.getElementById('workout-container');
    container.innerHTML = "";

    createOrUpdateBackButton("⬅ Back to Body Parts", () => filterExercisesByLevel(currentLevel || 'beginner'));

    const homeBack = document.getElementById('home-back');
    if (homeBack) homeBack.style.display = 'none';

    if (!currentLevel) {
        filterExercisesByLevel('beginner');
        return;
    }

    const filtered = loadedExercises.filter(ex => ex.level.toLowerCase() === currentLevel && getBodyPartGroup(ex.primaryMuscles) === partName);

    if (filtered.length === 0) {
        container.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: #a0aec0;">No exercises found for ${partName} at ${currentLevel} level.</p>`;
        return;
    }

    container.innerHTML = `
        <div class="body-part-section">
            <h2 class="section-title">Exercises for ${partName}</h2>
            <div class="exercise-group">
                ${filtered.map((ex) => {
                    const originalIndex = loadedExercises.findIndex(origEx => origEx.name === ex.name);
                    const imageName = originalIndex === 0 ? "0.jpg" : `0_${originalIndex}.jpg`;
                    return `
                        <div class="exercise-card" onclick="showExerciseDetails(${originalIndex})">
                            <div style="min-height: 200px;">
                                <img src="exercises_images/${imageName}" onerror="this.src='https://via.placeholder.com/250?text=Workout+Image'" loading="lazy" style="width:100%; border-radius:15px; margin-bottom:10px;">
                            </div>
                            <h3 style="color: #00e5ff; font-size: 16px; min-height: 40px;">${ex.name}</h3>
                            <p style="color: #a0aec0; font-size: 12px; margin-bottom: 6px;">Primary: ${ex.primaryMuscles.join(', ')}</p>
                            <p style="color: #a0aec0; font-size: 12px;">Level: ${ex.level}</p>
                        </div>
                    `;
                }).join('')}
            </div>
        </div>
    `;
}

function showExerciseDetails(index) {
    const ex = loadedExercises[index];
    let imageName = index === 0 ? "0.jpg" : `0_${index}.jpg`;
    
    const modal = document.createElement('div');
    modal.id = 'workout-modal';
    modal.style = "position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.9); display:flex; align-items:center; justify-content:center; z-index:1000; padding:20px;";
    
    modal.innerHTML = `
        <div style="background:#1f2a44; padding:30px; border-radius:20px; max-width:600px; width:100%; color:white; overflow-y:auto; max-height:90vh; border: 1px solid rgba(0, 229, 255, 0.2);">
            <button onclick="closeModal()" style="float:right; background:none; border:none; color:white; font-size:25px; cursor:pointer;">&times;</button>
            <img src="exercises_images/${imageName}" onerror="this.src='https://via.placeholder.com/250?text=Workout+Image'" style="width:100%; border-radius:15px; margin-bottom:15px;">
            <h2 style="color:#00e5ff; margin-bottom:10px;">${ex.name}</h2>
            <p style="margin-bottom:10px;"><strong>Muscles:</strong> ${ex.primaryMuscles.join(', ')}</p>
            <p style="margin-bottom:5px;"><strong>Instructions:</strong></p>
            <ol style="font-size:14px; color:#ccc; padding-left:20px; line-height:1.6;">
                ${ex.instructions.map(step => `<li>${step}</li>`).join('')}
            </ol>
        </div>
    `;
    document.body.appendChild(modal);
}

function startTimer(seconds) {
    const display = document.getElementById('timer-display');
    let timeLeft = seconds;
    clearInterval(workoutTimer);
    workoutTimer = setInterval(() => {
        timeLeft--;
        display.innerText = `00:${timeLeft.toString().padStart(2, '0')}`;
        if (timeLeft <= 0) {
            clearInterval(workoutTimer);
            display.innerText = "Done! 🎉";
            display.style.color = "#00ff88";
        }
    }, 1000);
}

function closeModal() {
    clearInterval(workoutTimer);
    const m = document.getElementById('workout-modal');
    if (m) m.remove();
}

function initChart() {
    const chartCanvas = document.getElementById("bmiChart");
    if (!chartCanvas) return;
    const ctx = chartCanvas.getContext("2d");
    bmiChart = new Chart(ctx, {
        type: "bar",
        data: {
            labels: ["Underweight", "Normal", "Overweight", "Obese"],
            datasets: [{
                label: "BMI Categories",
                data: [18.5, 25, 30, 40],
                backgroundColor: [
                    "rgba(255, 204, 0, 0.1)", 
                    "rgba(0, 229, 255, 0.1)", 
                    "rgba(255, 153, 0, 0.1)", 
                    "rgba(255, 77, 77, 0.1)"
                ],
                borderColor: ["#ffcc00", "#00e5ff", "#ff9900", "#ff4d4d"],
                borderWidth: 2,
                barPercentage: 0.6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                y: { beginAtZero: true, max: 45 }
            }
        }
    });
}

function calculateBMI() {
    const weightInput = document.getElementById("weight");
    const heightInput = document.getElementById("height");
    const resultDiv = document.getElementById("result");
    if (!weightInput || !heightInput) return;
    const weight = parseFloat(weightInput.value);
    const height = parseFloat(heightInput.value) / 100;
    if (!weight || !height || weight <= 0 || height <= 0) {
        alert("Please enter valid weight and height.");
        return;
    }
    const bmi = (weight / (height * height)).toFixed(1);
    
    collectAndSaveData(bmi);

    let status = "";
    let color = "";
    if (bmi < 18.5) { status = "Underweight"; color = "#ffcc00"; }
    else if (bmi < 25) { status = "Normal"; color = "#00e5ff"; }
    else if (bmi < 30) { status = "Overweight"; color = "#ff9900"; }
    else { status = "Obese"; color = "#ff4d4d"; }
    
    if (resultDiv) {
        resultDiv.style.display = "block";
        resultDiv.style.background = color + "22";
        resultDiv.style.border = "1px solid " + color;
        resultDiv.innerHTML = `<h2 style="margin:0;color:${color};font-size:34px;">${bmi}</h2><p style="margin-top:10px;font-weight:bold;">Status: ${status}</p>`;
    }
    updateMarker(bmi, color);
}

function updateMarker(value, color) {
    if (!bmiChart) return;
    if (bmiChart.data.datasets.length > 1) bmiChart.data.datasets.pop();
    let markerData = [null, null, null, null];
    if (value < 18.5) markerData[0] = value;
    else if (value < 25) markerData[1] = value;
    else if (value < 30) markerData[2] = value;
    else markerData[3] = value;
    bmiChart.data.datasets.push({
        type: "line",
        label: "Your BMI",
        data: markerData,
        pointRadius: 8,
        pointBackgroundColor: "#ffffff",
        pointBorderColor: color,
        pointBorderWidth: 3,
        showLine: false
    });
    bmiChart.update();
}

function addWater(amount) {
    const targetGoal = parseFloat(dailyGoal);
    
    if (currentIntake >= targetGoal) {
        currentIntake = targetGoal; 
        updateUI();
        return; 
    }
    
    currentIntake += amount;
    
    if (currentIntake > targetGoal) {
        currentIntake = targetGoal;
    }

    if (typeof StorageManager !== 'undefined') StorageManager.saveWater(currentIntake);
    updateUI();
}

function removeWater(amount) {
    currentIntake -= amount;
    
    if (currentIntake < 0) {
        currentIntake = 0;
    }

    if (typeof StorageManager !== 'undefined') StorageManager.saveWater(currentIntake);
    updateUI();
}

function resetData() {
    if (typeof StorageManager !== 'undefined') StorageManager.saveWater(0);
    currentIntake = 0;
    updateUI();
}

function updateUI() {
    const currentText = document.getElementById('current');
    const waterBar = document.getElementById('waterBar');
    const statusMsg = document.getElementById('statusMsg');
    if (!currentText || !waterBar) return;
    
    const targetGoal = parseFloat(dailyGoal);
    const percent = Math.min((currentIntake / targetGoal) * 100, 100);
    
    currentText.innerText = currentIntake.toFixed(2);
    waterBar.style.width = percent + "%";

    if (statusMsg) {
        if (currentIntake >= targetGoal && targetGoal > 0) {
            statusMsg.style.display = "block";
        } else {
            statusMsg.style.display = "none";
        }
    }
}

function clearFields() {
    ["name", "age", "gender", "height", "weight"].forEach(id => {
        if(document.getElementById(id)) document.getElementById(id).value = "";
    });
    const res = document.getElementById("result");
    if(res) res.style.display = "none";
}

function collectAndSaveData(bmi) {
    const weight = document.getElementById("weight")?.value || "";
    const name = document.getElementById("name")?.value || "";
    const age = document.getElementById("age")?.value || "";
    const gender = document.getElementById("gender")?.value || "";
    const height = document.getElementById("height")?.value || "";

    if (typeof StorageManager !== 'undefined') {
        StorageManager.saveHealthStats(bmi, weight, name, age, gender, height);
    }
}

window.addEventListener('load', function() {
    if (typeof initChart === "function") initChart();
    if (typeof displayWorkoutCards === "function") displayWorkoutCards();

    if (typeof StorageManager !== 'undefined') {
        const userInfo = StorageManager.getUserInfo();
        if (userInfo) {
            if(document.getElementById("name")) document.getElementById("name").value = userInfo.name || "";
            if(document.getElementById("age")) document.getElementById("age").value = userInfo.age || "";
            if(document.getElementById("gender")) {
                const savedGender = (userInfo.gender || "").toString().trim().toLowerCase();
                const normalizedGender = savedGender === "female" ? "female" : savedGender === "male" ? "male" : "";
                document.getElementById("gender").value = normalizedGender;
            }
        }

        const nutritionProfile = StorageManager.load('nutritionProfile', null);
        if (nutritionProfile) {
            if(document.getElementById("height")) document.getElementById("height").value = nutritionProfile.height || "";
            if(document.getElementById("weight")) document.getElementById("weight").value = nutritionProfile.currentWeight || "";
            
            const w = parseFloat(nutritionProfile.currentWeight);
            const h = parseFloat(nutritionProfile.height) / 100;
            if (w && h) {
                const bmi = (w / (h * h)).toFixed(1);
                const resultDiv = document.getElementById("result");
                if (resultDiv) {
                    resultDiv.style.display = "block";
                    const bmiValueEl = document.getElementById("bmiValue");
                    if (bmiValueEl) bmiValueEl.innerText = bmi; 
                }
            }
        }

        if (nutritionProfile && nutritionProfile.currentWeight) {
            dailyGoal = (parseFloat(nutritionProfile.currentWeight) * 0.033).toFixed(2);
        } else {
            const savedWeight = StorageManager.load('userWeight');
            if (savedWeight) {
                dailyGoal = (parseFloat(savedWeight) * 0.033).toFixed(2);
            }
        }

        const targetText = document.getElementById('target');
        if (targetText) targetText.innerText = dailyGoal;

        currentIntake = StorageManager.getWater();
        updateUI();
    }
});