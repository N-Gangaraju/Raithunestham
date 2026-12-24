export const getCurrentUser = () => {
    const user = localStorage.getItem("user");
    return user ? JSON.parse(user) : null;
};

export const isLoggedIn = () => {
    return !!localStorage.getItem("token");
};

export const logoutUser = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
};