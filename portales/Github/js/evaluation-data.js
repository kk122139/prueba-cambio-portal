/**
 * GESSOF Academy - Datos de Evaluación
 * Portal: Git & GitHub
 * 
 * Las preguntas se cargan del archivo Evaluacion_Git_GitHub.md
 * Este archivo define la estructura base. Las preguntas reales
 * se parsean dinámicamente desde el archivo Markdown.
 */

const EVAL_DATA = {
    titulo: 'Evaluación: Git & GitHub',
    descripcion: 'Preguntas basadas en el contenido del curso de Git y GitHub. Cada pregunta tiene una sola respuesta correcta con justificación.',
    puntajeAprobacion: 12,
    totalPreguntas: 15,
    preguntas: []  // Se cargan dinámicamente desde Evaluacion_Git_GitHub.md
};
