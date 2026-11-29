(() => {
  'use strict';

  const STORAGE_KEY = 'livingAsciiGeneratedPortrait';
  const savedPortrait = sessionStorage.getItem(STORAGE_KEY);
  if (savedPortrait) {
    try { window.PORTRAIT_DATA = JSON.parse(savedPortrait); }
    catch (error) { sessionStorage.removeItem(STORAGE_KEY); console.warn('Could not restore generated portrait.', error); }
  }

  const panel = document.getElementById('upload-panel');
  const input = document.getElementById('photo-input');
  const dropZone = document.getElementById('drop-zone');
  const status = document.getElementById('image-status');
  const errorMessage = document.getElementById('error-message');
  const generateButton = document.getElementById('generate-button');
  const cancelButton = document.getElementById('cancel-button');
  const changePhotoButton = document.getElementById('change-photo');

  let selectedFile = null;
  let selectedSize = null;
  let busy = false;
  const hasGeneratedPortrait = Boolean(window.PORTRAIT_DATA && window.PORTRAIT_DATA.generated);

  if (hasGeneratedPortrait) {
    panel.hidden = true;
    changePhotoButton.hidden = false;
  } else {
    document.body.classList.add('upload-open');
  }
  cancelButton.hidden = !hasGeneratedPortrait;

  function setFile(file) {
    errorMessage.textContent = '';
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      selectedFile = null;
      selectedSize = null;
      generateButton.disabled = true;
      status.textContent = 'Please choose an image file.';
      errorMessage.textContent = 'That file does not appear to be an image.';
      return;
    }
    selectedFile = file;
    generateButton.disabled = false;
    const objectUrl = URL.createObjectURL(file);
    const probe = new Image();
    probe.onload = () => {
      selectedSize = { width: probe.naturalWidth, height: probe.naturalHeight };
      URL.revokeObjectURL(objectUrl);
      const matches = selectedSize.width === 1024 && selectedSize.height === 576;
      status.textContent = `${file.name} · ${selectedSize.width} × ${selectedSize.height}px${matches ? ' · target size' : ' · will be resized on Generate'}`;
    };
    probe.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      selectedFile = null;
      selectedSize = null;
      generateButton.disabled = true;
      status.textContent = 'Could not read this image.';
      errorMessage.textContent = 'Try a different image format or file.';
    };
    probe.src = objectUrl;
  }

  input.addEventListener('change', () => setFile(input.files && input.files[0]));
  for (const eventName of ['dragenter', 'dragover']) {
    dropZone.addEventListener(eventName, event => { event.preventDefault(); dropZone.classList.add('dragging'); });
  }
  for (const eventName of ['dragleave', 'drop']) {
    dropZone.addEventListener(eventName, event => { event.preventDefault(); dropZone.classList.remove('dragging'); });
  }
  dropZone.addEventListener('drop', event => setFile(event.dataTransfer.files && event.dataTransfer.files[0]));

  function loadImage(file) {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const image = new Image();
      image.onload = () => { URL.revokeObjectURL(url); resolve(image); };
      image.onerror = () => { URL.revokeObjectURL(url); reject(new Error('The selected image could not be decoded.')); };
      image.src = url;
    });
  }

  function createPortraitData(image) {
    const width = 1024;
    const height = 576;
    const cols = 220;
    const rows = 92;
    const ramp = ' .,:;-~=+*!?#%@08&$';
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext('2d', { willReadFrequently: true });

    // Cover the target frame while preserving the photo's aspect ratio; crop excess from the center.
    const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight);
    const drawWidth = image.naturalWidth * scale;
    const drawHeight = image.naturalHeight * scale;
    context.fillStyle = '#000';
    context.fillRect(0, 0, width, height);
    context.drawImage(image, (width - drawWidth) / 2, (height - drawHeight) / 2, drawWidth, drawHeight);

    const grid = document.createElement('canvas');
    grid.width = cols;
    grid.height = rows;
    const gridContext = grid.getContext('2d', { willReadFrequently: true });
    gridContext.drawImage(canvas, 0, 0, cols, rows);
    const pixels = gridContext.getImageData(0, 0, cols, rows).data;
    const cells = [];

    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const offset = (row * cols + col) * 4;
        const luminance = 0.2126 * pixels[offset] + 0.7152 * pixels[offset + 1] + 0.0722 * pixels[offset + 2];
        // Keep dark pixels as empty canvas so the portrait silhouette reads against black.
        if (luminance < 19) continue;
        const shaped = Math.min(255, Math.max(0, (luminance - 8) * 1.12));
        const index = Math.min(ramp.length - 1, Math.max(1, Math.round((shaped / 255) ** 0.88 * (ramp.length - 1))));
        const brightness = Math.min(255, Math.round(42 + shaped * 0.82));
        // Generic region metadata keeps the existing portrait materialization and subtle motion working.
        cells.push([col, row, index, brightness, 2, 0, 0, 0, 0, 0]);
      }
    }

    if (cells.length < 100) throw new Error('This image is too dark or empty to make a clear portrait. Try a brighter photo.');
    return {
      cols, rows, srcW: width, srcH: height, ramp,
      faceCenter: [0.5, 0.42],
      eyes: {
        left: { cx: 0.41, cy: 0.39, rx: 0.04, ry: 0.025 },
        right: { cx: 0.59, cy: 0.39, rx: 0.04, ry: 0.025 }
      },
      generated: true,
      cells
    };
  }

  generateButton.addEventListener('click', async () => {
    if (!selectedFile || busy) return;
    busy = true;
    generateButton.disabled = true;
    input.disabled = true;
    generateButton.textContent = 'Generating…';
    errorMessage.textContent = '';
    status.textContent = 'Resizing and building ASCII portrait in your browser…';
    try {
      const image = await loadImage(selectedFile);
      const portrait = createPortraitData(image);
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(portrait));
      window.location.reload();
    } catch (error) {
      errorMessage.textContent = error && error.message ? error.message : 'Could not generate this portrait.';
      status.textContent = selectedFile.name + (selectedSize ? ` · ${selectedSize.width} × ${selectedSize.height}px` : '');
      busy = false;
      input.disabled = false;
      generateButton.disabled = false;
      generateButton.textContent = 'Generate portrait';
    }
  });

  changePhotoButton.addEventListener('click', () => {
    panel.hidden = false;
    changePhotoButton.hidden = true;
    document.body.classList.add('upload-open');
  });
  cancelButton.addEventListener('click', () => {
    if (hasGeneratedPortrait) {
      panel.hidden = true;
      changePhotoButton.hidden = false;
    } else {
      panel.hidden = true;
    }
    document.body.classList.remove('upload-open');
  });
})();
