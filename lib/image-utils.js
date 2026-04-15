// Utility functions for image handling

export const validateImageFile = (file) => {
  const errors = [];

  // Check file type
  if (!file.type.startsWith("image/")) {
    errors.push("يرجى اختيار ملف صورة صالح");
  }

  // Check file size (max 25MB for original file)
  if (file.size > 25 * 1024 * 1024) {
    errors.push("حجم الصورة كبير جداً. يرجى اختيار صورة أصغر من 25 ميجابايت");
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

export const convertToBase64 = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = (error) => reject(error);
  });
};

export const compressImage = (
  file,
  maxWidth = 1200,
  maxHeight = 1200,
  quality = 0.85
) => {
  return new Promise((resolve, reject) => {
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    const img = new Image();

    img.onload = () => {
      // Calculate new dimensions while maintaining aspect ratio
      let { width, height } = img;

      // Only resize if image is larger than max dimensions
      if (width > maxWidth || height > maxHeight) {
        const ratio = Math.min(maxWidth / width, maxHeight / height);
        width = width * ratio;
        height = height * ratio;
      }

      canvas.width = width;
      canvas.height = height;

      // Draw image with high quality
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(img, 0, 0, width, height);

      // Convert to blob with compression
      canvas.toBlob(
        (blob) => {
          if (blob) {
            resolve(blob);
          } else {
            reject(new Error("فشل في ضغط الصورة"));
          }
        },
        "image/jpeg",
        quality
      );
    };

    img.onerror = () => reject(new Error("فشل في تحميل الصورة"));
    img.src = URL.createObjectURL(file);
  });
};

// Get file size in human readable format
export const formatFileSize = (bytes) => {
  if (bytes === 0) return "0 Bytes";
  const k = 1024;
  const sizes = ["Bytes", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
};

// Check if image needs compression
export const shouldCompressImage = (file, maxSizeKB = 2048) => {
  return file.size > maxSizeKB * 1024;
};
