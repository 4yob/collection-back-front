"use client";

import { useEffect, useState } from "react";
import styles from "../../page.module.css";

export default function Detalhes({ params }) {
    const [id, setId] = useState(null);
    const [collection, setCollection] = useState(null);

    useEffect(() => {
        const getParams = async () => {
            const resolvedParams = await params;
            setId(resolvedParams.id);
        }
        getParams();
    }, [params]);

    useEffect(() => {
        if (!id) return;

        const fetchData = async () => {
            const response = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/collections/${id}`
            );
            const data = await response.json();
            setCollection(data);
        }
        fetchData();
    }, [id]);

    return (
        <div className={styles.page}>
            <h1 className={styles.title}>Detalhes da Coleção {id}</h1>
            {collection && (
                <div>
                    <h2 className={styles.subtitle}>{collection.name}</h2>
                    <p className={styles.description}>{collection.description}</p>
                </div>
            )}
        </div>
    )
}