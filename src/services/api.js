// ---------------------------------------------------------------------------
// Mock API layer.
//
// Every function here returns a Promise, exactly like a real fetch() call
// would, so every consumer (components, pages) is already written against
// an async contract. To connect a real backend later, replace the body of
// each function in services/*.js with a fetch() to your endpoint and keep
// the same function signature — nothing calling these functions needs to
// change.
//
// Example of what a "real" version would look like:
//
//   export async function listProducts(params) {
//     const res = await fetch(`/api/products?${new URLSearchParams(params)}`);
//     if (!res.ok) throw new Error('Failed to load products');
//     return res.json();
//   }
// ---------------------------------------------------------------------------

export const mockDelay = (data, ms = 350) =>
  new Promise((resolve) => setTimeout(() => resolve(data), ms));

export const mockFail = (message, ms = 350) =>
  new Promise((_, reject) => setTimeout(() => reject(new Error(message)), ms));
