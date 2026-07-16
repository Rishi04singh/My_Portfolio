document.addEventListener('DOMContentLoaded', () => {
  // Initialize all features
  initThemeSwitcher();
  initCardGlare();
  initTerminal();
  initDashboard();
  initProjectSimulator();
  initChatbot();
});

/* ==========================================================================
   1. THEME SWITCHER
   ========================================================================== */
function initThemeSwitcher() {
  const themeBtn = document.getElementById('themeBtn');
  const themeMenu = document.getElementById('themeMenu');

  if (!themeBtn || !themeMenu) return;

  // Toggle theme menu
  themeBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    themeMenu.classList.toggle('show');
  });

  // Close menu on click outside
  document.addEventListener('click', () => {
    themeMenu.classList.remove('show');
  });

  // Theme selection
  themeMenu.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', () => {
      const theme = btn.getAttribute('data-theme');
      applyTheme(theme);
    });
  });

  // Load persisted theme
  const savedTheme = localStorage.getItem('portfolio-theme') || 'default';
  applyTheme(savedTheme);
}

function applyTheme(theme) {
  // Remove existing themes
  document.body.classList.remove('theme-cyberpunk', 'theme-matrix', 'theme-sunset');
  
  if (theme !== 'default') {
    document.body.classList.add(`theme-${theme}`);
  }
  
  localStorage.setItem('portfolio-theme', theme);
}

/* ==========================================================================
   2. HOLOGRAPHIC CARD GLARE
   ========================================================================== */
function initCardGlare() {
  const cards = document.querySelectorAll(
    '.project-card, .skill-card, .ach-card, .contact-card, .edu-card, .timeline-content'
  );

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;

      card.style.setProperty('--mouse-x', `${x}%`);
      card.style.setProperty('--mouse-y', `${y}%`);
    });
  });
}

/* ==========================================================================
   3. DEVELOPER TERMINAL CLI & MATRIX RAIN
   ========================================================================== */
let matrixInterval = null;

function initTerminal() {
  const termInput = document.getElementById('terminalInput');
  const termCursor = document.getElementById('terminalCursor');
  const termBody = document.getElementById('terminalBody');

  if (!termInput || !termBody) return;

  // Keep terminal cursor aligned with typing text
  termInput.addEventListener('input', updateCursor);
  termInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const command = termInput.value.trim();
      executeCommand(command);
      termInput.value = '';
      updateCursor();
    }
  });

  // Focus input when clicking anywhere on the terminal window
  const terminalWindow = document.querySelector('.terminal-window');
  if (terminalWindow) {
    terminalWindow.addEventListener('click', () => {
      termInput.focus();
    });
  }

  function updateCursor() {
    if (!termCursor) return;
    const text = termInput.value;
    const font = window.getComputedStyle(termInput).font;
    const width = getTextWidth(text, font);
    termCursor.style.left = `${width}px`;
  }

  function getTextWidth(text, font) {
    const canvas = getTextWidth.canvas || (getTextWidth.canvas = document.createElement("canvas"));
    const context = canvas.getContext("2d");
    context.font = font;
    return context.measureText(text).width;
  }

  function appendLine(content, type = '') {
    const line = document.createElement('div');
    line.className = 'terminal-line';
    if (type) line.classList.add(type);
    line.innerHTML = content;
    termBody.appendChild(line);
    termBody.scrollTop = termBody.scrollHeight;
  }

  function executeCommand(cmd) {
    appendLine(`<span class="term-prompt">rishi@portfolio:~$</span> ${escapeHTML(cmd)}`);
    
    // Stop matrix rain if another command is run
    if (window.canvasMode === 'matrix' && cmd.toLowerCase() !== 'matrix') {
      stopMatrixRain();
    }

    const command = cmd.toLowerCase().trim();
    switch (command) {
      case '':
        break;
      case 'help':
        appendLine('Available commands:', 'term-dim');
        appendLine('  <span class="term-green">about</span>     - Brief biography and focus area');
        appendLine('  <span class="term-green">skills</span>    - Core technical skillset summary');
        appendLine('  <span class="term-green">projects</span>  - Highlights of built applications');
        appendLine('  <span class="term-green">contact</span>   - Quick contact details');
        appendLine('  <span class="term-green">matrix</span>    - Toggle the green digital rain matrix rain');
        appendLine('  <span class="term-green">clear</span>     - Clear the terminal console screen');
        break;
      case 'about':
        appendLine('Rishi Singh — Data Analyst & Web Developer.', 'term-coral');
        appendLine('Currently pursuing B.Tech in Computer Science & Engineering (Data Science). Expected graduation: 2027.');
        appendLine('Focus areas: Machine Learning algorithms, predictive analytics, relational databases, and full-stack web platforms.');
        break;
      case 'skills':
        appendLine('Technical Skill Profile:', 'term-coral');
        appendLine('  <span class="term-green">Languages:</span> Python, SQL, Java, C, HTML5, CSS3, JavaScript');
        appendLine('  <span class="term-green">Frameworks:</span> Django, FastAPI, Flask, Bootstrap');
        appendLine('  <span class="term-green">Data Science:</span> Pandas, NumPy, Matplotlib, Power BI, ML Model Dev');
        appendLine('  <span class="term-green">Tools:</span> Git, GitHub, Jupyter Notebooks, Excel');
        break;
      case 'projects':
        appendLine('Selected Creations:', 'term-coral');
        appendLine('  <span class="term-green">Wander AI</span>           - AI Trip Planner (Next.js & Tailwind CSS)');
        appendLine('  <span class="term-green">Car Store Garage</span>    - Relational database CRUD service portal (Django)');
        appendLine('  <span class="term-green">Sales Insights</span>      - Regional Profitability dashboard (Power BI & DAX)');
        appendLine('  <span class="term-green">Steganography Tool</span>  - Image LSB pixel manipulation desktop suite (Tkinter)');
        appendLine('  <span class="term-green">Bakery System</span>       - Categorized browse-to-checkout portal (HTML/JS)');
        appendLine('Type <span class="term-green">matrix</span> to visualize data flow or use the buttons below to simulate.', 'term-dim');
        break;
      case 'contact':
        appendLine('Let\'s connect:', 'term-coral');
        appendLine('  <span class="term-green">Email:</span>    rishi2004singhrs@gmail.com');
        appendLine('  <span class="term-green">LinkedIn:</span> linkedin.com/in/rishi-singh-89649a316');
        appendLine('  <span class="term-green">GitHub:</span>   github.com/Rishi04singh');
        appendLine('  <span class="term-green">Phone:</span>    +91-8887728229');
        break;
      case 'clear':
        termBody.innerHTML = '';
        break;
      case 'matrix':
        if (window.canvasMode === 'matrix') {
          stopMatrixRain();
          appendLine('Matrix digital rain stopped. Restoring starry constellation wave.', 'term-dim');
        } else {
          startMatrixRain();
          appendLine('Matrix digital rain initiated. Entering the grid...', 'term-green');
        }
        break;
      default:
        appendLine(`Command not found: <span class="term-coral">${escapeHTML(cmd)}</span>. Type <span class="term-green">help</span> to view lists.`, 'term-dim');
    }
  }

  function escapeHTML(str) {
    return str.replace(/[&<>'"]/g, 
      tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
    );
  }
}

