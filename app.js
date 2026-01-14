// ============================================
// OAKLAND CAMERA WATCH - Main Application
// Live HLS Video Streaming + YOLO Detection
// ============================================

class OaklandCameraWatch {
  constructor() {
    this.map = null;
    this.markers = {};
    this.selectedCamera = null;
    this.currentRegion = 'oakland';
    this.cameras = REGIONS.oakland.cameras;
    this.hlsInstances = {};
    this.currentFilter = 'all';
    
    // Bandwidth Tracking
    this.bandwidthStats = {
      totalBytes: 0,
      lastBytes: 0,
      currentRate: 0,
      lastUpdate: Date.now(),
      regionStats: {}
    };
    this.bandwidthInterval = null;
    
    // YOLO Detection
    this.yoloSocket = null;
    this.yoloConnected = false;
    this.detectionEnabled = false;
    this.detectionInterval = null;
    this.activeDetectionCamera = null;
    this.detectionOverlays = {};
    
    this.init();
  }
  
  init() {
    this.initMap();
    this.renderCameras();
    this.setupEventListeners();
    this.startTimeUpdater();
    this.updateActiveCount();
    this.updateRegionCounts();
    this.initYoloConnection();
    this.startBandwidthMonitor();
  }
  
  // ============================================
  // YOLO DETECTION - WebSocket Connection
  // ============================================
  initYoloConnection() {
    const statusEl = document.getElementById('yolo-status');
    
    try {
      this.yoloSocket = new WebSocket('ws://localhost:8765');
      
      this.yoloSocket.onopen = () => {
        console.log('🚗 YOLO server connected');
        this.yoloConnected = true;
        if (statusEl) {
          statusEl.classList.add('connected');
          statusEl.querySelector('.yolo-status-text').textContent = 'YOLO Ready';
        }
        
        // Send ping to get device info
        this.yoloSocket.send(JSON.stringify({ type: 'ping' }));
      };
      
      this.yoloSocket.onmessage = (event) => {
        const data = JSON.parse(event.data);
        
        if (data.type === 'pong') {
          console.log(`🖥️ YOLO Device: ${data.device}, Model: ${data.model}`);
          if (statusEl) {
            statusEl.querySelector('.yolo-status-text').textContent = `YOLO (${data.device.toUpperCase()})`;
          }
        } else if (data.type === 'detection_result') {
          this.handleDetectionResult(data);
        }
      };
      
      this.yoloSocket.onclose = () => {
        console.log('🔌 YOLO server disconnected');
        this.yoloConnected = false;
        if (statusEl) {
          statusEl.classList.remove('connected');
          statusEl.querySelector('.yolo-status-text').textContent = 'YOLO Offline';
        }
        
        // Try to reconnect after 5 seconds
        setTimeout(() => this.initYoloConnection(), 5000);
      };
      
      this.yoloSocket.onerror = (error) => {
        console.log('⚠️ YOLO connection error - server may not be running');
      };
      
    } catch (error) {
      console.log('⚠️ Could not connect to YOLO server');
    }
  }
  
  toggleDetection(cameraId) {
    if (!this.yoloConnected) {
      alert('YOLO server not connected. Start it with:\npython3 yolo_server.py');
      return;
    }
    
    const camera = this.cameras.find(c => c.id === cameraId);
    if (!camera) return;
    
    // If already detecting on this camera, stop it
    if (this.activeDetectionCamera === cameraId) {
      this.stopDetection();
      return;
    }
    
    // Stop any existing detection
    if (this.activeDetectionCamera) {
      this.stopDetection();
    }
    
    // Start detection on this camera
    this.activeDetectionCamera = cameraId;
    this.detectionEnabled = true;
    
    // Update UI
    const card = document.getElementById(`camera-${cameraId}`);
    if (card) {
      card.classList.add('detecting');
      const detectBtn = card.querySelector('.detect-btn');
      if (detectBtn) {
        detectBtn.classList.add('active');
        detectBtn.title = 'Stop Detection';
      }
    }
    
    // Create detection overlay canvas if needed
    this.createDetectionOverlay(cameraId);
    
    // Start sending frames for detection
    this.startDetectionLoop(cameraId);
    
    console.log(`🎯 Started detection on ${camera.name}`);
  }
  
  stopDetection() {
    if (this.detectionInterval) {
      clearInterval(this.detectionInterval);
      this.detectionInterval = null;
    }
    
    // Clear overlay
    if (this.activeDetectionCamera && this.detectionOverlays[this.activeDetectionCamera]) {
      const ctx = this.detectionOverlays[this.activeDetectionCamera].getContext('2d');
      ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    }
    
    // Update UI
    if (this.activeDetectionCamera) {
      const card = document.getElementById(`camera-${this.activeDetectionCamera}`);
      if (card) {
        card.classList.remove('detecting');
        const detectBtn = card.querySelector('.detect-btn');
        if (detectBtn) {
          detectBtn.classList.remove('active');
          detectBtn.title = 'Detect Vehicles (YOLO)';
        }
        
        // Hide stats
        const statsEl = card.querySelector('.detection-stats');
        if (statsEl) statsEl.style.display = 'none';
      }
    }
    
    this.activeDetectionCamera = null;
    this.detectionEnabled = false;
    
    console.log('🛑 Detection stopped');
  }
  
  createDetectionOverlay(cameraId) {
    const container = document.querySelector(`#camera-${cameraId} .camera-video-container`);
    const video = document.getElementById(`video-${cameraId}`);
    
    if (!container || !video) return;
    
    // Check if overlay already exists
    let canvas = container.querySelector('.detection-overlay');
    if (!canvas) {
      canvas = document.createElement('canvas');
      canvas.className = 'detection-overlay';
      container.appendChild(canvas);
    }
    
    // Set canvas size to match video
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 360;
    
    this.detectionOverlays[cameraId] = canvas;
  }
  
  startDetectionLoop(cameraId) {
    const video = document.getElementById(`video-${cameraId}`);
    if (!video) return;
    
    // Capture and send frames every 200ms (5 FPS detection)
    this.detectionInterval = setInterval(() => {
      if (!this.detectionEnabled || !this.yoloConnected) return;
      
      this.captureAndSendFrame(cameraId, video);
    }, 200);
  }
  
  captureAndSendFrame(cameraId, video) {
    if (video.readyState < 2) return; // Video not ready
    
    // Create offscreen canvas for capture
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 360;
    
    const ctx = canvas.getContext('2d');
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    
    // Convert to base64
    const imageData = canvas.toDataURL('image/jpeg', 0.8);
    
    // Send to YOLO server
    if (this.yoloSocket && this.yoloSocket.readyState === WebSocket.OPEN) {
      this.yoloSocket.send(JSON.stringify({
        type: 'detect',
        camera_id: cameraId,
        image: imageData
      }));
    }
  }
  
  handleDetectionResult(data) {
    const { camera_id, detections, count, inference_ms, device } = data;
    
    if (camera_id !== this.activeDetectionCamera) return;
    
    // Update detection overlay
    this.drawDetections(camera_id, detections);
    
    // Update stats display
    this.updateDetectionStats(camera_id, count, inference_ms, device);
  }
  
