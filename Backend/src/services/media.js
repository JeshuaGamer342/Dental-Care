const cloudinary = require('cloudinary').v2;

const isTruthy = (value) => String(value || '').trim().toLowerCase() === 'true';

const hasValue = (value) => String(value || '').trim().length > 0;

const toTreatmentSlug = (value = '') => {
  const normalized = String(value)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

  return normalized || 'general';
};

const getMediaConfig = () => {
  const enabled = isTruthy(process.env.CLOUDINARY_ENABLED);
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME || '';
  const apiKey = process.env.CLOUDINARY_API_KEY || '';
  const apiSecret = process.env.CLOUDINARY_API_SECRET || '';
  const folder = process.env.CLOUDINARY_FOLDER || 'clinica-dental/tratamientos';

  const configured = hasValue(cloudName) && hasValue(apiKey) && hasValue(apiSecret);

  return {
    enabled,
    configured,
    connected: enabled && configured,
    cloudName,
    apiKey,
    apiSecret,
    folder
  };
};

const getMediaStatus = () => {
  const config = getMediaConfig();

  if (!config.enabled) {
    return {
      enabled: false,
      configured: false,
      connected: false,
      message: 'Cloudinary esta desactivado por configuracion.'
    };
  }

  if (!config.configured) {
    return {
      enabled: true,
      configured: false,
      connected: false,
      message: 'Faltan credenciales de Cloudinary en variables de entorno.'
    };
  }

  return {
    enabled: true,
    configured: true,
    connected: true,
    message: 'Cloudinary conectado y listo para subir imagenes.'
  };
};

const configureCloudinary = () => {
  const config = getMediaConfig();

  if (!config.connected) {
    return null;
  }

  cloudinary.config({
    cloud_name: config.cloudName,
    api_key: config.apiKey,
    api_secret: config.apiSecret,
    secure: true
  });

  return config;
};

const slugToTitle = (slugValue = '') => {
  return String(slugValue || '')
    .split('-')
    .filter(Boolean)
    .map((chunk) => chunk.charAt(0).toUpperCase() + chunk.slice(1))
    .join(' ')
    .trim();
};

const readTreatmentFromContext = (contextValue) => {
  if (!contextValue || typeof contextValue !== 'object') {
    return '';
  }

  const custom = contextValue.custom && typeof contextValue.custom === 'object'
    ? contextValue.custom
    : contextValue;

  return String(custom.treatment || '').trim();
};

const inferTreatmentFromPublicId = (publicId, baseFolder) => {
  const cleanPublicId = String(publicId || '').trim();
  const cleanFolder = String(baseFolder || '').trim().replace(/\/+$/g, '');

  if (!cleanPublicId || !cleanFolder || !cleanPublicId.startsWith(`${cleanFolder}/`)) {
    return '';
  }

  const relativePath = cleanPublicId.slice(cleanFolder.length + 1);
  const [folderSegment] = relativePath.split('/');

  if (!folderSegment) {
    return '';
  }

  return slugToTitle(folderSegment);
};

const listTreatmentImages = async ({ treatment, limit } = {}) => {
  const config = configureCloudinary();

  if (!config) {
    return {
      ok: true,
      images: [],
      total: 0,
      message: 'Cloudinary no esta configurado.'
    };
  }

  const parsedLimit = Number(limit);
  const safeLimit = Number.isFinite(parsedLimit)
    ? Math.min(Math.max(Math.floor(parsedLimit), 1), 200)
    : 60;

  const cleanTreatment = String(treatment || '').trim();
  const treatmentSlug = cleanTreatment ? toTreatmentSlug(cleanTreatment) : '';
  const prefix = treatmentSlug
    ? `${config.folder}/${treatmentSlug}`
    : `${config.folder}/`;

  try {
    const result = await cloudinary.api.resources({
      type: 'upload',
      resource_type: 'image',
      prefix,
      max_results: safeLimit,
      context: true,
      direction: 'desc'
    });

    const resources = Array.isArray(result.resources) ? result.resources : [];
    const images = resources.map((resource) => {
      const contextTreatment = readTreatmentFromContext(resource.context);
      const fallbackTreatment = inferTreatmentFromPublicId(resource.public_id, config.folder);
      const resolvedTreatment = contextTreatment || fallbackTreatment || null;

      return {
        publicId: resource.public_id,
        url: resource.secure_url,
        width: resource.width,
        height: resource.height,
        format: resource.format,
        bytes: resource.bytes,
        treatment: resolvedTreatment,
        createdAt: resource.created_at || null
      };
    });

    return {
      ok: true,
      images,
      total: Number(result.total_count || images.length)
    };
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error listando imagenes en Cloudinary:', error?.message || error);

    return {
      ok: false,
      reason: 'cloudinary_error',
      message: 'No fue posible obtener las imagenes de tratamientos.'
    };
  }
};

const uploadTreatmentImage = async ({ filePath, originalFilename, mimetype, treatment }) => {
  const config = configureCloudinary();
  const cleanTreatment = String(treatment || '').trim();
  const folder = cleanTreatment
    ? `${config?.folder || 'clinica-dental/tratamientos'}/${toTreatmentSlug(cleanTreatment)}`
    : config?.folder;

  if (!config) {
    return {
      ok: false,
      reason: 'media_not_configured',
      message: 'Cloudinary no esta configurado en el backend.'
    };
  }

  if (!filePath) {
    return {
      ok: false,
      reason: 'missing_file',
      message: 'No se recibio archivo para subir.'
    };
  }

  try {
    const result = await cloudinary.uploader.upload(filePath, {
      folder,
      resource_type: 'image',
      use_filename: true,
      unique_filename: true,
      overwrite: false,
      context: {
        original_filename: originalFilename || '',
        mimetype: mimetype || '',
        treatment: cleanTreatment
      }
    });

    return {
      ok: true,
      publicId: result.public_id,
      secureUrl: result.secure_url,
      width: result.width,
      height: result.height,
      format: result.format,
      bytes: result.bytes,
      treatment: cleanTreatment || null
    };
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error subiendo imagen a Cloudinary:', error?.message || error);

    return {
      ok: false,
      reason: 'cloudinary_error',
      message: 'No fue posible subir la imagen a Cloudinary.'
    };
  }
};

const deleteTreatmentImage = async (publicId) => {
  const config = configureCloudinary();

  if (!config) {
    return {
      ok: false,
      reason: 'media_not_configured',
      message: 'Cloudinary no esta configurado en el backend.'
    };
  }

  const cleanPublicId = String(publicId || '').trim();

  if (!cleanPublicId) {
    return {
      ok: false,
      reason: 'invalid_public_id',
      message: 'El identificador de imagen no es valido.'
    };
  }

  try {
    const result = await cloudinary.uploader.destroy(cleanPublicId, {
      resource_type: 'image'
    });

    if (result.result !== 'ok' && result.result !== 'not found') {
      return {
        ok: false,
        reason: 'cloudinary_delete_failed',
        message: 'No fue posible eliminar la imagen en Cloudinary.'
      };
    }

    return {
      ok: true,
      deleted: result.result === 'ok',
      result: result.result
    };
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error eliminando imagen en Cloudinary:', error?.message || error);

    return {
      ok: false,
      reason: 'cloudinary_error',
      message: 'No fue posible eliminar la imagen en Cloudinary.'
    };
  }
};

module.exports = {
  getMediaConfig,
  getMediaStatus,
  uploadTreatmentImage,
  deleteTreatmentImage,
  listTreatmentImages
};
