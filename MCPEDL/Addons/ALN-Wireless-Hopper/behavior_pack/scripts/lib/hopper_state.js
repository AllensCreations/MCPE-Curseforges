export function isLocked(block) {
    try {
        const states = block.permutation.getAllStates();
        return states["toggle_bit"] === true;
    }
    catch {
        return false;
    }
}
