import { useState } from "react";
import axios from "axios";

export function useFetch(url) {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);

    const fetchData = async (page = 1) => {
        try {
            setLoading(true);
            const res = await axios.get(`${url}/?page=${page}`);

            setData(res.data.results);
        } catch (error) {
            console.error("Error al traer datos:", error);
        } finally {
            setLoading(false);
        }
    };

    return { data, loading, fetchData };
}
