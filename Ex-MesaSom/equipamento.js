'use client'
import { useState } from "react";

export default function Equipamento({ nome }) {

    const [volume, setVolume] = useState(0);

    const handleAumentar = () => {
        if(volume < 10)
            setVolume(volume + 1);
    }

    const handleDiminuir = () => {
        if(volume > 0)
            setVolume(volume - 1);
    }

    return (
        <div>
            <p>{nome}</p>
            <p>Volume Atual: {volume}</p>
            <button disabled={volume == 0}className="px-4 py-2 bg-red-600 hover:bg-red-700 active:bg-red-800 disabled:bg-red-200 text-white cursor-pointer disabled:cursor-not-allowed" onClick={handleDiminuir}>-</button>
            <button disabled={volume == 10}className="px-4 py-2 bg-green-600 hover:bg-green-700 active:bg-green-800 disabled:bg-green-200 text-white cursor-pointer disabled:cursor-not-allowed" onClick={handleAumentar}>+</button>
        </div>
    )
}