  drawDetections(cameraId, detections) {
    const canvas = this.detectionOverlays[cameraId];
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const video = document.getElementById(`video-${cameraId}`);
    
    // Update canvas size if needed
    if (video && (canvas.width !== video.videoWidth || canvas.height !== video.videoHeight)) {
      canvas.width = video.videoWidth || 640;
      canvas.height = video.videoHeight || 360;
    }
    
    // Clear previous drawings
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw each detection
    detections.forEach((det, index) => {
      const { bbox, class: cls, confidence } = det;
      
      // Convert normalized coords to pixel coords
      const x = bbox.x * canvas.width;
      const y = bbox.y * canvas.height;
      const w = bbox.width * canvas.width;
      const h = bbox.height * canvas.height;
      
      // Color based on class
      const colors = {
        car: '#00ff9d',
        truck: '#ff6b35',
        bus: '#00d4ff',
        motorcycle: '#ffcc00'
      };
      const color = colors[cls] || '#00ff9d';
      
      // Draw bounding box
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.strokeRect(x, y, w, h);
      
      // Draw label background
      const label = `${cls} ${Math.round(confidence * 100)}%`;
      ctx.font = 'bold 12px JetBrains Mono, monospace';
      const textMetrics = ctx.measureText(label);
      const labelHeight = 18;
      
      ctx.fillStyle = color;
      ctx.fillRect(x, y - labelHeight, textMetrics.width + 8, labelHeight);
      
      // Draw label text
      ctx.fillStyle = '#000';
      ctx.fillText(label, x + 4, y - 5);
      
      // Draw tracking ID (index as temp ID)
      ctx.fillStyle = color;
      ctx.font = 'bold 10px JetBrains Mono, monospace';
      ctx.fillText(`#${index + 1}`, x + w - 20, y + 14);
    });
  }
  
  updateDetectionStats(cameraId, count, inferenceMs, device) {
    const card = document.getElementById(`camera-${cameraId}`);
    if (!card) return;
    
    let statsEl = card.querySelector('.detection-stats');
    if (!statsEl) {
      statsEl = document.createElement('div');
      statsEl.className = 'detection-stats';
      card.querySelector('.camera-video-container').appendChild(statsEl);
    }
    
    statsEl.innerHTML = `
      <span class="stat-item">🚗 ${count} vehicles</span>
      <span class="stat-item">⚡ ${inferenceMs}ms</span>
      <span class="stat-item gpu">${device.toUpperCase()}</span>
    `;
    statsEl.style.display = 'flex';
  }
  
