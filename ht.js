function loadDashboardData() {
  const bmiEl = document.getElementById("bmiValue");
  const caloriesEl = document.getElementById("calories");
  const weightEl = document.getElementById("weightValue");
  const heightEl = document.getElementById("heightValue");
  const userNameEl = document.getElementById("userName");
  const userStatusEl = document.getElementById("userStatus");

  const nutritionProfile = StorageManager.getNutritionProfile();
  const caloriesData = StorageManager.getCalories();
  const waterAmount = StorageManager.getWater();
  const bmiValue = StorageManager.load('userBMI', null);
  const weightValue = StorageManager.load('userWeight', null);

  if (nutritionProfile && nutritionProfile.fullName) {
    userNameEl.innerText = `👤 ${nutritionProfile.fullName}`;
    userStatusEl.innerText = nutritionProfile.dietType || 'Active User';
  }

  /* BMI */
  bmiEl.innerText = (bmiValue !== null && bmiValue !== undefined && bmiValue !== 0)
    ? bmiValue
    : "No Data";

  /* CALORIES */
  // Prefer daily consumed calories, otherwise show the target calories if available
  const consumed = caloriesData && caloriesData.total ? caloriesData.total : null;
  const target = StorageManager.getTargetCalories ? StorageManager.getTargetCalories() : null;
  caloriesEl.innerText = consumed || target || "No Data";

  /* WEIGHT */
  weightEl.innerText = weightValue
    ? `${weightValue} kg`
    : "No Data";

  /* HEIGHT */
  heightEl.innerText = (nutritionProfile && nutritionProfile.height)
    ? `${nutritionProfile.height} cm`
    : "No Data";

  /* WATER */
  const waterTextEl = document.getElementById("water-text");
  const waterProgressEl = document.getElementById("water-progress");
  const waterTarget = 2.64;
  const waterUsed = parseFloat(waterAmount) || 0;
  const displayedWaterUsed = Number.isFinite(waterUsed)
    ? waterUsed.toFixed(2).replace(/\.00$/, "")
    : "0";

  waterTextEl.innerText = `${displayedWaterUsed} / ${waterTarget} L`;
  const percent = Math.min(100, Math.max(0, (waterUsed / waterTarget) * 100));
  waterProgressEl.style.width = `${percent}%`;
  waterProgressEl.style.background = waterUsed >= waterTarget ? "var(--success)" : "var(--primary)";

  /* BMI STATUS ADDITION */
  const bmiStatusEl = document.getElementById("bmiStatus");

  const bmi = Number(bmiValue);

  if (bmiStatusEl) {
    if (!bmiValue || bmiValue === 0 || bmiValue === "0" || isNaN(bmi)) {
      bmiStatusEl.innerText = "No Data";
    }
    else if (bmi < 18.5) {
      bmiStatusEl.innerText = "Underweight";
    }
    else if (bmi < 25) {
      bmiStatusEl.innerText = "Normal Weight";
    }
    else if (bmi < 30) {
      bmiStatusEl.innerText = "Overweight";
    }
    else {
      bmiStatusEl.innerText = "Obese";
    }
  }

}

loadDashboardData();

/* NUTRITION */
function setNutri(id,value){
  document.getElementById(id).innerText = value + "%";
}

setNutri("protein",70);
setNutri("carbs",50);
setNutri("fat",40);