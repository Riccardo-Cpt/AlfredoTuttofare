/**
 * Recensioni Google — TO BE.
 *
 * Predisposizione per Google Places API (Place Details, campo `reviews`).
 * Per ora NON implementato: la funzione restituisce sempre un array vuoto.
 *
 * Piano di implementazione:
 *  1. Creare una API key (Places API) e ottenere il Place ID dell'attività.
 *  2. Valorizzare GOOGLE_PLACES_API_KEY e GOOGLE_PLACE_ID (vedi .env.example).
 *  3. Chiamare https://places.googleapis.com/v1/places/{placeId}
 *     con header `X-Goog-Api-Key` e `X-Goog-FieldMask: reviews,rating,userRatingCount`
 *     in fase di build (nel frontmatter di Astro, così la chiave non va al browser).
 *  4. Impostare `site.reviews.enabled = true`.
 */
import { site } from '../config/site';

export interface Review {
  author: string;
  rating: number; // 1–5
  text: string;
  date?: string;
}

export async function getReviews(): Promise<Review[]> {
  if (!site.reviews.enabled) return [];
  // TODO: implementare la chiamata a Google Places API.
  return [];
}
