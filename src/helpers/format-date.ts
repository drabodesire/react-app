const formatDate = (date: any): string => {
    const d = new Date(date || new Date());
    return `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`;
}

export default formatDate;