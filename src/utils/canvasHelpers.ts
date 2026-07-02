import * as fabric from 'fabric';
import { ExportOptions } from '../types/editor';

/**
 * Add heading text to canvas
 */
export function addTextElement(
  canvas: fabric.Canvas,
  text: string = 'Add Your Headline',
  options: Record<string, any> = {}
): fabric.Textbox {
  const center = canvas.getCenterPoint();
  const textbox = new fabric.Textbox(text, {
    left: options.left !== undefined ? options.left : center.x - 200,
    top: options.top !== undefined ? options.top : center.y - 30,
    width: options.width || 400,
    fontSize: options.fontSize || 48,
    fontFamily: options.fontFamily || 'Inter, sans-serif',
    fontWeight: options.fontWeight || 'bold',
    fill: options.fill || '#ffffff',
    textAlign: options.textAlign || 'center',
    lineHeight: options.lineHeight || 1.2,
    charSpacing: options.charSpacing || 0,
    shadow: options.shadow ? new fabric.Shadow(options.shadow) : undefined,
    stroke: options.stroke || undefined,
    strokeWidth: options.strokeWidth || 0,
    ...options
  });

  canvas.add(textbox);
  canvas.setActiveObject(textbox);
  canvas.requestRenderAll();
  return textbox;
}

/**
 * Add geometric shape to canvas
 */
export function addShapeElement(
  canvas: fabric.Canvas,
  shapeType: 'rect' | 'circle' | 'triangle' | 'star' | 'line',
  options: Record<string, any> = {}
): fabric.Object {
  const center = canvas.getCenterPoint();
  let shape: fabric.Object;

  const defaultProps = {
    left: options.left !== undefined ? options.left : center.x - 100,
    top: options.top !== undefined ? options.top : center.y - 100,
    fill: options.fill || '#6366f1',
    stroke: options.stroke || 'transparent',
    strokeWidth: options.strokeWidth || 0,
    opacity: options.opacity !== undefined ? options.opacity : 1,
    ...options
  };

  switch (shapeType) {
    case 'circle':
      shape = new fabric.Circle({
        ...defaultProps,
        radius: options.radius || 100
      });
      break;
    case 'triangle':
      shape = new fabric.Triangle({
        ...defaultProps,
        width: options.width || 200,
        height: options.height || 200
      });
      break;
    case 'line':
      shape = new fabric.Line([0, 0, options.length || 300, 0], {
        left: defaultProps.left,
        top: defaultProps.top,
        stroke: options.stroke || '#8b5cf6',
        strokeWidth: options.strokeWidth || 8,
        strokeLineCap: 'round'
      });
      break;
    case 'rect':
    default:
      shape = new fabric.Rect({
        ...defaultProps,
        width: options.width || 200,
        height: options.height || 200,
        rx: options.rx || 0,
        ry: options.ry || 0
      });
      break;
  }

  canvas.add(shape);
  canvas.setActiveObject(shape);
  canvas.requestRenderAll();
  return shape;
}

/**
 * Load image from URL with CORS and add to canvas
 */
export async function addImageElement(
  canvas: fabric.Canvas,
  url: string,
  options: Record<string, any> = {}
): Promise<fabric.Image> {
  return new Promise((resolve, reject) => {
    // Handle both Promise-based (v6/v7) and callback-based FabricImage
    const result = fabric.FabricImage.fromURL(url, { crossOrigin: 'anonymous' });
    
    if (result && typeof (result as any).then === 'function') {
      (result as Promise<fabric.Image>).then((img) => {
        setupAndAddImg(img, canvas, options);
        resolve(img);
      }).catch(reject);
    } else {
      // Callback style fallback if ever encountered
      const img = result as unknown as fabric.Image;
      if (img) {
        setupAndAddImg(img, canvas, options);
        resolve(img);
      } else {
        reject(new Error('Failed to load image'));
      }
    }
  });
}

function setupAndAddImg(img: fabric.Image, canvas: fabric.Canvas, options: Record<string, any>) {
  const center = canvas.getCenterPoint();
  
  // Scale down if image is too large for canvas
  const maxDim = Math.min(canvas.width || 800, canvas.height || 800) * 0.7;
  let scale = 1;
  if (img.width && img.width > maxDim) {
    scale = maxDim / img.width;
  }
  if (img.height && img.height * scale > maxDim) {
    scale = maxDim / img.height;
  }
  
  img.set({
    left: options.left !== undefined ? options.left : center.x - (img.width! * scale) / 2,
    top: options.top !== undefined ? options.top : center.y - (img.height! * scale) / 2,
    scaleX: options.scaleX !== undefined ? options.scaleX : scale,
    scaleY: options.scaleY !== undefined ? options.scaleY : scale,
    opacity: options.opacity !== undefined ? options.opacity : 1,
    ...options
  });
  
  canvas.add(img);
  canvas.setActiveObject(img);
  canvas.requestRenderAll();
}

/**
 * Add SVG Sticker string to canvas
 */
export async function addSvgSticker(
  canvas: fabric.Canvas,
  svgString: string,
  options: Record<string, any> = {}
): Promise<fabric.Object> {
  return new Promise((resolve, reject) => {
    try {
      const res = fabric.loadSVGFromString(svgString);
      if (res && typeof (res as any).then === 'function') {
        (res as Promise<any>).then((result) => {
          const { objects, options: svgOptions } = result;
          const obj = fabric.util.groupSVGElements(objects.filter(Boolean) as fabric.Object[], svgOptions);
          setupAndAddSvg(obj, canvas, options);
          resolve(obj);
        }).catch(reject);
      } else {
        reject(new Error('SVG loading failed'));
      }
    } catch (e) {
      reject(e);
    }
  });
}

