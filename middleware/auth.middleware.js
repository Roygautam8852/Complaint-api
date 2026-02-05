const auth = (req, res, next) => {
    console.log('[AUTH] Auth checked');
    // In a real app, you would check for tokens/credentials here
    // For this assignment, we just log and proceed
    next();
};

export default auth;
