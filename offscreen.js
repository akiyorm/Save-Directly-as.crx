chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message && message.type === "CONVERT_IMAGE") {
    convertImage(message)
      .then((result) => sendResponse(result))
      .catch((error) => sendResponse({ error: error.message || "Conversion failed" }));
    return true;
  }
});

async function convertImage({ srcUrl, fallbackUrl, fallbackDataUrl, mode, jpgQuality = 100 }) {
  let usedUrl = srcUrl;
  let blob = null;

  if (fallbackDataUrl) {
    const res = await fetch(fallbackDataUrl);
    blob = await res.blob();
  } else {
    try {
      let response = await fetch(srcUrl, { credentials: "omit" });
      if (!response.ok) {
        response = await fetch(srcUrl);
      }
      if (!response.ok && fallbackUrl && fallbackUrl !== srcUrl) {
        usedUrl = fallbackUrl;
        response = await fetch(fallbackUrl);
      }
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      blob = await response.blob();
    } catch (err) {
      if (fallbackUrl && fallbackUrl !== srcUrl) {
        usedUrl = fallbackUrl;
        const retryRes = await fetch(fallbackUrl);
        if (!retryRes.ok) throw err;
        blob = await retryRes.blob();
      } else {
        throw err;
      }
    }
  }

  const sourceMime = blob.type || "";
  const bitmap = await createImageBitmap(blob);

  const canvas = document.createElement("canvas");
  canvas.width = bitmap.width;
  canvas.height = bitmap.height;
  const ctx = canvas.getContext("2d");

  ctx.drawImage(bitmap, 0, 0);

  let targetFormat = "image/jpeg";
  let extension = "jpg";

  if (mode === "png") {
    targetFormat = "image/png";
    extension = "png";
  } else if (mode === "jpg") {
    targetFormat = "image/jpeg";
    extension = "jpg";
  } else {
    const decision = decideBestFormat(ctx, canvas.width, canvas.height, sourceMime, usedUrl);
    targetFormat = decision.format;
    extension = decision.extension;
  }

  if (targetFormat === "image/jpeg") {
    ctx.globalCompositeOperation = "destination-over";
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.globalCompositeOperation = "source-over";
  }

  const normalizedQuality = Math.min(1.0, Math.max(0.5, Number(jpgQuality) / 100));
  const dataUrl =
    targetFormat === "image/png"
      ? canvas.toDataURL("image/png")
      : canvas.toDataURL("image/jpeg", normalizedQuality);

  const base64Part = dataUrl.split(",")[1] || "";
  const approxBytes = Math.round((base64Part.length * 3) / 4);

  return {
    dataUrl,
    extension,
    usedUrl,
    width: canvas.width,
    height: canvas.height,
    bytes: approxBytes,
    wasWebp: sourceMime.includes("webp") || /\.webp(\?|$)/i.test(usedUrl)
  };
}

function decideBestFormat(ctx, width, height, mimeType, srcUrl) {
  const imgData = ctx.getImageData(0, 0, width, height).data;
  for (let i = 3; i < imgData.length; i += 4) {
    if (imgData[i] < 255) {
      return { format: "image/png", extension: "png" };
    }
  }

  if (mimeType === "image/png" || /\.png(\?|$)/i.test(srcUrl)) {
    return { format: "image/png", extension: "png" };
  }

  if (width <= 512 && height <= 512) {
    const colorSet = new Set();
    const step = Math.max(4, Math.floor(imgData.length / 4000) * 4);
    for (let i = 0; i < imgData.length; i += step) {
      const rgb = (imgData[i] << 16) | (imgData[i + 1] << 8) | imgData[i + 2];
      colorSet.add(rgb);
      if (colorSet.size > 256) break;
    }
    if (colorSet.size <= 256) {
      return { format: "image/png", extension: "png" };
    }
  }

  return { format: "image/jpeg", extension: "jpg" };
}