function setupAndAddSvg(obj: fabric.Object, canvas: fabric.Canvas, options: Record<string, any>) {
  const center = canvas.getCenterPoint();
  const maxDim = 200;
  let scale = 1;
  if (obj.width && obj.width > maxDim) scale = maxDim / obj.width;
  
  obj.set({
    left: options.left !== undefined ? options.left : center.x - (obj.width! * scale) / 2,
    top: options.top !== undefined ? options.top : center.y - (obj.height! * scale) / 2,
    scaleX: scale,
    scaleY: scale,
    ...options
  });
  
  canvas.add(obj);
  canvas.setActiveObject(obj);
  canvas.requestRenderAll();
}

/**
 * Alignment tools
 */
export function alignSelectedObject(canvas: fabric.Canvas, alignment: 'left' | 'center-h' | 'right' | 'top' | 'center-v' | 'bottom') {
  const activeObj = canvas.getActiveObject();
  if (!activeObj || !canvas.width || !canvas.height) return;

  const objBounds = activeObj.getBoundingRect();
  
  switch (alignment) {
    case 'left':
      activeObj.set('left', (activeObj.left || 0) - objBounds.left);
      break;
    case 'center-h':
      activeObj.set('left', canvas.width / 2 - (activeObj.width || 0) * (activeObj.scaleX || 1) / 2);
      break;
    case 'right':
      activeObj.set('left', canvas.width - (activeObj.width || 0) * (activeObj.scaleX || 1));
      break;
    case 'top':
      activeObj.set('top', (activeObj.top || 0) - objBounds.top);
      break;
    case 'center-v':
      activeObj.set('top', canvas.height / 2 - (activeObj.height || 0) * (activeObj.scaleY || 1) / 2);
      break;
    case 'bottom':
      activeObj.set('top', canvas.height - (activeObj.height || 0) * (activeObj.scaleY || 1));
      break;
  }
  
  activeObj.setCoords();
  canvas.requestRenderAll();
}

/**
 * Layer arrangement
 */
export function arrangeLayer(canvas: fabric.Canvas, action: 'front' | 'forward' | 'backward' | 'back') {
  const activeObj = canvas.getActiveObject();
  if (!activeObj) return;

  switch (action) {
    case 'front':
      canvas.bringObjectToFront(activeObj);
      break;
    case 'forward':
      canvas.bringObjectForward(activeObj);
      break;
    case 'backward':
      canvas.sendObjectBackwards(activeObj);
      break;
    case 'back':
      canvas.sendObjectToBack(activeObj);
      break;
  }
  
  canvas.requestRenderAll();
}

/**
 * Apply Image Filters
 */
export function applyImageFilter(img: fabric.Image, filterName: string, value: number = 0) {
  if (!img || !img.filters) return;
  
  // Reset filters if 'none'
  if (filterName === 'none') {
    img.filters = [];
    img.applyFilters();
    img.canvas?.requestRenderAll();
    return;
  }

  const f = fabric.filters as any;
  let filterObj: any = null;

  switch (filterName) {
    case 'grayscale':
      if (f.Grayscale) filterObj = new f.Grayscale();
      break;
    case 'sepia':
      if (f.Sepia) filterObj = new f.Sepia();
      break;
    case 'invert':
      if (f.Invert) filterObj = new f.Invert();
      break;
    case 'vintage':
      if (f.Vintage) filterObj = new f.Vintage();
      break;
    case 'brightness':
      if (f.Brightness) filterObj = new f.Brightness({ brightness: value });
      break;
    case 'contrast':
      if (f.Contrast) filterObj = new f.Contrast({ contrast: value });
      break;
    case 'saturation':
      if (f.Saturation) filterObj = new f.Saturation({ saturation: value });
      break;
    case 'blur':
      if (f.Blur) filterObj = new f.Blur({ blur: value });
      break;
  }

  if (filterObj) {
    // For simple single filters or replacing
    img.filters = [filterObj];
    img.applyFilters();
    img.canvas?.requestRenderAll();
  }
}

/**
 * Export high-resolution image from canvas
 */
export function exportCanvas(
  canvas: fabric.Canvas,
  options: ExportOptions,
  projectBgColor: string
): void {
  if (!canvas) return;

  // Temporarily store selection and clear it so selection handles don't show in export
  const activeObj = canvas.getActiveObject();
  canvas.discardActiveObject();

  // Handle transparent background toggle
  const originalBg = canvas.backgroundColor;
  if (options.transparentBackground && options.format === 'png') {
    canvas.backgroundColor = 'transparent';
  } else if (!canvas.backgroundColor) {
    canvas.backgroundColor = projectBgColor || '#18181b';
  }

  canvas.requestRenderAll();

  let dataUrl = '';
  const fileName = `${options.fileName || 'design'}.${options.format === 'jpeg' ? 'jpg' : options.format}`;

  if (options.format === 'svg') {
    const svgStr = canvas.toSVG();
    const blob = new Blob([svgStr], { type: 'image/svg+xml' });
    downloadBlob(blob, fileName);
  } else if (options.format === 'json') {
    const jsonStr = JSON.stringify(canvas.toJSON(), null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    downloadBlob(blob, fileName);
  } else {
    // Native Canvas API high-res export
    dataUrl = canvas.toDataURL({
      format: options.format === 'jpeg' ? 'jpeg' : 'png',
      quality: options.quality || 0.95,
      multiplier: options.multiplier || 2,
      enableRetinaScaling: true
    });

    const link = document.createElement('a');
    link.download = fileName;
    link.href = dataUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  // Restore original background & selection
  canvas.backgroundColor = originalBg;
  if (activeObj) {
    canvas.setActiveObject(activeObj);
  }
  canvas.requestRenderAll();
}

function downloadBlob(blob: Blob, fileName: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.download = fileName;
  link.href = url;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
