// SHA-256 hash of the password. 
// Default password: "the park" (lowercase, no quotes)
// To change, generate a new SHA-256 hash and replace this.
const SECRETS = {
    passwordHash: "85a06c074eb8d708bed3bb362453431e18ce25c5e7fe2ab882e841edcd977bc4" // SHA-256 for "believe me"
};

if (typeof module !== 'undefined' && module.exports) {
    module.exports = SECRETS;
} else {
    window.SECRETS = SECRETS;
}