function startMatrixRain() {
  window.canvasMode = 'matrix';
  const canvas = document.getElementById('constellation');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let w = canvas.width;
  let h = canvas.height;

  // Define column properties
  const fontSize = 14;
  const columns = Math.floor(w / fontSize);
  const drops = Array(columns).fill(1);

  // Character set
  const matrixChars = "01010101ABCDEFGHIJKLMNOPQRSTUVWXYZｦｧｨｩｪｫｬｭｮｯｰｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ";
  
  if (matrixInterval) clearInterval(matrixInterval);
  
  matrixInterval = setInterval(() => {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = '#0f6';
    ctx.font = `${fontSize}px 'Fira Code', monospace`;

    for (let i = 0; i < drops.length; i++) {
      const char = matrixChars[Math.floor(Math.random() * matrixChars.length)];
      const x = i * fontSize;
      const y = drops[i] * fontSize;

      ctx.fillText(char, x, y);

      // Random resetting drop coordinate
      if (y > h && Math.random() > 0.975) {
        drops[i] = 0;
      }
      drops[i]++;
    }
  }, 33);
}

function stopMatrixRain() {
  window.canvasMode = 'constellation';
  if (matrixInterval) {
    clearInterval(matrixInterval);
    matrixInterval = null;
  }
}

/* ==========================================================================
   4. ANALYTICS DASHBOARD (CHART.JS & DATASET EXPLORER)
   ========================================================================== */
let dashboardChartInstance = null;

// Dataset explorer items
const dataset = [
  { name: 'Python Engineering', category: 'Language / Core', value: 90 },
  { name: 'SQL Querying', category: 'Database', value: 85 },
  { name: 'Django Framework', category: 'Web Backend', value: 82 },
  { name: 'FastAPI REST APIs', category: 'Web Backend', value: 80 },
  { name: 'Pandas Dataframes', category: 'Data Analysis', value: 88 },
  { name: 'NumPy Calculations', category: 'Data Analysis', value: 82 },
  { name: 'Power BI DAX', category: 'Data Visualization', value: 85 },
  { name: 'ML Predictive Models', category: 'Data Science', value: 78 },
  { name: 'Git Version Control', category: 'Tools', value: 92 },
  { name: 'GSSoC Contributions', category: 'Open Source', value: 85 },
  { name: 'UltimateHealth PR #942', category: 'Open Source', value: 80 },
  { name: 'Web Annotator App', category: 'Data Science', value: 86 },
  { name: 'Data Annotation', category: 'Data Science', value: 80 },
  { name: 'Bootstrap / HTML5', category: 'Web Frontend', value: 88 }
];

let tableSortColumn = '';
let tableSortAscending = true;

function initDashboard() {
  const tabBtns = document.querySelectorAll('.db-tab-btn');
  const searchInput = document.getElementById('dbTableSearch');
  const headers = document.querySelectorAll('#dbExplorerTable th');

  if (tabBtns.length === 0) return;

  // Initialize first chart
  renderChart('skills');

  // Tab switching
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const chartType = btn.getAttribute('data-chart');
      renderChart(chartType);
    });
  });

  // Table binding
  renderTable(dataset);

  // Search filter
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      filterAndSortTable();
    });
  }

  // Sort binding
  headers.forEach(th => {
    th.addEventListener('click', () => {
      const col = th.getAttribute('data-sort');
      if (tableSortColumn === col) {
        tableSortAscending = !tableSortAscending;
      } else {
        tableSortColumn = col;
        tableSortAscending = true;
      }
      filterAndSortTable();
    });
  });
}

function filterAndSortTable() {
  const searchInput = document.getElementById('dbTableSearch');
  const query = searchInput ? searchInput.value.toLowerCase().trim() : '';

  let filtered = dataset.filter(item => {
    return item.name.toLowerCase().includes(query) || 
           item.category.toLowerCase().includes(query) || 
           item.value.toString().includes(query);
  });

  if (tableSortColumn) {
    filtered.sort((a, b) => {
      let valA = a[tableSortColumn];
      let valB = b[tableSortColumn];

      if (typeof valA === 'string') {
        valA = valA.toLowerCase();
        valB = valB.toLowerCase();
      }

      if (valA < valB) return tableSortAscending ? -1 : 1;
      if (valA > valB) return tableSortAscending ? 1 : -1;
      return 0;
    });
  }

  renderTable(filtered);
}

