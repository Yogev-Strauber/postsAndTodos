import axios from "axios"
import type { IIdable } from "../custom-types";
axios.defaults.headers.common['Content-Type'] = 'application/json; charset=utf-8'

const getAll = (url: string) => {
    return axios.get(url);
}

const _delete = (url: string) => {
    return axios.delete(url);
}

const update = (url: string, data: any) => {
    return axios.put(url, data);
}

const patch = (url: string, data: any) => {
    return axios.patch(url, data);
}

const create = (url: string, data: IIdable) => {
    return axios.post(url, data);
}

export default { getAll, _delete, update, patch, create };

