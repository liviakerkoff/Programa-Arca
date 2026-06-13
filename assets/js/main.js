// ===== ARCA — Global JS Utilities =====

// ---- Toast Notifications ----
function showToast(message, type = 'success', duration = 3000) {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const icons = { success: '✅', error: '❌', warning: '⚠️', info: 'ℹ️' };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span>${icons[type] || '🐾'}</span><span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.animation = 'slideIn 0.3s ease reverse';
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

// ---- Modal ----
function openModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.add('active');
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.remove('active');
}

// Close modal on overlay click
document.addEventListener('click', function(e) {
  if (e.target.classList.contains('modal-overlay')) {
    e.target.classList.remove('active');
  }
});

// ---- Avatar Upload Preview ----
function setupAvatarUpload(inputId, previewId) {
  const input = document.getElementById(inputId);
  const preview = document.getElementById(previewId);
  if (!input || !preview) return;

  input.addEventListener('change', function() {
    const file = this.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = e => {
      preview.innerHTML = `<img src="${e.target.result}" style="width:100%;height:100%;object-fit:cover;border-radius:50%">`;
    };
    reader.readAsDataURL(file);
  });
}

// ---- Filter Tabs ----
function setupFilterTabs(containerSelector, callback) {
  const tabs = document.querySelectorAll(containerSelector + ' .filter-tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', function() {
      tabs.forEach(t => t.classList.remove('active'));
      this.classList.add('active');
      if (callback) callback(this.dataset.filter);
    });
  });
}

// ---- Password Toggle ----
function togglePassword(inputId, iconEl) {
  const input = document.getElementById(inputId);
  if (!input) return;
  if (input.type === 'password') {
    input.type = 'text';
    if (iconEl) iconEl.textContent = '🙈';
  } else {
    input.type = 'password';
    if (iconEl) iconEl.textContent = '👁️';
  }
}

// ---- Pets data (mock) ----
const PETS_DATA = [
  {
    id: 1, name: 'Thor', type: 'cachorro', breed: 'SRD', size: 'Médio', age: '1 ano',
    weight: '8.2kg', color: 'Caramelo', status: 'disponivel',
    image: 'assets/images/10028735-removebg-preview.png',
    personality: 'Brincalhão, amoroso, sociável, obediente, protetor',
    needs: ['Casa com espaço para correr','Passeios diários','Família com tempo para brincar','Ambiente calmo'],
    registered: '01/01/2025'
  },
  {
    id: 2, name: 'Zeus', type: 'cachorro', breed: 'SRD', size: 'Grande', age: '2 anos',
    weight: '18kg', color: 'Preto e Branco', status: 'disponivel',
    image: 'assets/images/8634008-removebg-preview__1_.png',
    personality: 'Protetor, leal, calmo',
    needs: ['Espaço externo','Família experiente'],
    registered: '10/02/2025'
  },
  {
    id: 3, name: 'Bidu', type: 'cachorro', breed: 'Basenji', size: 'Médio', age: '3 anos',
    weight: '10kg', color: 'Caramelo e Branco', status: 'disponivel',
    image: 'assets/images/adorable-brown-white-basenji-dog-smiling-giving-high-five-isolated-white__1_-removebg-preview.png',
    personality: 'Energético, inteligente, brincalhão',
    needs: ['Muito exercício','Tutores ativos'],
    registered: '15/03/2025'
  },
  {
    id: 4, name: 'Meg', type: 'cachorro', breed: 'Border Collie', size: 'Médio', age: '1 ano',
    weight: '9kg', color: 'Preto e Branco', status: 'disponivel',
    image: 'assets/images/01-domesticated-dog.webp',
    personality: 'Inteligente, ágil, obediente',
    needs: ['Estimulação mental','Exercício diário'],
    registered: '20/04/2025'
  },
  {
    id: 5, name: 'Bob', type: 'cachorro', breed: 'Pug', size: 'Pequeno', age: '2 anos',
    weight: '6kg', color: 'Bege', status: 'disponivel',
    image: 'assets/images/cachorro-de-pelo-curto-confira-dicas-e-cuidados.jpg',
    personality: 'Afetuoso, tranquilo, companheiro',
    needs: ['Ambiente fresco','Não muito exercício'],
    registered: '01/05/2025'
  },
  {
    id: 6, name: 'Nala', type: 'cachorro', breed: 'Dachshund', size: 'Pequeno', age: '1 ano',
    weight: '4kg', color: 'Caramelo', status: 'disponivel',
    image: 'assets/images/filhotes-de-cachorro-alcanc3a7am-o-c3a1pice-de-fofura-com-8-semanas1.webp',
    personality: 'Curiosa, independente, carinhosa',
    needs: ['Rampas (não escadas)','Exercício moderado'],
    registered: '10/05/2025'
  },
  {
    id: 7, name: 'Luna', type: 'gato', breed: 'SRD', size: 'Pequeno', age: '8 meses',
    weight: '2.5kg', color: 'Tigrado', status: 'disponivel',
    image: 'assets/images/images__1_.jfif',
    personality: 'Curiosa, brincalhona, independente',
    needs: ['Brinquedos','Espaço para explorar'],
    registered: '05/04/2025'
  },
  {
    id: 8, name: 'Simba', type: 'gato', breed: 'Somali', size: 'Médio', age: '2 anos',
    weight: '4kg', color: 'Laranja', status: 'disponivel',
    image: 'assets/images/images__2_.jfif',
    personality: 'Ativo, sociável, brincalhão',
    needs: ['Espaço vertical','Interação diária'],
    registered: '12/03/2025'
  },
  {
    id: 9, name: 'Persa', type: 'gato', breed: 'Persa', size: 'Médio', age: '3 anos',
    weight: '3.8kg', color: 'Laranja', status: 'disponivel',
    image: 'assets/images/images__3_.jfif',
    personality: 'Calmo, tranquilo, carinhoso',
    needs: ['Escovação diária','Ambiente tranquilo'],
    registered: '08/02/2025'
  },
  {
    id: 10, name: 'Neve', type: 'gato', breed: 'SRD', size: 'Pequeno', age: '6 meses',
    weight: '1.8kg', color: 'Branco', status: 'disponivel',
    image: 'assets/images/images__4_.jfif',
    personality: 'Dócil, afetivo, curioso',
    needs: ['Ambiente seguro','Muito carinho'],
    registered: '01/06/2025'
  },
  {
    id: 11, name: 'Fred', type: 'gato', breed: 'SRD', size: 'Médio', age: '4 anos',
    weight: '5kg', color: 'Tigrado', status: 'disponivel',
    image: 'assets/images/Cat_November_2010-1a_jpg.webp',
    personality: 'Independente, observador',
    needs: ['Espaço externo','Pouca interação'],
    registered: '15/01/2025'
  },
  {
    id: 12, name: 'Pandora', type: 'cachorro', breed: 'SRD', size: 'Pequeno', age: '1 ano',
    weight: '3.5kg', color: 'Marrom', status: 'disponivel',
    image: 'assets/images/freepik_edit-11-1.jpg',
    personality: 'Meiga, quieta, fiel',
    needs: ['Ambiente calmo','Família paciente'],
    registered: '22/04/2025'
  }
];

