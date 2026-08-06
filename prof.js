const avatarList = [
  'avatar.svg',
  'avatar (1).svg',
  'avatar (2).svg',
  'avatar (3).svg',
  'avatar (4).svg',
  'avatar (5).svg',
  'avatar (6).svg',
  'avatar (7).svg',
  'avatar (8).svg',
  'avatar (9).svg',
  'avatar (10).svg',
  'avatar (11).svg'
];

const profilePhoto = document.getElementById('profilePhoto');
const profileName = document.getElementById('profileName');
const infoName = document.getElementById('infoName');
const infoAge = document.getElementById('infoAge');
const infoGender = document.getElementById('infoGender');
const infoHeight = document.getElementById('infoHeight');
const infoWeight = document.getElementById('infoWeight');
const avatarGrid = document.getElementById('avatarGrid');

const storedProfile = StorageManager.getNutritionProfile() || {};
const storedAvatar = localStorage.getItem('profileAvatar') || 'profile_images/avatar.svg';
let selectedAvatar = storedAvatar;

function renderProfile() {
  profilePhoto.src = selectedAvatar;
  profileName.textContent = storedProfile.fullName || 'User Name';
  infoName.textContent = storedProfile.fullName || 'Not set';
  infoAge.textContent = storedProfile.age || 'Not set';
  infoGender.textContent = storedProfile.gender || 'Not set';
  infoHeight.textContent = storedProfile.height ? `${storedProfile.height} cm` : '- cm';
  infoWeight.textContent = storedProfile.currentWeight ? `${storedProfile.currentWeight} kg` : '- kg';

  avatarGrid.querySelectorAll('.avatar-option').forEach(card => {
    card.classList.toggle('active', card.dataset.src === selectedAvatar);
  });
}

function chooseAvatar(src) {
  selectedAvatar = src;
  localStorage.setItem('profileAvatar', src);
  renderProfile();
}

avatarList.forEach(name => {
  const src = `profile_images/${name}`;
  const card = document.createElement('button');
  card.type = 'button';
  card.className = 'avatar-option';
  card.dataset.src = src;
  card.innerHTML = `<img src="${src}" alt="Avatar">`;
  card.addEventListener('click', () => chooseAvatar(src));
  avatarGrid.appendChild(card);
});

document.getElementById('editBtn').addEventListener('click', () => {
  const name = prompt('Full name', storedProfile.fullName || '');
  const age = prompt('Age', storedProfile.age || '');
  const gender = prompt('Gender', storedProfile.gender || '');
  const height = prompt('Height in cm', storedProfile.height || '');
  const weight = prompt('Weight in kg', storedProfile.currentWeight || '');

  if (name !== null) storedProfile.fullName = name.trim();
  if (age !== null) storedProfile.age = age.trim();
  if (gender !== null) storedProfile.gender = gender.trim();
  if (height !== null) storedProfile.height = height.trim();
  if (weight !== null) storedProfile.currentWeight = weight.trim();

  StorageManager.saveNutritionProfile(storedProfile);
  renderProfile();
});

renderProfile();
