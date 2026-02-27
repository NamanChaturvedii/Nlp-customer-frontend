import { authFetch } from "./api";


export async function getMyTickets() {

    const res = await authFetch(`/tickets/user`);

    const data = await res.json();

    // check 
    if(!Array.isArray(data)){
        return [];
    }

    return data;
}