const ADMIN_CREDENTIALS = { email: 'admin@arca.org', password: 'admin123' };

// ---- Auth state ----
function getLoggedUser() {
  try { return JSON.parse(localStorage.getItem('arca_user')); } catch { return null; }
}

function setLoggedUser(user) {
  localStorage.setItem('arca_user', JSON.stringify(user));
}

function logout() {
  localStorage.removeItem('arca_user');
  window.location.href = 'index.html';
}

// ---- Format date ----
function formatDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  return d.toLocaleDateString('pt-BR');
}

// ---- Get pet status badge ----
function statusBadge(status) {
  const map = {
    disponivel: '<span class="badge badge-disponivel">● Disponível</span>',
    em_analise: '<span class="badge badge-em-analise">◐ Em análise</span>',
    aprovado: '<span class="badge badge-aprovado">✔ Aprovado</span>',
    reprovado: '<span class="badge badge-reprovado">✖ Reprovado</span>',
    adotado: '<span class="badge badge-adotado">♥ Adotado</span>',
    novo: '<span class="badge badge-novo">★ Novo</span>',
  };
  return map[status] || `<span class="badge">${status}</span>`;
}

// ---- Navbar avatar update ----
function updateNavbarAvatar() {
  const user = getLoggedUser();
  const avatarEl = document.getElementById('navbar-avatar');
  if (!avatarEl) return;
  if (user) {
    avatarEl.innerHTML = user.photo
      ? `<img src="${user.photo}" alt="${user.name}">`
      : `<div class="navbar-avatar-placeholder">👤</div>`;
    avatarEl.title = user.name;
    avatarEl.onclick = () => window.location.href = 'pages/perfil.html';
  } else {
    avatarEl.innerHTML = '<div class="navbar-avatar-placeholder">👤</div>';
    avatarEl.onclick = () => window.location.href = 'pages/login.html';
  }
}

document.addEventListener('DOMContentLoaded', updateNavbarAvatar);
