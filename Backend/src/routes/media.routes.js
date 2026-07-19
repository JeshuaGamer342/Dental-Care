const express = require('express');
const multer = require('multer');
const fs = require('fs');
const { authenticate, requireRole } = require('../middleware/auth');
const {
  getMediaStatus,
  uploadTreatmentImage,
  deleteTreatmentImage,
  listTreatmentImages
} = require('../services/media');

const router = express.Router();

fs.mkdirSync('tmp_uploads', { recursive: true });

const upload = multer({
  dest: 'tmp_uploads/',
  limits: {
    fileSize: 8 * 1024 * 1024
  }
});

const removeTempFile = async (filePath) => {
  if (!filePath) {
    return;
  }

  try {
    await fs.promises.unlink(filePath);
  } catch {
    // Ignore temp file cleanup errors.
  }
};

router.get('/status', authenticate, requireRole('admin', 'dentista'), (_req, res) => {
  return res.json(getMediaStatus());
});

router.get('/treatment-images', async (req, res) => {
  const treatment = String(req.query?.treatment || '').trim();
  const parsedLimit = Number(req.query?.limit || 60);

  const result = await listTreatmentImages({
    treatment,
    limit: Number.isFinite(parsedLimit) ? parsedLimit : 60
  });

  if (!result.ok) {
    return res.status(500).json({ message: result.message, reason: result.reason });
  }

  return res.json({
    message: result.message || 'Imagenes obtenidas correctamente.',
    images: result.images || [],
    total: Number(result.total || 0)
  });
});

router.post(
  '/treatment-image',
  authenticate,
  requireRole('admin', 'dentista'),
  upload.single('image'),
  async (req, res) => {
    const file = req.file;
    const treatment = String(req.body?.treatment || '').trim();

    if (!file) {
      return res.status(400).json({ message: 'Debes adjuntar una imagen en el campo image.' });
    }

    try {
      const result = await uploadTreatmentImage({
        filePath: file.path,
        originalFilename: file.originalname,
        mimetype: file.mimetype,
        treatment
      });

      if (!result.ok) {
        return res.status(400).json({ message: result.message, reason: result.reason });
      }

      return res.status(201).json({
        message: 'Imagen subida correctamente.',
        image: {
          publicId: result.publicId,
          url: result.secureUrl,
          width: result.width,
          height: result.height,
          format: result.format,
          bytes: result.bytes,
          treatment: result.treatment || null
        }
      });
    } finally {
      await removeTempFile(file.path);
    }
  }
);

router.delete('/treatment-image/:publicId', authenticate, requireRole('admin', 'dentista'), async (req, res) => {
  const { publicId } = req.params;

  const result = await deleteTreatmentImage(publicId);

  if (!result.ok) {
    return res.status(400).json({ message: result.message, reason: result.reason });
  }

  return res.json({
    message: result.deleted ? 'Imagen eliminada correctamente.' : 'La imagen no existia en Cloudinary.',
    deleted: result.deleted
  });
});

module.exports = router;
