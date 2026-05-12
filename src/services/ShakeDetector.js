/**
 * ShakeDetector
 * Branch: feature/detection-secousse
 */

import { accelerometer } from ("react-native-sensors");

// ─── Constantes ────────────────────────────────────────────────────────────────

const DEFAULT_THRESHOLD = 2.5;
const DEFAULT_DEBOUNCE_MS = 400;
const DEFAULT_WINDOW_MS = 2000;
const GRAVITY = 9.81;

// ─── Classe principale ─────────────────────────────────────────────────────────

class ShakeDetector {
  constructor({ onShake, threshold, debounceMs, windowMs } = {}) {
    if (typeof onShake !== 'function') {
      throw new TypeError('[ShakeDetector] options.onShake doit être une fonction.');
    }

    this._onShake = onShake;
    this._threshold = threshold ?? DEFAULT_THRESHOLD;
    this._debounceMs = debounceMs ?? DEFAULT_DEBOUNCE_MS;
    this._windowMs = windowMs ?? DEFAULT_WINDOW_MS;

    this._shakeCount = 0;
    this._lastShakeTimestamp = 0;
    this._windowTimer = null;
    this._isRunning = false;

    this._subscription = null;
  }

  // ─── API publique ─────────────────────────────────────────────────────────────

  async start() {
    if (this._isRunning) return;

    this._subscription = accelerometer.subscribe(({ x, y, z }) => {

      const rawMagnitude = Math.sqrt(
        x ** 2 +
        y ** 2 +
        z ** 2
      );

      const netMagnitude = Math.abs(rawMagnitude - GRAVITY);

      const now = Date.now();

      if (netMagnitude < this._threshold) return;

      if (now - this._lastShakeTimestamp < this._debounceMs) return;

      this._lastShakeTimestamp = now;

      this._shakeCount++;

      this._resetWindowTimer();

      try {
        this._onShake(this._shakeCount);
      } catch (err) {
        console.error('[ShakeDetector] Erreur dans onShake :', err);
      }
    });

    this._isRunning = true;
  }

  stop() {
    if (!this._isRunning) return;

    if (this._subscription) {
      this._subscription.unsubscribe();
    }

    this._reset();
    this._isRunning = false;
  }

  configure({ threshold, debounceMs, windowMs } = {}) {
    if (threshold !== undefined) this._threshold = threshold;
    if (debounceMs !== undefined) this._debounceMs = debounceMs;
    if (windowMs !== undefined) this._windowMs = windowMs;
  }

  get shakeCount() {
    return this._shakeCount;
  }

  get isRunning() {
    return this._isRunning;
  }

  // ─── Utilitaires ─────────────────────────────────────────────────────────────

  _resetWindowTimer() {
    clearTimeout(this._windowTimer);
    this._windowTimer = setTimeout(() => {
      this._shakeCount = 0;
    }, this._windowMs);
  }

  _reset() {
    clearTimeout(this._windowTimer);
    this._shakeCount = 0;
    this._lastShakeTimestamp = 0;
    this._windowTimer = null;
  }
}

// ─── Export ────────────────────────────────────────────────────────────────────

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { ShakeDetector };
}