export interface Action {
    id: string;
    name: string;
    description: string;
}

export interface Profile {
    id: string;
    actions: Action[];
}

export interface User {
    id: string;
    email: string;
    isActive: boolean;
    firstName: string;
    lastName: string;
    profile?: Profile;
}

export const _types_check = 1;
