import type { IIdable, User } from "./custom-types";

export const ascendingOrderFunction = ((a: IIdable, b: IIdable) => { return a.id - b.id })

export const descendingOrderFunction = ((a: IIdable, b: IIdable) => { return b.id - a.id })

export const filterUsers = (users: User[], searchText: string): User[] => {

    const searchTextToLower = searchText.toLowerCase();
    const searchConditions = (u: User) =>
        u.name.toLowerCase().includes(searchTextToLower) ||
        u.email.toLowerCase().includes(searchTextToLower) ||
        u.id.toString().includes(searchText);
    const result = users.filter(searchConditions);

    return result;
};
