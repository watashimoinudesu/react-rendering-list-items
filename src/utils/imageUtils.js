import { DEFAULT_IMAGE_URL } from "../constants";

/**
 * Handles image loading error by replacing with default image
 * @param {Event} event - The error event from img tag
 */
export const handleImageError = (event) => {
  event.target.onerror = null;
  event.target.src = DEFAULT_IMAGE_URL;
};

