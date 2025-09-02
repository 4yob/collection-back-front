"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import styles from "../page.module.css";

export default function Lista() {
    const [colecoes, setColecoes] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            const response = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/collections`
            );
            const data = await response.json();
            setColecoes(data);
        };

        fetchData();
    }, []);

    return (
        <div className={styles.page}>
            <h1 className={styles.title}>Página de Lista</h1>

            <ul>
                {colecoes.map((colecao) => (
                    <Link key={colecao.id} href={`/lista/${colecao.id}`}>
                        <li>{colecao.name}</li>
                    </Link>
                ))}
            </ul>

        </div>
    );
}