  // ============================================
  // MAP INITIALIZATION
  // ============================================
  initMap() {
    this.map = L.map('map', {
      center: [OAKLAND_CENTER.lat, OAKLAND_CENTER.lng],
      zoom: DEFAULT_ZOOM,
      zoomControl: true,
      attributionControl: true,
      preferCanvas: true,
      fadeAnimation: true,
      zoomAnimation: true,
      markerZoomAnimation: true,
      worldCopyJump: false,
      maxBoundsViscosity: 1.0
    });
    
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
      subdomains: 'abcd',
      maxZoom: 19,
      updateWhenIdle: true,
      updateWhenZooming: false,
      keepBuffer: 4,
      className: 'map-tiles'
    }).addTo(this.map);
    
    this.addCameraMarkers();
    this.fitMapToCameras();
    
    setTimeout(() => {
      this.map.invalidateSize({ animate: false, pan: false });
    }, 100);
  }
  
  addCameraMarkers() {
    this.cameras.forEach(camera => {
      const markerIcon = L.divIcon({
        className: `camera-marker ${camera.type}`,
        iconSize: [28, 28],
        iconAnchor: [14, 14],
        popupAnchor: [0, -14]
      });
      
      const marker = L.marker([camera.lat, camera.lng], { icon: markerIcon })
        .addTo(this.map);
      
      const popupContent = this.createPopupContent(camera);
      marker.bindPopup(popupContent, {
        maxWidth: 300,
        className: 'camera-popup'
      });
      
      marker.on('click', () => {
        this.selectCamera(camera.id);
      });
      
      this.markers[camera.id] = marker;
    });
  }
  
  createPopupContent(camera) {
    return `
      <div class="popup-content">
        <h4>${camera.name}</h4>
        <p>${camera.description}</p>
        <p>Type: ${camera.type.charAt(0).toUpperCase() + camera.type.slice(1)}</p>
        <img src="${camera.posterUrl}" alt="${camera.name}" style="width:100%;border-radius:4px;margin-top:8px;">
      </div>
    `;
  }
  
  fitMapToCameras() {
    if (this.cameras.length > 0) {
      const bounds = L.latLngBounds(
        this.cameras.map(cam => [cam.lat, cam.lng])
      );
      this.map.fitBounds(bounds, { padding: [30, 30] });
    }
  }
  
  centerOnOakland() {
    const region = REGIONS[this.currentRegion];
    this.map.setView([region.center.lat, region.center.lng], region.zoom, {
      animate: true,
      duration: 0.5
    });
  }
  
  // ============================================
  // CAMERA GRID RENDERING
  // ============================================
  renderCameras(filter = 'all') {
    // Destroy existing HLS instances
    this.destroyAllHls();
    
    const grid = document.getElementById('camera-grid');
    const filteredCameras = filter === 'all' 
      ? this.cameras 
      : this.cameras.filter(cam => cam.type === filter);
    
    grid.innerHTML = filteredCameras.map(camera => this.createCameraCard(camera)).join('');
    
    // Initialize streams/embeds for visible cameras
    filteredCameras.forEach(camera => {
      const embedType = camera.embedType || 'hls';
      
      // Only init HLS for HLS cameras
      if (embedType === 'hls') {
        this.initHlsStream(camera);
      }
      
      const card = document.getElementById(`camera-${camera.id}`);
      if (card) {
        // Handle external link cameras
        if (embedType === 'external') {
          const placeholder = card.querySelector('.external-camera-placeholder');
          if (placeholder) {
            placeholder.addEventListener('click', (e) => {
              e.stopPropagation();
              this.openExternalCamera(camera);
            });
          }
        }
        
        // YouTube Live - click to extract and play HLS stream
        if (embedType === 'ytlive') {
          const ytliveContainer = card.querySelector('.ytlive-camera-container');
          if (ytliveContainer) {
            ytliveContainer.addEventListener('click', (e) => {
              e.stopPropagation();
              this.loadYouTubeLiveStream(camera);
            });
          }
        }
        
        card.addEventListener('click', (e) => {
          if (!e.target.closest('.camera-expand-btn') && 
              !e.target.closest('.camera-controls') &&
              !e.target.closest('.external-camera-placeholder') &&
              !e.target.closest('.ytlive-camera-container')) {
            this.selectCamera(camera.id);
          }
        });
        
        const expandBtn = card.querySelector('.camera-expand-btn');
        if (expandBtn) {
          expandBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.openModal(camera);
          });
        }
        
        // Detection button (only for HLS)
        const detectBtn = card.querySelector('.detect-btn');
        if (detectBtn) {
          detectBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.toggleDetection(camera.id);
          });
        }
      }
    });
  }
  
  openExternalCamera(camera) {
    // Open external URL in default browser
    if (typeof require !== 'undefined') {
      const { shell } = require('electron');
      shell.openExternal(camera.externalUrl);
    } else {
      window.open(camera.externalUrl, '_blank');
    }
  }
  
  // Load YouTube Live stream by extracting HLS URL with yt-dlp
  async loadYouTubeLiveStream(camera) {
    const container = document.getElementById(`ytlive-container-${camera.id}`);
    const playOverlay = document.getElementById(`ytlive-play-${camera.id}`);
    const loading = document.getElementById(`ytlive-loading-${camera.id}`);
    const video = document.getElementById(`ytlive-video-${camera.id}`);
    const status = document.getElementById(`status-${camera.id}`);
    
    if (!container || !video) return;
    
    // Check if already loaded
    if (video.style.display !== 'none') return;
    
    // Show loading state
    if (playOverlay) playOverlay.style.display = 'none';
    if (loading) loading.style.display = 'flex';
    if (status) status.textContent = 'EXTRACTING...';
    
    try {
      // Use Node.js child_process to run yt-dlp
      if (typeof require !== 'undefined') {
        const { exec } = require('child_process');
        const ytdlpPath = '/opt/homebrew/bin/yt-dlp';
        
        const hlsUrl = await new Promise((resolve, reject) => {
          exec(`${ytdlpPath} -f best --get-url "${camera.youtubeUrl}"`, { timeout: 30000 }, (error, stdout, stderr) => {
            if (error) {
              reject(new Error(stderr || error.message));
              return;
            }
            resolve(stdout.trim());
          });
        });
        
        if (hlsUrl && hlsUrl.includes('manifest.googlevideo.com')) {
          // Success! Play with HLS.js
          if (loading) loading.style.display = 'none';
          video.style.display = 'block';
          
          if (Hls.isSupported()) {
            const hls = new Hls({
              lowLatencyMode: false,
              maxBufferLength: 30,
              backBufferLength: 60
            });
            hls.loadSource(hlsUrl);
            hls.attachMedia(video);
            hls.on(Hls.Events.MANIFEST_PARSED, () => {
              video.play().catch(() => {});
            });
            hls.on(Hls.Events.ERROR, (event, data) => {
              if (data.fatal) {
                console.error('HLS Error:', data);
                if (status) status.textContent = 'STREAM ERROR';
              }
            });
            // Store HLS instance for cleanup
            this.ytliveHls = this.ytliveHls || {};
            this.ytliveHls[camera.id] = hls;
            if (status) status.textContent = 'STREAMING';
          } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
            video.src = hlsUrl;
            video.play().catch(() => {});
            if (status) status.textContent = 'STREAMING';
          }
        } else {
          throw new Error('Invalid stream URL');
        }
      } else {
        throw new Error('Requires Electron');
      }
    } catch (error) {
      console.error('YouTube Live extraction failed:', error);
      if (loading) loading.style.display = 'none';
      if (playOverlay) {
        playOverlay.style.display = 'flex';
        const statusText = playOverlay.querySelector('.ytlive-status');
        if (statusText) statusText.textContent = 'Stream unavailable';
      }
      if (status) status.textContent = 'OFFLINE';
    }
  }
  
  createCameraCard(camera) {
    const isSelected = this.selectedCamera === camera.id;
    const embedType = camera.embedType || 'hls';
    
    // Generate different content based on embed type
    let mediaContent = '';
    let showDetectBtn = embedType === 'hls'; // Only show YOLO detect for HLS streams
    let showExpandBtn = embedType !== 'external';
    
    if (embedType === 'youtube') {
      // Use youtube-nocookie.com for better Electron compatibility
      const youtubeNoCookieUrl = camera.embedUrl
        .replace('youtube.com', 'youtube-nocookie.com')
        .replace('autoplay=1', 'autoplay=1&enablejsapi=1&origin=file://');
      mediaContent = `
        <iframe 
          class="camera-iframe youtube-embed"
          id="iframe-${camera.id}"
          src="${youtubeNoCookieUrl}"
          frameborder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerpolicy="no-referrer-when-downgrade"
          allowfullscreen
        ></iframe>
      `;
    } else if (embedType === 'camstreamer') {
      mediaContent = `
        <iframe 
          class="camera-iframe camstreamer-embed"
          id="iframe-${camera.id}"
          src="${camera.embedUrl}"
          frameborder="0"
          allow="autoplay; fullscreen"
          allowfullscreen
        ></iframe>
      `;
    } else if (embedType === 'streamhoster') {
      mediaContent = `
        <iframe 
          class="camera-iframe streamhoster-embed"
          id="iframe-${camera.id}"
          src="${camera.embedUrl}"
          frameborder="0"
          allow="autoplay; fullscreen; encrypted-media"
          allowfullscreen
        ></iframe>
      `;
    } else if (embedType === 'angelcam') {
      // AngelCam embed (e.g., Port of Stockton)
      mediaContent = `
        <iframe 
          class="camera-iframe angelcam-embed"
          id="iframe-${camera.id}"
          src="${camera.embedUrl}"
          frameborder="0"
          allow="autoplay; fullscreen; encrypted-media"
          allowfullscreen
        ></iframe>
      `;
    } else if (embedType === 'external') {
      mediaContent = `
        <div class="external-camera-placeholder" id="external-${camera.id}">
          <img src="${camera.posterUrl}" alt="${camera.name}" class="external-poster"/>
          <div class="external-overlay">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="external-icon">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
              <polyline points="15 3 21 3 21 9"/>
              <line x1="10" y1="14" x2="21" y2="3"/>
            </svg>
            <span>Click to Open</span>
          </div>
        </div>
      `;
    } else if (embedType === 'usgs') {
      // USGS waterway webcam - refreshing image
      const timestamp = Date.now();
      mediaContent = `
        <div class="usgs-camera-container">
          <img 
            class="usgs-image camera-image usgs-current"
            id="usgs-img-${camera.id}"
            src="${camera.posterUrl}?t=${timestamp}"
            alt="${camera.name}"
            data-base-url="${camera.posterUrl}"
          />
          <img 
            class="usgs-image usgs-buffer"
            id="usgs-buffer-${camera.id}"
            src=""
            alt="${camera.name} (buffer)"
            data-base-url="${camera.posterUrl}"
          />
          <div class="usgs-live-badge">
            <span class="live-dot"></span>
            USGS
          </div>
        </div>
      `;
      showExpandBtn = true;
    } else if (embedType === 'alertca') {
      // Alert California fire camera - refreshing image
      const timestamp = Date.now();
      mediaContent = `
        <div class="alertca-camera-container">
          <img 
            class="alertca-image camera-image"
            id="alertca-img-${camera.id}"
            src="${camera.posterUrl}?t=${timestamp}"
            alt="${camera.name}"
            data-base-url="${camera.posterUrl}"
            data-full-url="${camera.fullImageUrl}"
          />
          <div class="alertca-refresh-indicator">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="23 4 23 10 17 10"/>
              <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>
            </svg>
            Auto-refresh
          </div>
        </div>
      `;
    } else if (embedType === 'odot') {
      // Oregon DOT TripCheck camera - refreshing image with double-buffer to prevent flicker
      const timestamp = Date.now();
      mediaContent = `
        <div class="odot-camera-container">
          <img 
            class="odot-image camera-image odot-current"
            id="odot-img-${camera.id}"
            src="${camera.posterUrl}?rand=${timestamp}"
            alt="${camera.name}"
            data-base-url="${camera.posterUrl}"
            loading="eager"
          />
          <img 
            class="odot-image camera-image odot-buffer"
            id="odot-buffer-${camera.id}"
            src=""
            alt=""
            data-base-url="${camera.posterUrl}"
            style="display:none"
          />
          <div class="odot-refresh-indicator odot-live-badge">
            <span class="live-dot"></span>
            LIVE
          </div>
        </div>
      `;
    } else if (embedType === 'az511') {
      // Arizona 511 camera - refreshing image with double-buffer
      const timestamp = Date.now();
      mediaContent = `
        <div class="az511-camera-container">
          <img 
            class="az511-image camera-image az511-current"
            id="az511-img-${camera.id}"
            src="${camera.posterUrl}?t=${timestamp}"
            alt="${camera.name}"
            data-base-url="${camera.posterUrl}"
          />
          <img 
            class="az511-image az511-buffer"
            id="az511-buffer-${camera.id}"
            src=""
            alt="${camera.name} (buffer)"
            data-base-url="${camera.posterUrl}"
          />
          <div class="az511-live-badge">
            <span class="live-dot"></span>
            LIVE
          </div>
        </div>
      `;
      showExpandBtn = true;
    } else if (embedType === 'ytlive') {
      // YouTube Live - show poster with play button, extract HLS on click
      mediaContent = `
        <div class="ytlive-camera-container" id="ytlive-container-${camera.id}" data-youtube-url="${camera.youtubeUrl}">
          <img 
            class="ytlive-poster"
            src="${camera.posterUrl}"
            alt="${camera.name}"
          />
          <div class="ytlive-play-overlay" id="ytlive-play-${camera.id}">
            <div class="ytlive-play-btn">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5v14l11-7z"/>
              </svg>
            </div>
            <span class="ytlive-status">Click to Load Stream</span>
          </div>
          <video 
            class="ytlive-video" 
            id="ytlive-video-${camera.id}"
            poster="${camera.posterUrl}"
            muted
            playsinline
            style="display: none;"
          ></video>
          <div class="ytlive-loading" id="ytlive-loading-${camera.id}" style="display: none;">
            <div class="loading-spinner"></div>
            <span>Extracting stream...</span>
          </div>
        </div>
      `;
      showExpandBtn = true;
    } else {
      // Default HLS video
      mediaContent = `
        <video 
          class="camera-video" 
          id="video-${camera.id}"
          poster="${camera.posterUrl}"
          muted
          playsinline
          autoplay
        ></video>
      `;
    }
    
    return `
      <div class="camera-card ${isSelected ? 'selected' : ''} ${embedType}-card" id="camera-${camera.id}" data-embed-type="${embedType}">
        <div class="camera-video-container">
          ${mediaContent}
          <div class="camera-overlay"></div>
          <div class="camera-live-badge ${embedType === 'external' ? 'external-badge' : ''}">
            <span class="live-dot"></span>
            ${embedType === 'external' ? 'LINK' : 'LIVE'}
          </div>
          <span class="camera-type-badge ${camera.type}">${camera.type}</span>
          ${showDetectBtn || showExpandBtn ? `
          <div class="camera-controls">
            ${showDetectBtn ? `
            <button class="control-btn detect-btn" data-camera="${camera.id}" title="Detect Vehicles (YOLO)">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="1" y="3" width="15" height="13" rx="2"/>
                <path d="M16 8h2a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-2"/>
                <circle cx="8" cy="9" r="2"/>
              </svg>
            </button>
            ` : ''}
            <button class="control-btn mute-btn" data-camera="${camera.id}" title="Toggle Audio">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
                <line x1="23" y1="9" x2="17" y2="15"/>
                <line x1="17" y1="9" x2="23" y2="15"/>
              </svg>
            </button>
          </div>
          ` : ''}
          ${showExpandBtn ? `
          <button class="camera-expand-btn" title="Fullscreen">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>
            </svg>
          </button>
          ` : ''}
          ${embedType === 'hls' ? `
          <div class="video-loading" id="loading-${camera.id}">
            <div class="loading-spinner"></div>
            <span>Connecting...</span>
          </div>
          ` : ''}
        </div>
        <div class="camera-info">
          <h3 class="camera-name">${camera.name}</h3>
          <div class="camera-location">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
            <span>${camera.description}</span>
          </div>
        </div>
        <div class="camera-status">
          <span class="camera-status-indicator ${embedType !== 'hls' ? 'online' : ''}" id="status-${camera.id}">
            <span class="camera-status-dot"></span>
            <span class="status-text">${embedType === 'hls' ? 'CONNECTING' : embedType === 'external' ? 'CLICK TO VIEW' : 'STREAMING'}</span>
          </span>
          <span class="camera-quality" id="quality-${camera.id}">${embedType === 'youtube' ? 'YT' : embedType === 'camstreamer' ? 'LIVE' : embedType === 'streamhoster' ? 'LIVE' : embedType === 'external' ? '🔗' : '--'}</span>
        </div>
      </div>
    `;
  }
  
  // ============================================
  // HLS STREAMING
  // ============================================
  initHlsStream(camera) {
    const video = document.getElementById(`video-${camera.id}`);
    const loading = document.getElementById(`loading-${camera.id}`);
    const status = document.getElementById(`status-${camera.id}`);
    const quality = document.getElementById(`quality-${camera.id}`);
    
    if (!video) return;
    
    // Clean up existing instance
    if (this.hlsInstances[camera.id]) {
      this.hlsInstances[camera.id].destroy();
    }
    
    if (Hls.isSupported()) {
      const hls = new Hls({
        enableWorker: true,
        lowLatencyMode: false, // Disable low latency to reduce flickering
        backBufferLength: 60,
        maxBufferLength: 30,
        maxMaxBufferLength: 60,
        // Request highest quality
        startLevel: -1,
        autoStartLoad: true,
        capLevelToPlayerSize: false,
        // Additional stability settings
        fragLoadingMaxRetry: 6,
        levelLoadingMaxRetry: 4,
        manifestLoadingMaxRetry: 4,
        fragLoadingRetryDelay: 1000,
        levelLoadingRetryDelay: 1000,
        // Prevent buffer stalls
        maxBufferHole: 0.5,
        highBufferWatchdogPeriod: 3
      });
      
      hls.loadSource(camera.streamUrl);
      hls.attachMedia(video);
      
      hls.on(Hls.Events.MANIFEST_PARSED, (event, data) => {
        // Select highest quality level
        if (data.levels && data.levels.length > 0) {
          const highestLevel = data.levels.length - 1;
          hls.currentLevel = highestLevel;
          
          const levelInfo = data.levels[highestLevel];
          if (levelInfo) {
            quality.textContent = `${levelInfo.height || '?'}p`;
          }
        }
        
        video.play().catch(e => console.log('Autoplay blocked:', e));
        
        if (loading) loading.style.display = 'none';
        this.updateStreamStatus(camera.id, 'online');
      });
      
      hls.on(Hls.Events.LEVEL_SWITCHED, (event, data) => {
        const level = hls.levels[data.level];
        if (level && quality) {
          quality.textContent = `${level.height || '?'}p`;
        }
      });
      
      hls.on(Hls.Events.ERROR, (event, data) => {
        console.error('HLS Error:', camera.id, data.type, data.details);
        
        if (data.fatal) {
          this.updateStreamStatus(camera.id, 'error');
          
          switch (data.type) {
            case Hls.ErrorTypes.NETWORK_ERROR:
              // Try to recover
              setTimeout(() => {
                hls.startLoad();
              }, 3000);
              break;
            case Hls.ErrorTypes.MEDIA_ERROR:
              hls.recoverMediaError();
              break;
            default:
              // Fallback to poster image
              if (loading) {
                loading.innerHTML = '<span>Stream Unavailable</span>';
                loading.style.display = 'flex';
              }
              break;
          }
        }
      });
      
      hls.on(Hls.Events.FRAG_LOADED, (event, data) => {
        this.updateStreamStatus(camera.id, 'online');
        
        // Track bandwidth
        if (data.frag && data.frag.stats) {
          const bytes = data.frag.stats.total || 0;
          this.bandwidthStats.totalBytes += bytes;
          
          // Track per-region stats
          if (!this.bandwidthStats.regionStats[this.currentRegion]) {
            this.bandwidthStats.regionStats[this.currentRegion] = 0;
          }
          this.bandwidthStats.regionStats[this.currentRegion] += bytes;
        }
      });
      
      this.hlsInstances[camera.id] = hls;
      
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      // Safari native HLS support
      video.src = camera.streamUrl;
      video.addEventListener('loadedmetadata', () => {
        video.play().catch(e => console.log('Autoplay blocked:', e));
        if (loading) loading.style.display = 'none';
        this.updateStreamStatus(camera.id, 'online');
      });
      
      video.addEventListener('error', () => {
        this.updateStreamStatus(camera.id, 'error');
      });
    }
  }
  
  updateStreamStatus(cameraId, status) {
    const statusEl = document.getElementById(`status-${cameraId}`);
    if (!statusEl) return;
    
    const dot = statusEl.querySelector('.camera-status-dot');
    const text = statusEl.querySelector('.status-text');
    
    statusEl.classList.remove('online', 'offline', 'connecting');
    
    if (status === 'online') {
      statusEl.classList.add('online');
      if (text) text.textContent = 'STREAMING';
    } else if (status === 'error') {
      statusEl.classList.add('offline');
      if (text) text.textContent = 'OFFLINE';
    } else {
      statusEl.classList.add('connecting');
      if (text) text.textContent = 'CONNECTING';
    }
  }
  
  destroyAllHls() {
    Object.keys(this.hlsInstances).forEach(id => {
      if (this.hlsInstances[id]) {
        this.hlsInstances[id].destroy();
      }
    });
    this.hlsInstances = {};
  }
  
  // ============================================
  // CAMERA SELECTION
  // ============================================
  selectCamera(cameraId) {
    if (this.selectedCamera) {
      const prevCard = document.getElementById(`camera-${this.selectedCamera}`);
      const prevMarker = this.markers[this.selectedCamera];
      
      if (prevCard) prevCard.classList.remove('selected');
      if (prevMarker) {
        const prevCamera = this.cameras.find(c => c.id === this.selectedCamera);
        const icon = L.divIcon({
          className: `camera-marker ${prevCamera.type}`,
          iconSize: [28, 28],
          iconAnchor: [14, 14],
          popupAnchor: [0, -14]
        });
        prevMarker.setIcon(icon);
      }
    }
    
    this.selectedCamera = cameraId;
    const card = document.getElementById(`camera-${cameraId}`);
    const marker = this.markers[cameraId];
    const camera = this.cameras.find(c => c.id === cameraId);
    
    if (card) {
      card.classList.add('selected');
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    
    if (marker && camera) {
      const icon = L.divIcon({
        className: `camera-marker ${camera.type} selected`,
        iconSize: [28, 28],
        iconAnchor: [14, 14],
        popupAnchor: [0, -14]
      });
      marker.setIcon(icon);
      
      this.map.setView([camera.lat, camera.lng], 14, {
        animate: true,
        duration: 0.5
      });
      
      marker.openPopup();
    }
  }
  
  // ============================================
  // MODAL
  // ============================================
  openModal(camera) {
    const modal = document.getElementById('camera-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalBody = document.querySelector('.modal-body');
    const modalLocation = document.getElementById('modal-location');
    const modalCoords = document.getElementById('modal-coords');
    const embedType = camera.embedType || 'hls';
    
    modalTitle.textContent = camera.name;
    modalLocation.textContent = camera.description;
    modalCoords.textContent = `${camera.lat.toFixed(4)}°N, ${Math.abs(camera.lng).toFixed(4)}°W`;
    
    // Create content based on embed type
    if (embedType === 'youtube') {
      // YouTube embed - use nocookie domain for Electron compatibility
      const youtubeUrl = camera.embedUrl
        .replace('youtube.com', 'youtube-nocookie.com')
        .replace('mute=1', 'mute=0')
        .replace('autoplay=1', 'autoplay=1&enablejsapi=1&origin=file://');
      modalBody.innerHTML = `
        <iframe 
          id="modal-iframe"
          class="modal-iframe"
          src="${youtubeUrl}"
          frameborder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerpolicy="no-referrer-when-downgrade"
          allowfullscreen
        ></iframe>
      `;
    } else if (embedType === 'camstreamer') {
      // Camstreamer embed
      modalBody.innerHTML = `
        <iframe 
          id="modal-iframe"
          class="modal-iframe"
          src="${camera.embedUrl}"
          frameborder="0"
          allow="autoplay; fullscreen"
          allowfullscreen
        ></iframe>
      `;
    } else if (embedType === 'streamhoster') {
      // Streamhoster embed
      modalBody.innerHTML = `
        <iframe 
          id="modal-iframe"
          class="modal-iframe"
          src="${camera.embedUrl}"
          frameborder="0"
          allow="autoplay; fullscreen; encrypted-media"
          allowfullscreen
        ></iframe>
      `;
    } else if (embedType === 'angelcam') {
      // AngelCam embed (e.g., Port of Stockton)
      modalBody.innerHTML = `
        <iframe 
          id="modal-iframe"
          class="modal-iframe"
          src="${camera.embedUrl}"
          frameborder="0"
          allow="autoplay; fullscreen; encrypted-media"
          allowfullscreen
        ></iframe>
      `;
    } else if (embedType === 'external') {
      // External - just open in browser
      this.openExternalCamera(camera);
      return;
    } else if (embedType === 'usgs') {
      // USGS waterway - show full resolution image with refresh
      modalBody.innerHTML = `
        <div class="usgs-modal-container">
          <img 
            id="modal-usgs-img"
            class="modal-image usgs-full-image"
            src="${camera.posterUrl}?t=${Date.now()}"
            alt="${camera.name}"
            data-base-url="${camera.posterUrl}"
          />
          <div class="usgs-live-badge">
            <span class="live-dot"></span>
            USGS LIVE
          </div>
        </div>
      `;
      this.startUsgsModalRefresh(camera.posterUrl);
    } else if (embedType === 'alertca') {
      // Alert California - show full resolution image
      const fullUrl = camera.fullImageUrl || camera.posterUrl;
      modalBody.innerHTML = `
        <img 
          id="modal-alertca-img"
          class="modal-image"
          src="${fullUrl}?t=${Date.now()}"
          alt="${camera.name}"
        />
      `;
    } else if (embedType === 'odot') {
      // Oregon DOT - show refreshing image with faster updates
      modalBody.innerHTML = `
        <div class="modal-odot-container">
          <img 
            id="modal-odot-img"
            class="modal-image"
            src="${camera.posterUrl}?rand=${Date.now()}"
            alt="${camera.name}"
            data-base-url="${camera.posterUrl}"
          />
          <div class="odot-live-badge modal-live">
            <span class="live-dot"></span>
            LIVE - Refreshing every 10s
          </div>
        </div>
      `;
      // Start refresh interval for modal (every 10 seconds)
      this.modalRefreshInterval = setInterval(() => {
        const img = document.getElementById('modal-odot-img');
        if (img) {
          // Create a new image to preload
          const newImg = new Image();
          newImg.onload = () => {
            img.src = newImg.src;
          };
          newImg.src = `${camera.posterUrl}?rand=${Date.now()}`;
        }
      }, 10000);
    } else if (embedType === 'az511') {
      // Arizona 511 - show refreshing image
      modalBody.innerHTML = `
        <div class="modal-az511-container">
          <img 
            id="modal-az511-img"
            class="modal-image"
            src="${camera.posterUrl}?t=${Date.now()}"
            alt="${camera.name}"
            data-base-url="${camera.posterUrl}"
          />
          <div class="az511-live-badge modal-live">
            <span class="live-dot"></span>
            LIVE - Refreshing every 30s
          </div>
        </div>
      `;
      // Start refresh interval for modal (every 30 seconds)
      this.modalRefreshInterval = setInterval(() => {
        const img = document.getElementById('modal-az511-img');
        if (img) {
          const newImg = new Image();
          newImg.onload = () => {
            img.src = newImg.src;
          };
          newImg.src = `${camera.posterUrl}?t=${Date.now()}`;
        }
      }, 30000);
    } else {
      // Default HLS video
      modalBody.innerHTML = `
        <video 
          id="modal-video"
          class="modal-video"
          poster="${camera.posterUrl}"
          muted
          playsinline
          autoplay
          controls
        ></video>
        <div class="modal-loading" id="modal-loading">
          <div class="loading-spinner"></div>
          <span>Loading stream...</span>
        </div>
      `;
    }
    
    modal.classList.remove('hidden');
    
    // Only initialize HLS for HLS streams
    if (embedType === 'hls') {
      const modalVideo = document.getElementById('modal-video');
      const modalLoading = document.getElementById('modal-loading');
      
      if (Hls.isSupported()) {
        this.modalHls = new Hls({
          enableWorker: true,
          lowLatencyMode: true,
          startLevel: -1,  // Highest quality
          capLevelToPlayerSize: false
        });
        
        this.modalHls.loadSource(camera.streamUrl);
        this.modalHls.attachMedia(modalVideo);
        
        this.modalHls.on(Hls.Events.MANIFEST_PARSED, (event, data) => {
          // Force highest quality
          if (data.levels && data.levels.length > 0) {
            this.modalHls.currentLevel = data.levels.length - 1;
          }
          modalVideo.play().catch(e => console.log('Modal autoplay blocked:', e));
          if (modalLoading) modalLoading.style.display = 'none';
        });
        
        this.modalHls.on(Hls.Events.ERROR, (event, data) => {
          if (data.fatal) {
            modalLoading.innerHTML = '<span>Stream unavailable</span>';
          }
        });
      } else if (modalVideo.canPlayType('application/vnd.apple.mpegurl')) {
        modalVideo.src = camera.streamUrl;
        modalVideo.addEventListener('loadedmetadata', () => {
          modalVideo.play();
          if (modalLoading) modalLoading.style.display = 'none';
        });
      }
    }
  }
  
  closeModal() {
    const modal = document.getElementById('camera-modal');
    modal.classList.add('hidden');
    
    if (this.modalHls) {
      this.modalHls.destroy();
      this.modalHls = null;
    }
    
    // Clear ODOT modal refresh interval
    if (this.modalRefreshInterval) {
      clearInterval(this.modalRefreshInterval);
      this.modalRefreshInterval = null;
    }
  }
  
  // ============================================
  // REGION SWITCHING
  // ============================================
  switchRegion(regionId) {
    if (regionId === this.currentRegion) return;
    
    const region = REGIONS[regionId];
    if (!region) return;
    
    // Stop any active detection
    this.stopDetection();
    
    // Stop Alert CA refresh if leaving that region
    if (this.alertCaRefreshInterval) {
      clearInterval(this.alertCaRefreshInterval);
      this.alertCaRefreshInterval = null;
    }
    
    // Stop ODOT refresh if leaving Portland region
    if (this.odotRefreshInterval) {
      clearInterval(this.odotRefreshInterval);
      this.odotRefreshInterval = null;
    }
    
    // Update active tab
    document.querySelectorAll('.region-tab').forEach(tab => {
      tab.classList.toggle('active', tab.dataset.region === regionId);
    });
    
    // Show/hide zip code search
    const zipSearch = document.getElementById('zip-search-container');
    if (zipSearch) {
      zipSearch.style.display = regionId === 'alertca' ? 'flex' : 'none';
    }
    
    // Update state
    this.currentRegion = regionId;
    this.selectedCamera = null;
    
    // Clear existing markers
    Object.values(this.markers).forEach(marker => {
      this.map.removeLayer(marker);
    });
    this.markers = {};
    
    // Handle Alert California dynamic loading
    if (region.isDynamic && regionId === 'alertca') {
      this.loadAlertCaCameras(region.center.lat, region.center.lng);
      return;
    }
    
    this.cameras = region.cameras;
    
    // Update map view
    this.map.setView([region.center.lat, region.center.lng], region.zoom, {
      animate: true,
      duration: 0.5
    });
    
    // Add new markers
    this.addCameraMarkers();
    
    // Re-render camera grid
    this.renderCameras(this.currentFilter);
    this.updateActiveCount();
    
    // Start image refresh for regions with refreshing images
    if (regionId === 'portland') {
      this.startOdotRefresh();
    } else if (regionId === 'phoenix') {
      this.startAz511Refresh();
    } else if (regionId === 'waterways') {
      this.startUsgsRefresh();
    }
    
    // Stop refresh intervals when leaving regions
    if (this.currentRegion !== 'phoenix' && this.az511RefreshInterval) {
      this.stopAz511Refresh();
    }
    if (this.currentRegion !== 'waterways' && this.usgsRefreshInterval) {
      this.stopUsgsRefresh();
    }
  }
  
  // Start ODOT image refresh (every 10 seconds with double-buffering to prevent flicker)
  startOdotRefresh() {
    if (this.odotRefreshInterval) {
      clearInterval(this.odotRefreshInterval);
    }
    
    this.odotRefreshInterval = setInterval(() => {
      if (this.currentRegion !== 'portland') return;
      
      // Refresh all ODOT images using double-buffer technique
      const timestamp = Date.now();
      document.querySelectorAll('.odot-camera-container').forEach(container => {
        const currentImg = container.querySelector('.odot-current');
        const bufferImg = container.querySelector('.odot-buffer');
        
        if (currentImg && bufferImg && currentImg.dataset.baseUrl) {
          const newSrc = `${currentImg.dataset.baseUrl}?rand=${timestamp}`;
          
          // Load new image in buffer
          bufferImg.onload = () => {
            // Swap: show buffer, hide current, then update current
            currentImg.src = bufferImg.src;
          };
          bufferImg.onerror = () => {
            // On error, just try to reload current
            console.log('Buffer load failed, retrying...');
          };
          bufferImg.src = newSrc;
        }
      });
    }, 10000); // Refresh every 10 seconds
  }
  
  // Start AZ511 image refresh (every 30 seconds with double-buffering to prevent flicker)
  startAz511Refresh() {
    if (this.az511RefreshInterval) {
      clearInterval(this.az511RefreshInterval);
    }
    
    this.az511RefreshInterval = setInterval(() => {
      if (this.currentRegion !== 'phoenix') return;
      
      // Refresh all AZ511 images using double-buffer technique
      const timestamp = Date.now();
      document.querySelectorAll('.az511-camera-container').forEach(container => {
        const currentImg = container.querySelector('.az511-current');
        const bufferImg = container.querySelector('.az511-buffer');
        
        if (currentImg && bufferImg && currentImg.dataset.baseUrl) {
          const newSrc = `${currentImg.dataset.baseUrl}?t=${timestamp}`;
          
          // Load new image in buffer
          bufferImg.onload = () => {
            // Swap: show buffer, hide current, then update current
            currentImg.src = bufferImg.src;
          };
          bufferImg.onerror = () => {
            console.log('AZ511 buffer load failed, retrying...');
          };
          bufferImg.src = newSrc;
        }
      });
    }, 30000); // Refresh every 30 seconds
  }
  
  stopAz511Refresh() {
    if (this.az511RefreshInterval) {
      clearInterval(this.az511RefreshInterval);
      this.az511RefreshInterval = null;
    }
  }
  
  // Start USGS waterway image refresh (every 60 seconds with double-buffering)
  startUsgsRefresh() {
    if (this.usgsRefreshInterval) {
      clearInterval(this.usgsRefreshInterval);
    }
    
    this.usgsRefreshInterval = setInterval(() => {
      if (this.currentRegion !== 'waterways') return;
      
      const timestamp = Date.now();
      document.querySelectorAll('.usgs-camera-container').forEach(container => {
        const currentImg = container.querySelector('.usgs-current');
        const bufferImg = container.querySelector('.usgs-buffer');
        
        if (currentImg && bufferImg && currentImg.dataset.baseUrl) {
          const newSrc = `${currentImg.dataset.baseUrl}?t=${timestamp}`;
          bufferImg.onload = () => {
            currentImg.src = bufferImg.src;
          };
          bufferImg.src = newSrc;
        }
      });
    }, 60000); // Refresh every 60 seconds
  }
  
  stopUsgsRefresh() {
    if (this.usgsRefreshInterval) {
      clearInterval(this.usgsRefreshInterval);
      this.usgsRefreshInterval = null;
    }
  }
  
  startUsgsModalRefresh(baseUrl) {
    if (this.usgsModalRefreshInterval) {
      clearInterval(this.usgsModalRefreshInterval);
    }
    this.usgsModalRefreshInterval = setInterval(() => {
      const img = document.getElementById('modal-usgs-img');
      if (img) {
        img.src = `${baseUrl}?t=${Date.now()}`;
      } else {
        clearInterval(this.usgsModalRefreshInterval);
        this.usgsModalRefreshInterval = null;
      }
    }, 60000);
  }
  
  // ============================================
  // ALERT CALIFORNIA FIRE CAMERAS
  // ============================================
  async loadAlertCaCameras(lat, lng, maxCameras = 30) {
    const region = REGIONS.alertca;
    const countEl = document.getElementById('alertca-count');
    
    // Show loading state
    if (countEl) countEl.textContent = '...';
    
    try {
      // Fetch all cameras
      if (!this.alertCaAllCameras) {
        const response = await fetch(region.apiUrl);
        const data = await response.json();
        
        // Parse GeoJSON features
        this.alertCaAllCameras = data.features
          .filter(f => f.geometry.coordinates[0] !== null)
          .map(f => ({
            id: f.properties.id,
            name: f.properties.name || f.properties.id.replace('Axis-', '').replace(/([A-Z])/g, ' $1').trim(),
            lat: f.geometry.coordinates[1],
            lng: f.geometry.coordinates[0],
            county: f.properties.county,
            state: f.properties.state,
            type: 'fire',
            embedType: 'alertca',
            posterUrl: `${ALERTCA_IMAGE_BASE}/${f.properties.id}/latest-thumb.jpg`,
            fullImageUrl: `${ALERTCA_IMAGE_BASE}/${f.properties.id}/latest-full.jpg`,
            description: f.properties.county ? `${f.properties.county} County` : 'Fire Camera'
          }));
        
        console.log(`🔥 Loaded ${this.alertCaAllCameras.length} Alert California cameras`);
      }
      
      // Find cameras nearest to the given location
      const camerasWithDistance = this.alertCaAllCameras.map(cam => ({
        ...cam,
        distance: this.haversineDistance(lat, lng, cam.lat, cam.lng)
      }));
      
      // Sort by distance and take top N
      camerasWithDistance.sort((a, b) => a.distance - b.distance);
      this.cameras = camerasWithDistance.slice(0, maxCameras).map((cam, idx) => ({
        ...cam,
        id: `alertca-${idx}`
      }));
      
      // Update REGIONS for count
      region.cameras = this.cameras;
      region.center = { lat, lng };
      
      if (countEl) countEl.textContent = this.cameras.length;
      
      // Update map view
      this.map.setView([lat, lng], region.zoom, {
        animate: true,
        duration: 0.5
      });
      
      // Add markers and render
      this.addCameraMarkers();
      this.renderCameras(this.currentFilter);
      this.updateActiveCount();
      
      // Start image refresh for Alert CA cameras (every 30 seconds)
      this.startAlertCaRefresh();
      
    } catch (error) {
      console.error('Failed to load Alert California cameras:', error);
      if (countEl) countEl.textContent = '0';
    }
  }
  
  // Haversine distance formula (returns km)
  haversineDistance(lat1, lng1, lat2, lng2) {
    const R = 6371; // Earth's radius in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLng = (lng2 - lng1) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLng/2) * Math.sin(dLng/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  }
  
  // Refresh Alert CA images periodically
  startAlertCaRefresh() {
    if (this.alertCaRefreshInterval) {
      clearInterval(this.alertCaRefreshInterval);
    }
    
    this.alertCaRefreshInterval = setInterval(() => {
      if (this.currentRegion !== 'alertca') return;
      
      // Update all image sources with new timestamp to bypass cache
      const timestamp = Date.now();
      document.querySelectorAll('.alertca-image').forEach(img => {
        const baseUrl = img.dataset.baseUrl;
        if (baseUrl) {
          img.src = `${baseUrl}?t=${timestamp}`;
        }
      });
    }, 30000); // Refresh every 30 seconds
  }
  
  // Search by zip code
  async searchByZipCode(zipCode) {
    try {
      // Use Nominatim for geocoding
      const response = await fetch(`https://nominatim.openstreetmap.org/search?postalcode=${zipCode}&country=USA&format=json&limit=1`);
      const data = await response.json();
      
      if (data.length > 0) {
        const lat = parseFloat(data[0].lat);
        const lng = parseFloat(data[0].lon);
        console.log(`📍 Zip ${zipCode} -> ${lat}, ${lng}`);
        
        await this.loadAlertCaCameras(lat, lng);
      } else {
        alert('Zip code not found. Please try another.');
      }
    } catch (error) {
      console.error('Geocoding error:', error);
      alert('Error looking up zip code. Please try again.');
    }
  }
  
  updateRegionCounts() {
    Object.keys(REGIONS).forEach(regionId => {
      const countEl = document.getElementById(`${regionId}-count`);
      if (countEl) {
        countEl.textContent = REGIONS[regionId].cameras.length;
      }
    });
  }
  
  // ============================================
  // EVENT LISTENERS
  // ============================================
  setupEventListeners() {
    document.getElementById('center-map').addEventListener('click', () => {
      this.centerOnOakland();
    });
    
    document.getElementById('refresh-all').addEventListener('click', () => {
      this.refreshAllStreams();
    });
    
    document.getElementById('camera-filter').addEventListener('change', (e) => {
      this.currentFilter = e.target.value;
      this.renderCameras(e.target.value);
      this.updateActiveCount();
    });
    
    // Region tab switching
    document.querySelectorAll('.region-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        this.switchRegion(tab.dataset.region);
      });
    });
    
    // Zip code search for Alert California
    const zipSearchBtn = document.getElementById('zip-search-btn');
    const zipInput = document.getElementById('zip-input');
    
    if (zipSearchBtn && zipInput) {
      zipSearchBtn.addEventListener('click', () => {
        const zip = zipInput.value.trim();
        if (zip && /^\d{5}$/.test(zip)) {
          this.searchByZipCode(zip);
        } else {
          alert('Please enter a valid 5-digit zip code.');
        }
      });
      
      zipInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
          zipSearchBtn.click();
        }
      });
    }
    
    document.querySelectorAll('.toggle-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        document.querySelectorAll('.toggle-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        const view = btn.dataset.view;
        const grid = document.getElementById('camera-grid');
        
        if (view === 'list') {
          grid.style.gridTemplateColumns = '1fr';
        } else {
          grid.style.gridTemplateColumns = 'repeat(auto-fill, minmax(320px, 1fr))';
        }
      });
    });
    
    document.getElementById('close-modal').addEventListener('click', () => {
      this.closeModal();
    });
    
    document.getElementById('camera-modal').addEventListener('click', (e) => {
      if (e.target.id === 'camera-modal') {
        this.closeModal();
      }
    });
    
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        this.closeModal();
      }
    });
    
    // Handle map resize with debouncing
    this.resizeTimeout = null;
    this.isResizing = false;
    
    window.addEventListener('resize', () => {
      if (!this.isResizing) {
        this.isResizing = true;
        document.getElementById('map').classList.add('resizing');
      }
      
      if (this.resizeTimeout) {
        clearTimeout(this.resizeTimeout);
      }
      
      this.resizeTimeout = setTimeout(() => {
        this.isResizing = false;
        document.getElementById('map').classList.remove('resizing');
        this.map.invalidateSize({ animate: false, pan: false });
      }, 150);
    });
  }
  
  refreshAllStreams() {
    const filteredCameras = this.currentFilter === 'all'
      ? this.cameras
      : this.cameras.filter(cam => cam.type === this.currentFilter);
    
    filteredCameras.forEach(camera => {
      this.initHlsStream(camera);
    });
    
    const refreshBtn = document.getElementById('refresh-all');
    refreshBtn.style.transform = 'rotate(360deg)';
    setTimeout(() => {
      refreshBtn.style.transform = '';
    }, 500);
  }
  
  // ============================================
  // UTILITIES
  // ============================================
  startTimeUpdater() {
    const updateTime = () => {
      const timeElement = document.getElementById('current-time');
      if (timeElement) {
        timeElement.textContent = new Date().toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false
        });
      }
    };
    
    updateTime();
    setInterval(updateTime, 1000);
  }
  
  updateActiveCount() {
    const countElement = document.getElementById('active-count');
    const filteredCameras = this.currentFilter === 'all'
      ? this.cameras
      : this.cameras.filter(cam => cam.type === this.currentFilter);
    
    if (countElement) {
      countElement.textContent = filteredCameras.length;
    }
  }
  
  // ============================================
  // BANDWIDTH MONITORING
  // ============================================
  
  startBandwidthMonitor() {
    // Update bandwidth stats every second
    this.bandwidthInterval = setInterval(() => {
      this.updateBandwidthStats();
    }, 1000);
    
    // Also track via Performance API if available
    if (window.performance && window.performance.getEntriesByType) {
      this.trackPerformanceEntries();
    }
  }
  
  trackPerformanceEntries() {
    // Monitor resource timing for HLS segments
    const observer = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (entry.name.includes('.m3u8') || entry.name.includes('.ts')) {
          const bytes = entry.transferSize || entry.encodedBodySize || 0;
          this.bandwidthStats.totalBytes += bytes;
        }
      }
    });
    
    try {
      observer.observe({ entryTypes: ['resource'] });
    } catch (e) {
      console.log('Performance Observer not fully supported');
    }
  }
  
  updateBandwidthStats() {
    const now = Date.now();
    const timeDiff = (now - this.bandwidthStats.lastUpdate) / 1000; // seconds
    
    if (timeDiff > 0) {
      const bytesDiff = this.bandwidthStats.totalBytes - this.bandwidthStats.lastBytes;
      this.bandwidthStats.currentRate = bytesDiff / timeDiff; // bytes per second
      this.bandwidthStats.lastBytes = this.bandwidthStats.totalBytes;
      this.bandwidthStats.lastUpdate = now;
    }
    
    this.updateBandwidthUI();
  }
  
  updateBandwidthUI() {
    const textEl = document.getElementById('bandwidth-text');
    const totalEl = document.getElementById('bandwidth-total');
    const meterEl = document.getElementById('bandwidth-meter');
    
    if (!textEl || !totalEl || !meterEl) return;
    
    // Format current rate
    const rate = this.bandwidthStats.currentRate;
    let rateText = '';
    if (rate < 1024) {
      rateText = `${rate.toFixed(0)} B/s`;
    } else if (rate < 1024 * 1024) {
      rateText = `${(rate / 1024).toFixed(1)} KB/s`;
    } else {
      rateText = `${(rate / 1024 / 1024).toFixed(2)} MB/s`;
    }
    
    // Format total
    const total = this.bandwidthStats.totalBytes;
    let totalText = '';
    if (total < 1024 * 1024) {
      totalText = `${(total / 1024).toFixed(0)} KB`;
    } else if (total < 1024 * 1024 * 1024) {
      totalText = `${(total / 1024 / 1024).toFixed(1)} MB`;
    } else {
      totalText = `${(total / 1024 / 1024 / 1024).toFixed(2)} GB`;
    }
    
    textEl.textContent = rateText;
    totalEl.textContent = `(${totalText})`;
    
    // Color code by usage level
    meterEl.classList.remove('high-usage', 'very-high-usage');
    if (rate > 10 * 1024 * 1024) { // > 10 MB/s
      meterEl.classList.add('very-high-usage');
    } else if (rate > 5 * 1024 * 1024) { // > 5 MB/s
      meterEl.classList.add('high-usage');
    }
  }
}

// Initialize application when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  window.app = new OaklandCameraWatch();
});

// Cleanup on window close
window.addEventListener('beforeunload', () => {
  if (window.app) {
    window.app.stopDetection();
    window.app.destroyAllHls();
    if (window.app.yoloSocket) {
      window.app.yoloSocket.close();
    }
  }
});
