export function isObject(o: any): boolean {
    return o != null && typeof o === 'object'
}

export const isArray = Array.isArray || ((arr) => arr && typeof arr.length === 'number');

export function arrayRemove(arr: any[], id) {
    const idx = arr.findIndex(i => i.id == id);
    arr.splice(idx, 1);
}
