import { MAX_FILES, MAX_FILE_BYTES } from '../../engine/limits';
import type { Faq, Section } from '../types';

// The Spanish of the copy that several pages share (`src/content/site.ts` in English).

export const LIMITS = `${MAX_FILES} archivos por lote, ${MAX_FILE_BYTES / (1024 * 1024)} MB cada uno`;

export const PRIVACY_FAQ: Faq = {
  question: '¿Se suben mis archivos a algún servidor?',
  answer:
    'No. Tu navegador decodifica y vuelve a codificar las imágenes en tu propio dispositivo, y los archivos nunca salen de él.',
};

export const BATCH_FAQ: Faq = {
  question: '¿Cuántos archivos puedo convertir a la vez?',
  answer: `Hasta ${LIMITS}, y tantos lotes como quieras. No hay límite diario; una imagen muy grande solo está limitada por la memoria de tu dispositivo.`,
};

export const LIMITS_AND_PRIVACY: Section = {
  id: 'privacy',
  title: 'Límites y privacidad, sin rodeos',
  body: [
    `Los límites son ${LIMITS}. Son topes de seguridad, no un muro de pago: sin cuota diaria, sin cuenta, sin plan de pago y con tantos lotes como quieras. El límite real es la memoria de tu dispositivo, porque es ahí donde se hace el trabajo.`,
    'Tu navegador se encarga de decodificar y codificar, así que los archivos nunca se envían a ninguna parte. No tienes por qué creernos sin más: la política de seguridad de esta página solo le permite comunicarse con avifbox.com, y el panel de red de tu navegador te mostrará que al convertir no se envía nada.',
  ],
};
