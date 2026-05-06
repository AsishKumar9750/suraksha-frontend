// Set current year
document.getElementById('year').textContent = new Date().getFullYear();

// Mock detection data
const mockDetections = [
  { time: 2.5, type: 'Person Detected', confidence: 98, icon: '👤' },
  { time: 5.2, type: 'Abnormal Behavior', confidence: 92, icon: '⚠️' },
  { time: 8.7, type: 'Vehicle Detected', confidence: 95, icon: '🚗' },
  { time: 12.3, type: 'Loitering Alert', confidence: 87, icon: '⏱️' },
  { time: 15.8, type: 'Unattended Package', confidence: 85, icon: '📦' },
];

let uploadedFile = null;
let analysisInProgress = false;

// DOM Elements
const uploadArea = document.getElementById('uploadArea');
const uploadBtn = document.getElementById('uploadBtn');
const videoInput = document.getElementById('videoInput');
const analysisSection = document.getElementById('analysisSection');
const videoPlayer = document.getElementById('videoPlayer');
const detectionsList = document.getElementById('detectionsList');
const summaryStats = document.getElementById('summaryStats');
const timelineContent = document.getElementById('timelineContent');
const progressFill = document.getElementById('progressFill');
const progressText = document.getElementById('progressText');
const downloadBtn = document.getElementById('downloadBtn');
const resetBtn = document.getElementById('resetBtn');

// Upload Button Click
uploadBtn.addEventListener('click', () => {
  videoInput.click();
});

// File Input Change
videoInput.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (file && file.type.startsWith('video/')) {
    uploadedFile = file;
    startAnalysis(file);
  } else {
    alert('Please select a valid video file');
  }
});

// Drag and Drop
uploadArea.addEventListener('dragover', (e) => {
  e.preventDefault();
  uploadArea.classList.add('dragover');
});

uploadArea.addEventListener('dragleave', () => {
  uploadArea.classList.remove('dragover');
});

uploadArea.addEventListener('drop', (e) => {
  e.preventDefault();
  uploadArea.classList.remove('dragover');
  
  const files = e.dataTransfer.files;
  if (files.length > 0) {
    const file = files[0];
    if (file.type.startsWith('video/')) {
      uploadedFile = file;
      videoInput.files = files;
      startAnalysis(file);
    } else {
      alert('Please drop a valid video file');
    }
  }
});

// Start Analysis
function startAnalysis(file) {
  // Show video preview
  const reader = new FileReader();
  reader.onload = (e) => {
    videoPlayer.src = e.target.result;
  };
  reader.readAsDataURL(file);
  
  // Hide upload section and show analysis
  uploadArea.style.opacity = '0.5';
  uploadArea.style.pointerEvents = 'none';
  analysisSection.style.display = 'block';
  
  // Reset progress
  progressFill.style.width = '0%';
  progressText.textContent = '0%';
  detectionsList.innerHTML = '';
  timelineContent.innerHTML = '';
  summaryStats.innerHTML = '';
  
  // Start simulated analysis
  analysisInProgress = true;
  simulateAnalysis();
}

// Simulate Analysis
function simulateAnalysis() {
  let progress = 0;
  let detectionIndex = 0;
  
  const analysisInterval = setInterval(() => {
    progress += Math.random() * 20 + 5;
    
    if (progress >= 100) {
      progress = 100;
      clearInterval(analysisInterval);
      progressFill.style.width = '100%';
      progressText.textContent = '100%';
      analysisInProgress = false;
      showFinalResults();
      return;
    }
    
    progressFill.style.width = progress + '%';
    progressText.textContent = Math.floor(progress) + '%';
    
    // Add detections as progress advances
    if (detectionIndex < mockDetections.length && progress > (detectionIndex + 1) * 15) {
      addDetection(mockDetections[detectionIndex]);
      addTimelineEvent(mockDetections[detectionIndex]);
      detectionIndex++;
    }
  }, 500);
}

// Add Detection to List
function addDetection(detection) {
  const detectionEl = document.createElement('div');
  detectionEl.className = 'detection-item';
  detectionEl.innerHTML = `
    <div class="detection-time">${detection.icon} ${detection.time.toFixed(1)}s</div>
    <div class="detection-type">${detection.type}</div>
    <div class="detection-confidence">
      <div class="confidence-bar">
        <div class="confidence-fill" style="width: ${detection.confidence}%"></div>
      </div>
      <span class="confidence-text">${detection.confidence}%</span>
    </div>
  `;
  detectionsList.appendChild(detectionEl);
  detectionsList.scrollTop = detectionsList.scrollHeight;
}

// Add Timeline Event
function addTimelineEvent(detection) {
  const timelineEl = document.createElement('div');
  timelineEl.className = 'timeline-item';
  timelineEl.innerHTML = `
    <div class="timeline-dot"></div>
    <span class="timeline-time">${detection.time.toFixed(1)}s</span>
    <span class="timeline-event">${detection.type}</span>
  `;
  timelineContent.appendChild(timelineEl);
  timelineContent.scrollTop = timelineContent.scrollHeight;
}

// Show Final Results
function showFinalResults() {
  // Calculate summary stats
  const totalDetections = mockDetections.length;
  const avgConfidence = Math.round(
    mockDetections.reduce((sum, d) => sum + d.confidence, 0) / totalDetections
  );
  const riskLevel = avgConfidence > 90 ? 'High' : avgConfidence > 75 ? 'Medium' : 'Low';
  
  // Display summary stats
  summaryStats.innerHTML = `
    <div class="stat-box">
      <div class="stat-value">${totalDetections}</div>
      <div class="stat-name">Total Detections</div>
    </div>
    <div class="stat-box">
      <div class="stat-value">${avgConfidence}%</div>
      <div class="stat-name">Avg Confidence</div>
    </div>
    <div class="stat-box">
      <div class="stat-value">${riskLevel}</div>
      <div class="stat-name">Risk Level</div>
    </div>
    <div class="stat-box">
      <div class="stat-value">${mockDetections[mockDetections.length - 1].time.toFixed(1)}s</div>
      <div class="stat-name">Analysis Duration</div>
    </div>
  `;
  
  console.log('[v0] Analysis complete. Total detections:', totalDetections);
}

// Download Report
downloadBtn.addEventListener('click', () => {
  const reportData = {
    fileName: uploadedFile.name,
    timestamp: new Date().toISOString(),
    totalDetections: mockDetections.length,
    averageConfidence: Math.round(
      mockDetections.reduce((sum, d) => sum + d.confidence, 0) / mockDetections.length
    ),
    detections: mockDetections.map(d => ({
      time: d.time.toFixed(2),
      type: d.type,
      confidence: d.confidence
    }))
  };
  
  const dataStr = JSON.stringify(reportData, null, 2);
  const dataBlob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(dataBlob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `security-report-${Date.now()}.json`;
  link.click();
  URL.revokeObjectURL(url);
  
  console.log('[v0] Report downloaded');
});

// Reset Button
resetBtn.addEventListener('click', () => {
  uploadedFile = null;
  videoInput.value = '';
  analysisSection.style.display = 'none';
  uploadArea.style.opacity = '1';
  uploadArea.style.pointerEvents = 'auto';
  videoPlayer.src = '';
  
  console.log('[v0] Analysis reset');
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href !== '#' && document.querySelector(href)) {
      e.preventDefault();
      document.querySelector(href).scrollIntoView({
        behavior: 'smooth'
      });
    }
  });
});
