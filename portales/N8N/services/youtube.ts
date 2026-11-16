/**
 * Reproducción de videos públicos de YouTube dentro del portal N8N.
 * Las tarjetas emiten un evento y App muestra el video en su modal.
 */
export const PLAY_VIDEO_EVENT = 'n8n:play-video';

const YOUTUBE_ID = /(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/)|youtu\.be\/)([\w-]{11})/;

export const youtubeEmbedUrl = (url?: string): string | null => {
    const match = url ? url.match(YOUTUBE_ID) : null;
    return match ? `https://www.youtube-nocookie.com/embed/${match[1]}?rel=0&autoplay=1` : null;
};

/** Abre el video en el modal del portal si es de YouTube; si no, deja que el enlace se abra normalmente. */
export const playInPortal = (event: { preventDefault: () => void }, url: string | undefined, title: string) => {
    const embed = youtubeEmbedUrl(url);
    if (!embed) return;
    event.preventDefault();
    window.dispatchEvent(new CustomEvent(PLAY_VIDEO_EVENT, { detail: { embed, title } }));
};
