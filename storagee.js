// storagee.js - Centralized Data Management
const STORAGE_KEYS = {
    BMI: 'userBMI',
    WEIGHT: 'userWeight',
    WATER: 'currentWaterIntake',
    CALORIES: 'dailyCalories',
    CALORIE_LOGS: 'calorieLogs',
    TARGET_CALORIES: 'targetCalories',
    USER_INFO: 'userGeneralInfo', // مفتاح جديد لحفظ (الاسم، السن، النوع)
    MODE: 'appMode',
    NUTRITION_PROFILE: 'nutritionProfile',

};

const StorageManager = {
    // Generic Save/Load
    save: (key, value) => {
        localStorage.setItem(key, JSON.stringify(value));
    },
    load: (key, defaultValue) => {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : defaultValue;
    },

    // BMI & User Data (تم تعديلها لتاخد كل البيانات)
    saveHealthStats: (bmi, weight, name, age, gender, height) => {
        StorageManager.save(STORAGE_KEYS.BMI, bmi);
        StorageManager.save(STORAGE_KEYS.WEIGHT, weight);
        
        // حفظ باقي البيانات في Object واحد
        const userInfo = {
            name: name,
            age: age,
            gender: gender,
            height: height,
            lastUpdated: new Date().toLocaleDateString()
        };
        StorageManager.save(STORAGE_KEYS.USER_INFO, userInfo);
        try { console.log('StorageManager: saved userInfo ->', userInfo); } catch(e) {}
    },

    // دالة لاسترجاع بيانات المستخدم (مفيدة لو عاوز تملى الـ Inputs تلقائياً)
    getUserInfo: () => {
        return StorageManager.load(STORAGE_KEYS.USER_INFO, null);
    },


     // Mode
    saveMode: (mode) => StorageManager.save(STORAGE_KEYS.MODE, mode),
    getMode: () => StorageManager.load(STORAGE_KEYS.MODE, "dark"),

    // Water Tracker
    saveWater: (amount) => StorageManager.save(STORAGE_KEYS.WATER, amount),
    getWater: () => {
        let value = StorageManager.load(STORAGE_KEYS.WATER, null);
        let result = parseFloat(value);
        if (!isFinite(result)) {
            const raw = localStorage.getItem(STORAGE_KEYS.WATER)
                || localStorage.getItem('waterIntake')
                || localStorage.getItem('waterAmount')
                || localStorage.getItem('water');
            result = parseFloat(raw);
        }
        return isFinite(result) ? result : 0;
    },

    // Calories
    saveCalories: (total, logs) => {
        StorageManager.save(STORAGE_KEYS.CALORIES, total);
        StorageManager.save(STORAGE_KEYS.CALORIE_LOGS, logs);
    },
    getCalories: () => ({
        total: parseInt(StorageManager.load(STORAGE_KEYS.CALORIES, 0)),
        logs: StorageManager.load(STORAGE_KEYS.CALORIE_LOGS, [])
    }),
    saveTargetCalories: (value) => {
        StorageManager.save(STORAGE_KEYS.TARGET_CALORIES, value);
        try { console.log('StorageManager: saved targetCalories ->', value); } catch(e) {}
    },
    getTargetCalories: () => {
        return parseInt(StorageManager.load(STORAGE_KEYS.TARGET_CALORIES, 0));
    },

    // Reset Daily (Water/Cals)
    clearDaily: () => {
        localStorage.removeItem(STORAGE_KEYS.WATER);
        localStorage.removeItem(STORAGE_KEYS.CALORIES);
        localStorage.removeItem(STORAGE_KEYS.CALORIE_LOGS);
    },
    
    saveNutritionProfile: (profile) => {
    StorageManager.save(STORAGE_KEYS.NUTRITION_PROFILE, profile);
    try { console.log('StorageManager: saved nutritionProfile ->', profile); } catch(e) {}
    },

    getNutritionProfile: () => {
    return StorageManager.load(STORAGE_KEYS.NUTRITION_PROFILE, null);
    },
   

};
