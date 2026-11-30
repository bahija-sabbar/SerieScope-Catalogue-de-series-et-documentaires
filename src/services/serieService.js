    import { instance } from "./api.js";
    

export async function getAll() {
  const res = await instance.get('/series');
  return res.data;
}
export async function create(serie) {
  const res = await instance.post('/series',serie);
  return res.data;
}
export async function update(id, serie) {
    const res = await instance.put(`/series/${id}`, serie);
    return res.data;
}
export async function remove(id) {
    const res = await instance.delete(`/series/${id}`);
    return res.data;
}