function renderTable(data) {
  const tbody = document.getElementById('dbExplorerBody');
  const countSpan = document.getElementById('dbTableCount');
  if (!tbody) return;

  tbody.innerHTML = '';
  data.forEach(item => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${escapeHTML(item.name)}</td>
      <td>${escapeHTML(item.category)}</td>
      <td>
        <div style="display:flex; align-items:center; gap:8px;">
          <div style="flex-grow:1; background:rgba(255,255,255,0.05); height:4px; border-radius:2px; overflow:hidden; min-width:60px;">
            <div style="background:var(--gradient); height:100%; width:${item.value}%;"></div>
          </div>
          <span style="font-family:var(--font-mono); font-size:0.68rem; font-weight:600;">${item.value}%</span>
        </div>
      </td>
    `;
    tbody.appendChild(tr);
  });

  if (countSpan) {
    countSpan.textContent = `Showing ${data.length} entries`;
  }
}

function escapeHTML(str) {
  return str.replace(/[&<>'"]/g, 
    tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
  );
}

function renderChart(type) {
  const ctx = document.getElementById('dashboardChart');
  if (!ctx) return;

  if (dashboardChartInstance) {
    dashboardChartInstance.destroy();
  }

  const isDark = true; // Tailored styling for our dark/glow themes
  const primaryColor = '#a855f7'; // violet
  const accentColor = '#ff6b6b'; // coral
  const gridColor = 'rgba(255, 255, 255, 0.08)';
  const textColor = '#a29cb3'; // text-dim

  let chartConfig = {};

  if (type === 'skills') {
    // Skills radar chart
    chartConfig = {
      type: 'radar',
      data: {
        labels: ['Data Analysis', 'Web Backend', 'Web Frontend', 'Machine Learning', 'Python Utilities', 'Open Source'],
        datasets: [{
          label: 'Skill Proficiency',
          data: [88, 85, 82, 78, 92, 85],
          backgroundColor: 'rgba(168, 85, 247, 0.2)',
          borderColor: primaryColor,
          pointBackgroundColor: accentColor,
          pointBorderColor: '#fff',
          pointHoverBackgroundColor: '#fff',
          pointHoverBorderColor: primaryColor,
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false }
        },
        scales: {
          r: {
            grid: { color: gridColor },
            angleLines: { color: gridColor },
            pointLabels: {
              color: textColor,
              font: { family: 'Outfit', size: 12, weight: '500' }
            },
            ticks: {
              display: false,
              stepSize: 20
            },
            suggestedMin: 0,
            suggestedMax: 100
          }
        }
      }
    };
  } else if (type === 'projects') {
    // Project impact bar chart
    chartConfig = {
      type: 'bar',
      data: {
        labels: ['Wander AI', 'Car Store', 'Sales Insights', 'Bakery System', 'Steganography'],
        datasets: [{
          label: 'Deployment Readiness',
          data: [95, 88, 92, 82, 86],
          backgroundColor: [
            'rgba(168, 85, 247, 0.75)', // violet
            'rgba(255, 107, 107, 0.75)', // coral
            'rgba(245, 158, 11, 0.75)', // sunset amber
            'rgba(0, 240, 255, 0.75)', // cyberpunk blue
            'rgba(0, 255, 102, 0.75)'  // matrix green
          ],
          borderColor: 'transparent',
          borderWidth: 0,
          borderRadius: 4
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false }
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: {
              color: textColor,
              font: { family: 'Plus Jakarta Sans', size: 10 }
            }
          },
          y: {
            grid: { color: gridColor },
            ticks: {
              color: textColor,
              font: { family: 'Fira Code', size: 9 },
              callback: function(value) { return value + '%'; }
            },
            suggestedMin: 0,
            suggestedMax: 100
          }
        }
      }
    };
  } else if (type === 'contributions') {
    // Polar Area for weekly metrics
    chartConfig = {
      type: 'polarArea',
      data: {
        labels: ['Git Commits', 'Open Source PRs', 'Issues Solved', 'Stars Received', 'Code Reviews'],
        datasets: [{
          label: 'Weekly Metrics',
          data: [42, 14, 8, 22, 11],
          backgroundColor: [
            'rgba(168, 85, 247, 0.6)',
            'rgba(255, 107, 107, 0.6)',
            'rgba(245, 158, 11, 0.6)',
            'rgba(0, 240, 255, 0.6)',
            'rgba(0, 255, 102, 0.6)'
          ],
          borderColor: 'rgba(20, 16, 32, 0.8)',
          borderWidth: 1
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'right',
            labels: {
              color: textColor,
              font: { family: 'Plus Jakarta Sans', size: 9 }
            }
          }
        },
        scales: {
          r: {
            grid: { color: gridColor },
            ticks: { display: false },
            suggestedMin: 0
          }
        }
      }
    };
  }

  dashboardChartInstance = new Chart(ctx, chartConfig);
}

/* ==========================================================================
   5. PROJECT SIMULATOR & CONFETTI
   ========================================================================== */
function initProjectSimulator() {
  const simulateBtns = document.querySelectorAll('.simulate-btn');
  const demoModal = document.getElementById('demoModal');
  const demoModalClose = document.getElementById('demoModalClose');

  if (simulateBtns.length === 0 || !demoModal) return;

  simulateBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const projectKey = btn.getAttribute('data-project');
      openSimulator(projectKey);
    });
  });

  if (demoModalClose) {
    demoModalClose.addEventListener('click', () => {
      demoModal.classList.remove('open');
    });
  }

  demoModal.addEventListener('click', (e) => {
    if (e.target === demoModal) {
      demoModal.classList.remove('open');
    }
  });
}

function openSimulator(key) {
  const demoModal = document.getElementById('demoModal');
  const modalTitle = document.getElementById('demoModalTitle');
  const controlsDiv = document.getElementById('sandboxControls');
  const outputDiv = document.getElementById('sandboxOutput');

  if (!demoModal || !controlsDiv || !outputDiv) return;

  outputDiv.innerHTML = '<span class="term-dim">Configure parameters and hit Run Simulation above.</span>';

  // Load project config
  switch (key) {
    case 'wander-ai':
      modalTitle.textContent = 'Wander AI — Route Sandbox';
      controlsDiv.innerHTML = `
        <div class="sandbox-field">
          <label>Destination City</label>
          <select id="simWanderDest">
            <option value="Tokyo, JP">Tokyo, JP</option>
            <option value="Paris, FR">Paris, FR</option>
            <option value="New York, US">New York, US</option>
            <option value="Goa, IN">Goa, IN</option>
          </select>
        </div>
        <div class="sandbox-field">
          <label>Itinerary Duration</label>
          <select id="simWanderDays">
            <option value="3">3 Days (Express)</option>
            <option value="5">5 Days (Standard)</option>
            <option value="7">7 Days (Complete)</option>
          </select>
        </div>
        <div class="sandbox-field">
          <label>Exploration Mode</label>
          <select id="simWanderMode">
            <option value="Adventure">Adventure &amp; Trails</option>
            <option value="Culinary">Culinary &amp; Foodie</option>
            <option value="Relaxation">Leisure &amp; Art</option>
          </select>
        </div>
        <button class="sandbox-btn" id="btnRunSim" style="margin-top:8px;">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 3l14 9-14 9V3z"/></svg>
          Run Simulation
        </button>
      `;
      break;

    case 'car-store':
      modalTitle.textContent = 'Car Store — Inventory Booking Service';
      controlsDiv.innerHTML = `
        <div class="sandbox-field">
          <label>Select Vehicle Model</label>
          <select id="simCarModel">
            <option value="Tesla Model S Plaid">Tesla Model S Plaid</option>
            <option value="Ford Mustang Mach-E">Ford Mustang Mach-E</option>
            <option value="Porsche Taycan Turbo S">Porsche Taycan Turbo S</option>
            <option value="BMW i4 M50">BMW i4 M50</option>
          </select>
        </div>
        <div class="sandbox-field">
          <label>Service Category</label>
          <select id="simCarService">
            <option value="Full Maintenance Pack">Full Maintenance Pack</option>
            <option value="High Voltage Battery Diagnostic">High Voltage Battery Diagnostic</option>
            <option value="FSD Autopilot Calibration">FSD Autopilot Calibration</option>
            <option value="Aero Alloy Tire Rotation">Aero Alloy Tire Rotation</option>
          </select>
        </div>
        <div class="sandbox-field">
          <label>Additional Instructions</label>
          <textarea id="simCarNotes" rows="2" placeholder="e.g., wash vehicle, check rear sensor..."></textarea>
        </div>
        <button class="sandbox-btn" id="btnRunSim" style="margin-top:8px;">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 3l14 9-14 9V3z"/></svg>
          Book Simulation
        </button>
      `;
      break;

    case 'sales-insights':
      modalTitle.textContent = 'Sales Insights — Analytical Engine';
      controlsDiv.innerHTML = `
        <div class="sandbox-field">
          <label>Target Territory</label>
          <select id="simSalesRegion">
            <option value="North America (East)">North America (East)</option>
            <option value="Western Europe">Western Europe</option>
            <option value="Asia-Pacific (South)">Asia-Pacific (South)</option>
            <option value="Latin America">Latin America</option>
          </select>
        </div>
        <div class="sandbox-field">
          <label>Category Division</label>
          <select id="simSalesCategory">
            <option value="Enterprise Hardware">Enterprise Hardware</option>
            <option value="Commercial Furniture">Commercial Furniture</option>
            <option value="SaaS Cloud Licensing">SaaS Cloud Licensing</option>
          </select>
        </div>
        <div class="sandbox-field">
          <label>DAX Aggregate Metric</label>
          <select id="simSalesMetric">
            <option value="Net Margin YOY %">Net Margin YOY %</option>
            <option value="Gross Profit Spike Index">Gross Profit Spike Index</option>
            <option value="Churn Cost Amortization">Churn Cost Amortization</option>
          </select>
        </div>
        <button class="sandbox-btn" id="btnRunSim" style="margin-top:8px;">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 3l14 9-14 9V3z"/></svg>
          Execute Queries
        </button>
      `;
      break;

    case 'bakery-system':
      modalTitle.textContent = 'Fresh Crust Bakery — Checkout Cart';
      controlsDiv.innerHTML = `
        <div class="sandbox-field">
          <label>Bakery items</label>
          <div style="display:flex; flex-direction:column; gap:8px; margin-top:4px;">
            <label style="display:flex; align-items:center; gap:8px; text-transform:none; font-family:var(--font-body); font-size:0.8rem; color:var(--text); cursor:pointer;">
              <input type="checkbox" class="simBakeryItem" value="Croissant" data-price="4.50" checked>
              Butter Croissant ($4.50)
            </label>
            <label style="display:flex; align-items:center; gap:8px; text-transform:none; font-family:var(--font-body); font-size:0.8rem; color:var(--text); cursor:pointer;">
              <input type="checkbox" class="simBakeryItem" value="Chocolate Muffin" data-price="3.75" checked>
              Chocolate chip Muffin ($3.75)
            </label>
            <label style="display:flex; align-items:center; gap:8px; text-transform:none; font-family:var(--font-body); font-size:0.8rem; color:var(--text); cursor:pointer;">
              <input type="checkbox" class="simBakeryItem" value="Sourdough Loaf" data-price="6.00">
              Artisan Sourdough Loaf ($6.00)
            </label>
            <label style="display:flex; align-items:center; gap:8px; text-transform:none; font-family:var(--font-body); font-size:0.8rem; color:var(--text); cursor:pointer;">
              <input type="checkbox" class="simBakeryItem" value="Velvet Cake Slice" data-price="7.25">
              Red Velvet Cake Slice ($7.25)
            </label>
          </div>
        </div>
        <div class="sandbox-field">
          <label>Quantity Multiplier</label>
          <input type="number" id="simBakeryQty" value="2" min="1" max="10" style="width: 100px;">
        </div>
        <button class="sandbox-btn" id="btnRunSim" style="margin-top:8px;">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 3l14 9-14 9V3z"/></svg>
          Checkout Cart
        </button>
      `;
      break;

    case 'steganography':
      modalTitle.textContent = 'LSB Steganography — Pixel Bit Encoder';
      controlsDiv.innerHTML = `
        <div class="sandbox-field">
          <label>Process Mode</label>
          <select id="simStegMode">
            <option value="encode">Embed Message (Encode)</option>
            <option value="decode">Extract Message (Decode)</option>
          </select>
        </div>
        <div class="sandbox-field">
          <label>Secret Alphanumeric Message</label>
          <textarea id="simStegMsg" rows="2" placeholder="Input secret text here...">Classified_Passcode_2026</textarea>
        </div>
        <div class="sandbox-field">
          <label>Cypher Encryption Key</label>
          <input type="password" id="simStegKey" value="admin123" placeholder="Key hash...">
        </div>
        <button class="sandbox-btn" id="btnRunSim" style="margin-top:8px;">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 3l14 9-14 9V3z"/></svg>
          Run LSB Algorithm
        </button>
      `;

      // Enable/disable msg field based on select mode
      document.getElementById('simStegMode').addEventListener('change', (e) => {
        const msgField = document.getElementById('simStegMsg');
        if (e.target.value === 'decode') {
          msgField.disabled = true;
          msgField.value = '[Embedded in carrier pixels]';
        } else {
          msgField.disabled = false;
          msgField.value = 'Classified_Passcode_2026';
        }
      });
      break;

    case 'data-annotation':
      modalTitle.textContent = 'Web Annotator App — Image Bounding Box Tool';
      controlsDiv.innerHTML = `
        <div class="sandbox-field">
          <label>Target Image</label>
          <select id="simAnnotImage">
            <option value="traffic_intersection.jpg">traffic_intersection.jpg</option>
            <option value="street_view_01.jpg">street_view_01.jpg</option>
            <option value="pedestrian_crossing.jpg">pedestrian_crossing.jpg</option>
          </select>
        </div>
        <div class="sandbox-field">
          <label>Classification Label</label>
          <select id="simAnnotLabel">
            <option value="Car">Car</option>
            <option value="Person">Person</option>
            <option value="Traffic Light">Traffic Light</option>
            <option value="Road Sign">Road Sign</option>
          </select>
        </div>
        <div class="sandbox-field">
          <label>Annotation Format</label>
          <select id="simAnnotFormat">
            <option value="YOLO (.txt)">YOLO (.txt)</option>
            <option value="COCO (.json)">COCO (.json)</option>
            <option value="Pascal VOC (.xml)">Pascal VOC (.xml)</option>
          </select>
        </div>
        <button class="sandbox-btn" id="btnRunSim" style="margin-top:8px;">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 3l14 9-14 9V3z"/></svg>
          Run Annotation
        </button>
      `;
      break;

    case 'gssoc':
      modalTitle.textContent = 'GSSoC — Pull Request Submission';
      controlsDiv.innerHTML = `
        <div class="sandbox-field">
          <label>Target Repository</label>
          <select id="simGssocRepo">
            <option value="org-repo/web-frontend">org-repo/web-frontend</option>
            <option value="doc-portal/api-ref">doc-portal/api-ref</option>
            <option value="rishi04singh/Wander-AI">rishi04singh/Wander-AI</option>
          </select>
        </div>
        <div class="sandbox-field">
          <label>Issue Classification</label>
          <select id="simGssocLevel">
            <option value="Good First Issue (Low)">Good First Issue (Low)</option>
            <option value="Bug Fix (Medium)">Bug Fix (Medium)</option>
            <option value="Feature Addition (High)">Feature Addition (High)</option>
          </select>
        </div>
        <div class="sandbox-field">
          <label>Simulated Commits Count</label>
          <input type="range" id="simGssocCommits" min="1" max="5" value="2" style="width:100%;">
          <div style="display:flex; justify-content:space-between; font-size:0.6rem; color:var(--text-dim); margin-top:2px;">
            <span>1 commit</span><span>5 commits</span>
          </div>
        </div>
        <button class="sandbox-btn" id="btnRunSim" style="margin-top:8px;">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 3l14 9-14 9V3z"/></svg>
          Submit Pull Request
        </button>
      `;
      break;

    case 'ultimatehealth':
      modalTitle.textContent = 'UltimateHealth — Automated Merge Pipeline';
      controlsDiv.innerHTML = `
        <div class="sandbox-field">
          <label>Pull Request ID</label>
          <input type="text" id="simUhPr" value="#942" placeholder="e.g. #942">
        </div>
        <div class="sandbox-field">
          <label>Feature Branch</label>
          <input type="text" id="simUhBranch" value="web-ui-fix" placeholder="e.g. web-ui-fix">
        </div>
        <div class="sandbox-field">
          <label style="display:flex; align-items:center; gap:8px; text-transform:none; font-family:var(--font-body); font-size:0.8rem; color:var(--text); cursor:pointer;">
            <input type="checkbox" id="simUhReview" checked>
            Maintainer Approved Reviews
          </label>
        </div>
        <button class="sandbox-btn" id="btnRunSim" style="margin-top:8px;">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 3l14 9-14 9V3z"/></svg>
          Merge Pull Request
        </button>
      `;
      break;
  }

  // Bind execute action
  const runBtn = document.getElementById('btnRunSim');
  if (runBtn) {
    runBtn.addEventListener('click', () => {
      runSimulationLogic(key);
    });
  }

  demoModal.classList.add('open');
}

function runSimulationLogic(key) {
  const outputDiv = document.getElementById('sandboxOutput');
  if (!outputDiv) return;

  // Clear previous output and render spinner loading state
  outputDiv.innerHTML = `
    <div class="sandbox-loading">
      <div class="sandbox-spinner"></div>
      <span id="sandboxLoadMsg" style="font-size:0.7rem; font-family:var(--font-mono);">Accessing secure core...</span>
    </div>
  `;

  const messages = {
    'wander-ai': [
      'Sending params to custom route aggregator...',
      'Synthesizing regional recommendations...',
      'Modeling day-by-day mapping coordinates...',
      'Finalizing itinerary layout...'
    ],
    'car-store': [
      'Verifying dealer database connections...',
      'Checking available service bays...',
      'Calibrating booking slots...',
      'Generating service invoice details...'
    ],
    'sales-insights': [
      'Reading transaction tables...',
      'Applying custom DAX profit margin measures...',
      'Aggregating territory indexes...',
      'Extracting trend forecasting...'
    ],
    'bakery-system': [
      'Fetching breadboard stock levels...',
      'Applying local tax rates...',
      'Validating order payload hashes...',
      'Assembling digital receipt invoice...'
    ],
    'steganography': [
      'Parsing carrier image header bits...',
      'Scanning coordinate grids...',
      'Manipulating least significant pixel bits...',
      'Completing bit-plane write cycle...'
    ],
    'data-annotation': [
      'Initializing image annotation canvas...',
      'Rasterizing coordinate scales for target image...',
      'Rendering dynamic bounding-box anchors...',
      'Generating annotation payload formats...'
    ],
    'gssoc': [
      'Cloning target repository fork...',
      'Creating local issue feature branch...',
      'Staging changed files and description edits...',
      'Pushing commits to remote origin...',
      'Opening Pull Request to main upstream...'
    ],
    'ultimatehealth': [
      'Locating PR index in remote tracking list...',
      'Verifying commit author credentials...',
      'Running automated linter and unit tests...',
      'Validating code review approval status...',
      'Integrating merge commit to master...'
    ]
  };

  const loadMsgSpan = document.getElementById('sandboxLoadMsg');
  const stepMsgs = messages[key];
  let step = 0;

  // Step message ticker
  const ticker = setInterval(() => {
    if (step < stepMsgs.length) {
      if (loadMsgSpan) {
        loadMsgSpan.textContent = stepMsgs[step];
      }
      step++;
    } else {
      clearInterval(ticker);
      renderSimulationResult(key);
    }
  }, 500);
}

function renderSimulationResult(key) {
  const outputDiv = document.getElementById('sandboxOutput');
  if (!outputDiv) return;

  let html = '';

  if (key === 'wander-ai') {
    const dest = document.getElementById('simWanderDest').value;
    const days = parseInt(document.getElementById('simWanderDays').value);
    const mode = document.getElementById('simWanderMode').value;

    html += `<div style="color:var(--violet); font-weight:700; margin-bottom:8px;">★ Custom Travel Itinerary Generated!</div>`;
    html += `<div class="term-dim" style="margin-bottom:12px;">Route: <strong>${dest}</strong> | Size: <strong>${days} Days</strong> | Theme: <strong>${mode}</strong></div>`;
    
    // Create random list
    const items = {
      'Adventure': ['Mountain Trail Trekking', 'High-altitude ziplining', 'Underground cavern navigation', 'Rappelling down waterfalls', 'Coastal cliff diving'],
      'Culinary': ['Morning local market tour', 'Hands-on sushi/pastry masterclass', 'Hidden alley cocktail pub crawls', 'Michelin-starred tasting session', 'Organic winery tasting'],
      'Relaxation': ['Riverside sketching & tea house', 'Modern art museum walkthrough', 'Thermal bath & reflexology', 'Old quarter sunset walk', 'Botanical greenhouse meditation']
    }[mode];

    for (let d = 1; d <= days; d++) {
      const act1 = items[(d * 17) % items.length];
      const act2 = items[(d * 23) % items.length];
      html += `
        <div style="margin-bottom:10px; border-left:2px solid var(--coral); padding-left:10px;">
          <div style="font-family:var(--font-display); font-size:0.8rem; font-weight:600; color:var(--text);">DAY ${d} — EXPLORATION</div>
          <div style="font-size:0.75rem; margin-top:2px;">• Morning: ${act1}</div>
          <div style="font-size:0.75rem;">• Afternoon: ${act2}</div>
        </div>
      `;
    }
  } else if (key === 'car-store') {
    const model = document.getElementById('simCarModel').value;
    const service = document.getElementById('simCarService').value;
    const notes = document.getElementById('simCarNotes').value || 'None provided';
    const invoiceId = 'INV-' + Math.floor(100000 + Math.random() * 900000);
    const cost = {
      'Full Maintenance Pack': '$450.00',
      'High Voltage Battery Diagnostic': '$220.00',
      'FSD Autopilot Calibration': '$300.00',
      'Aero Alloy Tire Rotation': '$80.00'
    }[service];

    html += `<div style="color:#0f6; font-weight:700; margin-bottom:8px;">✔ Service Booking Confirmed!</div>`;
    html += `
      <div style="font-size:0.76rem; display:flex; flex-direction:column; gap:4px;">
        <div>Invoice ID: <span class="term-coral">${invoiceId}</span></div>
        <div>Model: <strong>${model}</strong></div>
        <div>Service: <strong>${service}</strong></div>
        <div>Instructions: <span class="term-dim">"${escapeHTML(notes)}"</span></div>
        <div style="margin-top:8px; border-top:1px dashed var(--border); padding-top:8px;">
          Status: <span style="color:#0f6; font-weight:600;">Reserved (bay #4)</span>
        </div>
        <div>Total Invoice: <strong style="color:var(--text);">${cost}</strong></div>
      </div>
    `;
  } else if (key === 'sales-insights') {
    const region = document.getElementById('simSalesRegion').value;
    const category = document.getElementById('simSalesCategory').value;
    const metric = document.getElementById('simSalesMetric').value;
    
    // Random numbers
    const value = (Math.random() * 25 + 5).toFixed(2);
    const trend = Math.random() > 0.35 ? '▲' : '▼';
    const trendColor = trend === '▲' ? '#0f6' : 'var(--coral)';

    html += `<div style="color:var(--violet); font-weight:700; margin-bottom:8px;">📊 Analytical Summary Report</div>`;
    html += `
      <div style="font-size:0.76rem; display:flex; flex-direction:column; gap:6px;">
        <div>Dataset Slice: <strong>${region} // ${category}</strong></div>
        <div>Calculated KPI: <span class="term-coral"><strong>${metric}</strong></span></div>
        <div style="font-size:1.1rem; font-family:var(--font-display); font-weight:700; margin:4px 0;">
          Result: <span style="color:${trendColor};">${trend} ${value}%</span>
        </div>
        <div style="background:rgba(255,255,255,0.02); padding:8px; border-radius:4px; border:1px solid var(--border);">
          <span style="font-weight:600; color:var(--text);">Recommendation:</span>
          <span class="term-dim">Target marketing spend on ${category} within ${region} to capture seasonal trend spikes.</span>
        </div>
      </div>
    `;
  } else if (key === 'bakery-system') {
    const qty = parseInt(document.getElementById('simBakeryQty').value) || 1;
    const checkedCheckboxes = document.querySelectorAll('.simBakeryItem:checked');
    
    if (checkedCheckboxes.length === 0) {
      html += `<div style="color:var(--coral); font-weight:700;">⚠ Cart is empty!</div>`;
      html += `<div class="term-dim" style="margin-top:6px;">Please select at least one bakery item to checkout.</div>`;
    } else {
      let subtotal = 0;
      let itemsListHTML = '';
      
      checkedCheckboxes.forEach(cb => {
        const price = parseFloat(cb.getAttribute('data-price'));
        const name = cb.value;
        const lineTotal = price * qty;
        subtotal += lineTotal;
        itemsListHTML += `<div>• ${qty}x ${name} ($${price.toFixed(2)}/ea) = $${lineTotal.toFixed(2)}</div>`;
      });
      
      const tax = subtotal * 0.08;
      const total = subtotal + tax;

      html += `<div style="color:#0f6; font-weight:700; margin-bottom:8px;">🎉 Checkout Completed Successfully!</div>`;
      html += `
        <div style="font-size:0.76rem; display:flex; flex-direction:column; gap:4px;">
          <div style="margin-bottom:6px;">${itemsListHTML}</div>
          <div style="border-top:1px dashed var(--border); padding-top:6px;">
            Subtotal: <strong>$${subtotal.toFixed(2)}</strong>
          </div>
          <div>Sales Tax (8%): <strong>$${tax.toFixed(2)}</strong></div>
          <div style="font-size:0.85rem; color:#0f6; font-weight:700; margin-top:2px;">
            Grand Total: $${total.toFixed(2)}
          </div>
        </div>
      `;

      // Shoot checkout confetti!
      triggerSandboxConfetti();
    }
  } else if (key === 'steganography') {
    const mode = document.getElementById('simStegMode').value;
    const msg = document.getElementById('simStegMsg').value;
    const keyVal = document.getElementById('simStegKey').value;

    if (!keyVal) {
      html += `<div style="color:var(--coral); font-weight:700;">⚠ Error: Encryption Key Missing!</div>`;
      html += `<div class="term-dim" style="margin-top:6px;">A cypher key hash is mandatory to map LSB carrier channels.</div>`;
    } else {
      if (mode === 'encode') {
        const bits = msg.length * 8;
        html += `<div style="color:#0f6; font-weight:700; margin-bottom:8px;">✔ Pixel Mapping Complete</div>`;
        html += `
          <div style="font-size:0.76rem; display:flex; flex-direction:column; gap:4px;">
            <div>Original size: <span class="term-dim">800x600 PNG</span></div>
            <div>Secret Message: <strong>"${escapeHTML(msg)}"</strong></div>
            <div>Encrypted bits: <strong>${bits} bits</strong> encoded</div>
            <div>Cypher Key Hash: <span class="term-dim" style="word-break:break-all;">${sha1_hash(keyVal)}</span></div>
            <div style="margin-top:6px; color:#0f6;">
              Output File: <span style="text-decoration:underline;">carrier_stego.png</span> exported.
            </div>
          </div>
        `;
      } else {
        html += `<div style="color:#0f6; font-weight:700; margin-bottom:8px;">✔ Decryption Successful</div>`;
        html += `
          <div style="font-size:0.76rem; display:flex; flex-direction:column; gap:4px;">
            <div>Carrier Target: <span class="term-dim">carrier_stego.png</span></div>
            <div>Analyzed Bits: <span class="term-dim">192 bits matched LSB signature</span></div>
            <div>Mapped Key: <strong>"${escapeHTML(keyVal)}"</strong></div>
            <div style="margin-top:8px; padding:8px; background:rgba(0, 255, 102, 0.05); border:1px solid rgba(0, 255, 102, 0.2); border-radius:4px;">
              Decrypted Alphanumeric String:<br>
              <strong style="font-size:0.85rem; color:#0f6;">Classified_Passcode_2026</strong>
            </div>
          </div>
        `;
      }
    }
  } else if (key === 'data-annotation') {
    const imgName = document.getElementById('simAnnotImage').value;
    const label = document.getElementById('simAnnotLabel').value;
    const format = document.getElementById('simAnnotFormat').value;

    // Generate coordinate strings based on label
    const coords = {
      'Car': '[x=142, y=85, w=64, h=120]',
      'Person': '[x=310, y=190, w=40, h=95]',
      'Traffic Light': '[x=450, y=72, w=22, h=55]',
      'Road Sign': '[x=78, y=110, w=35, h=35]'
    }[label];

    // YOLO format outputs
    const classes = { 'Car': 0, 'Person': 1, 'Traffic Light': 2, 'Road Sign': 3 };
    const yoloText = `${classes[label]} ${(Math.random() * 0.4 + 0.1).toFixed(3)} ${(Math.random() * 0.4 + 0.1).toFixed(3)} ${(Math.random() * 0.2 + 0.05).toFixed(3)} ${(Math.random() * 0.2 + 0.05).toFixed(3)}`;

    html += `<div style="color:var(--violet); font-weight:700; margin-bottom:8px;">✔ Image Annotated Successfully!</div>`;
    html += `
      <div style="font-size:0.76rem; display:flex; flex-direction:column; gap:4px;">
        <div>Target File: <span class="term-coral">${imgName}</span></div>
        <div>Placed Label: <strong>${label}</strong></div>
        <div>Coordinates: <span class="term-dim">${coords}</span></div>
        <div style="margin-top:6px; border-top:1px dashed var(--border); padding-top:6px;">
          File Format: <strong style="color:var(--text);">${format}</strong>
        </div>
        <div style="background:rgba(255,255,255,0.02); padding:8px; border-radius:4px; border:1px solid var(--border); margin-top:4px;">
          <span style="font-weight:600; color:var(--text);">Raw Export Snippet:</span><br>
          <code style="font-family:var(--font-mono); font-size:0.68rem; color:#0f6;">${escapeHTML(yoloText)}</code>
        </div>
      </div>
    `;
    triggerSandboxConfetti();
  } else if (key === 'gssoc') {
    const repo = document.getElementById('simGssocRepo').value;
    const level = document.getElementById('simGssocLevel').value;
    const commits = document.getElementById('simGssocCommits').value;
    const prNumber = Math.floor(100 + Math.random() * 900);

    html += `<div style="color:var(--violet); font-weight:700; margin-bottom:8px;">🚀 GSSoC Pull Request Submitted!</div>`;
    html += `
      <div style="font-size:0.76rem; display:flex; flex-direction:column; gap:4px;">
        <div>Repository: <span class="term-coral">${repo}</span></div>
        <div>Issue Difficulty: <strong>${level}</strong></div>
        <div>Created Commits: <strong>${commits} commit(s)</strong></div>
        <div style="margin-top:6px; border-top:1px dashed var(--border); padding-top:6px;">
          PR Status: <span style="color:#0f6; font-weight:600;">PR #${prNumber} Open (Awaiting Review)</span>
        </div>
        <div class="term-dim" style="margin-top:4px;">
          • Commit hash: 0x${Math.floor(100000 + Math.random() * 900000).toString(16)}ef74<br>
          • Automated CI/CD checks: <span style="color:#0f6;">✔ Passed</span>
        </div>
      </div>
    `;
    triggerSandboxConfetti();
  } else if (key === 'ultimatehealth') {
    const pr = document.getElementById('simUhPr').value || '#942';
    const branch = document.getElementById('simUhBranch').value || 'web-ui-fix';
    const approved = document.getElementById('simUhReview').checked;

    if (!approved) {
      html += `<div style="color:var(--coral); font-weight:700;">⚠ PR Merge Blocked!</div>`;
      html += `<div class="term-dim" style="margin-top:6px;">Pull request ${pr} requires approval from repository maintainers before merge pipeline can execute.</div>`;
    } else {
      html += `<div style="color:#0f6; font-weight:700; margin-bottom:8px;">✔ Pull Request Merged!</div>`;
      html += `
        <div style="font-size:0.76rem; display:flex; flex-direction:column; gap:4px;">
          <div>Repository: <span class="term-dim">UltimateHealth / web-app</span></div>
          <div>Merged PR: <strong>${pr}</strong></div>
          <div>Source Branch: <strong>${branch}</strong></div>
          <div style="margin-top:6px; border-top:1px dashed var(--border); padding-top:6px; color:#0f6;">
            Status: <strong>Merged into 'web' branch (Commit: 9d8fb2a)</strong>
          </div>
          <div class="term-dim" style="margin-top:2px;">
            Deploy trigger: Production bundle optimized (+1.2MB gzipped, 0 errors).
          </div>
        </div>
      `;
      triggerSandboxConfetti();
    }
  }

  outputDiv.innerHTML = html;
}

// Simple deterministic hash for UI display
function sha1_hash(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return '0x' + Math.abs(hash).toString(16).toUpperCase() + 'f928c04b5a7a';
}

function triggerSandboxConfetti() {
  const canvas = document.createElement('canvas');
  canvas.style.position = 'fixed';
  canvas.style.top = '0';
  canvas.style.left = '0';
  canvas.style.width = '100vw';
  canvas.style.height = '100vh';
  canvas.style.pointerEvents = 'none';
  canvas.style.zIndex = '99999';
  document.body.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  const w = canvas.width = window.innerWidth;
  const h = canvas.height = window.innerHeight;

  const colors = ['#a855f7', '#ff6b6b', '#f59e0b', '#00f0ff', '#00ff66'];
  const particles = [];

  for (let i = 0; i < 80; i++) {
    particles.push({
      x: w / 2 + (Math.random() - 0.5) * 100,
      y: h / 2 + (Math.random() - 0.5) * 50,
      vx: (Math.random() - 0.5) * 12,
      vy: (Math.random() - 0.5) * 12 - 5,
      r: Math.random() * 4 + 3,
      color: colors[Math.floor(Math.random() * colors.length)],
      opacity: 1
    });
  }

  let animationFrame;
  function updateConfetti() {
    ctx.clearRect(0, 0, w, h);
    
    let active = false;
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.2; // gravity
      p.vx *= 0.98; // air resistance
      p.opacity -= 0.015;

      if (p.opacity > 0) {
        active = true;
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.opacity;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    });

    if (active) {
      animationFrame = requestAnimationFrame(updateConfetti);
    } else {
      document.body.removeChild(canvas);
      cancelAnimationFrame(animationFrame);
    }
  }

  ctx.globalAlpha = 1;
  updateConfetti();
}

/* ==========================================================================
   6. FLOATING AI ASSISTANT CHATBOT
   ========================================================================== */
function initChatbot() {
  const chatbotToggle = document.getElementById('chatbotToggle');
  const chatbotWindow = document.getElementById('chatbotWindow');
  const chatbotClose = document.getElementById('chatbotClose');
  const chatbotInput = document.getElementById('chatbotInput');
  const chatbotSendBtn = document.getElementById('chatbotSendBtn');
  const chatbotBody = document.getElementById('chatbotBody');
  const suggestionsBox = document.getElementById('chatbotSuggestions');
  const chatbotBadge = document.getElementById('chatbotBadge');

  if (!chatbotToggle || !chatbotWindow) return;

  // Toggle open
  chatbotToggle.addEventListener('click', () => {
    chatbotWindow.classList.toggle('open');
    if (chatbotBadge) chatbotBadge.style.display = 'none'; // Clear notification badge
    if (chatbotWindow.classList.contains('open')) {
      chatbotInput.focus();
      // Scroll to bottom
      chatbotBody.scrollTop = chatbotBody.scrollHeight;
    }
  });

  // Close chatbot
  if (chatbotClose) {
    chatbotClose.addEventListener('click', () => {
      chatbotWindow.classList.remove('open');
    });
  }

  // Handle Enter key in input
  if (chatbotInput) {
    chatbotInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        submitUserMsg();
      }
    });
  }

  // Handle Send Button click
  if (chatbotSendBtn) {
    chatbotSendBtn.addEventListener('click', submitUserMsg);
  }

  // Handle suggestion chips
  if (suggestionsBox) {
    suggestionsBox.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        const text = btn.textContent.trim();
        appendMessage(text, 'user');
        respondToMsg(text);
      });
    });
  }

  function submitUserMsg() {
    const text = chatbotInput.value.trim();
    if (!text) return;
    appendMessage(text, 'user');
    chatbotInput.value = '';
    respondToMsg(text);
  }

  function appendMessage(text, sender) {
    const msg = document.createElement('div');
    msg.className = `chat-msg chat-msg--${sender}`;
    msg.textContent = text;
    chatbotBody.appendChild(msg);
    chatbotBody.scrollTop = chatbotBody.scrollHeight;
  }

  function respondToMsg(text) {
    // Show bot typing simulation
    const typingMsg = document.createElement('div');
    typingMsg.className = 'chat-msg chat-msg--bot';
    typingMsg.innerHTML = '<span class="term-dim">Thinking...</span>';
    chatbotBody.appendChild(typingMsg);
    chatbotBody.scrollTop = chatbotBody.scrollHeight;

    const cleanText = text.toLowerCase();

    // Responses dataset
    let reply = "I'm a local AI assistant representing Rishi Singh. Feel free to ask about his skills, projects, work, or credentials!";

    if (cleanText.includes('skills') || cleanText.includes('languages') || cleanText.includes('frameworks')) {
      reply = "Rishi is skilled in Python, SQL, Java, C, HTML/CSS/JS. He works with Django, FastAPI, Flask, Pandas, NumPy, Matplotlib, and Power BI for data visualization.";
    } else if (cleanText.includes('contact') || cleanText.includes('email') || cleanText.includes('phone') || cleanText.includes('linkedin')) {
      reply = "You can reach Rishi via email at rishi2004singhrs@gmail.com or call him at +91-8887728229. You can also view his LinkedIn at linkedin.com/in/rishi-singh-89649a316.";
    } else if (cleanText.includes('project') || cleanText.includes('built') || cleanText.includes('portfolio')) {
      reply = "Rishi has built 5 major projects: Wander AI (Next.js travel planner), Car Store Garage (Django CRUD database), Sales Insights (Power BI DAX dashboard), Steganography LSB tool, and Bakery Management System. Click 'Simulate Demo' on any card to try them!";
    } else if (cleanText.includes('resume') || cleanText.includes('cv') || cleanText.includes('download')) {
      reply = "You can download Rishi's resume by clicking the 'Download Resume' or 'Resume' button in the header/hero sections of the page.";
    } else if (cleanText.includes('education') || cleanText.includes('college') || cleanText.includes('b.tech')) {
      reply = "Rishi is pursuing B.Tech in Computer Science and Engineering with a specialization in Data Science (expected graduation 2027) at SRMCEM (AKTU).";
    } else if (cleanText.includes('experience') || cleanText.includes('job') || cleanText.includes('internship')) {
      reply = "Rishi has completed multiple internship roles in graphic design, social media analytics, and web technologies. He's also an active open-source contributor in GirlScript Summer of Code (GSSoC 2026).";
    } else if (cleanText.includes('gssoc') || cleanText.includes('girlscript') || cleanText.includes('open source')) {
      reply = "Rishi is a contributor in GSSoC 2026. He submits PRs improving Python logic, API routes, and documentation across multiple open-source repositories.";
    } else if (cleanText.includes('django') || cleanText.includes('python')) {
      reply = "Python is Rishi's primary language. He utilizes Django and FastAPI for structuring REST API logic, relational mapping, and user sessions.";
    } else if (cleanText.includes('data science') || cleanText.includes('analysis') || cleanText.includes('ml')) {
      reply = "Rishi specializes in CSE (Data Science). He is skilled in building regression/classification models, cleaning datasets using Pandas, and building business metric dashboards in Power BI.";
    }

    setTimeout(() => {
      typingMsg.remove();
      appendMessage(reply, 'bot');
    }, 600);
  }
}
