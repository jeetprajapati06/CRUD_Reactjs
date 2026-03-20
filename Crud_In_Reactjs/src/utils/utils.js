export const getRecord = ()=>{
    const data = JSON.parse(localStorage.getItem('formData')) || []
    return Array.isArray(data) ? data : [];
}