const ADMIN_ROLE_ID = "1438923905594294322";

module.exports = (member) => {
    if (!member) return false;
    return member.roles.cache.has(ADMIN_ROLE_ID);
};
