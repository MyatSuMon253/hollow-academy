export interface WebGLSupport {
  ok: boolean
  reason: string
}

export function checkWebGL2(): WebGLSupport {
  if (typeof document === 'undefined') {
    return { ok: false, reason: 'This page needs a browser window to draw the academy.' }
  }
  try {
    const canvas = document.createElement('canvas')
    const gl = canvas.getContext('webgl2')
    if (!gl) {
      return {
        ok: false,
        reason: 'This browser does not support WebGL2, which The Hollow Academy needs to draw the grounds.',
      }
    }
    return { ok: true, reason: '' }
  } catch {
    return {
      ok: false,
      reason: 'WebGL2 could not be started. Update the browser or enable hardware acceleration.',
    }
  }
}
