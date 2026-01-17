export const TASK_STATUSES = {
    CREATED: "CREATED",
    IN_PROGRESS: "IN_PROGRESS",
    REVIEW: "REVIEW",
    COMPLETED: "COMPLETED"
};

export const ROLES = {
    ADMIN : "ADMIN",
    MANAGER: "MANAGER",
    EMPLOYEE: "EMPLOYEE"
};

export const TRANSITION_RULES = {
    [TASK_STATUSES.CREATED] : {
        [TASK_STATUSES.IN_PROGRESS] : [ROLES.EMPLOYEE, ROLES.ADMIN]
    },
    [TASK_STATUSES.IN_PROGRESS] : {
        [TASK_STATUSES.REVIEW] : [ROLES.EMPLOYEE, ROLES.ADMIN]
    },
    [TASK_STATUSES.REVIEW] : {
        [TASK_STATUSES.COMPLETED] : [ROLES.MANAGER, ROLES.ADMIN]
    }
};

export function isValidTransition(fromStatus, toStatus, role){
    if(role == ROLES.ADMIN){
        return true;
    };

    const allowedNextStatus = TRANSITION_RULES[fromStatus];

    if(!allowedNextStatus){
        return false;
    }

    const allowedRoles = allowedNextStatus[toStatus];

    if(!allowedRoles){
        return false;
    }

    return allowedRoles.includes(role);
}