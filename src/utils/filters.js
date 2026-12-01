import { filters, defaultFilter } from "../data/filters";

/**
 * Find a filter preset by id. Falls back to the default (normal) filter
 * if the id is missing or unknown, so callers never have to null-check.
 */
export function getFilterById(id) {
  return filters.find((f) => f.id === id) || defaultFilter;
}

/**
 * Returns the raw CSS filter() string for a given filter id.
 * Used both for the live <video> preview style and for
 * CanvasRenderingContext2D.filter when baking the photo.
 */
export function getFilterCss(id) {
  return getFilterById(id).css;
}
