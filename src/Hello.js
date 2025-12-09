import { useState, useEffect } from "react";
import "./Hello.css";

export default function MemoryGame() {
    const icons = ["🍓", "🍋", "🍉", "🍇", "🍒", "🥝", "🍑", "🍍"];

    const [cards, setCards] = useState([]);
    const [selected, setSelected] = useState([]);
    const [matched, setMatched] = useState([]);
    const [moves, setMoves] = useState(0);
    const [time, setTime] = useState(60);
    const [level, setLevel] = useState(4);
    const [gameOver, setGameOver] = useState(false);
    const [finalMessage, setFinalMessage] = useState(""); // message de fin

    const shuffleCards = () => {
        const gameIcons = icons.slice(0, level);
        const shuffled = [...gameIcons, ...gameIcons]
            .sort(() => Math.random() - 0.5)
            .map((item, index) => ({ id: index, value: item }));

        setCards(shuffled);
        setMatched([]);
        setSelected([]);
        setMoves(0);
        setTime(60);
        setGameOver(false);
        setFinalMessage("");
    };

    const handleClick = (card) => {
        if (selected.length === 2) return;

        setSelected([...selected, card]);
    };

    useEffect(() => {
        if (selected.length === 2) {
            setMoves((m) => m + 1);

            if (selected[0].value === selected[1].value) {
                setMatched([...matched, selected[0].value]);
            }

            setTimeout(() => setSelected([]), 700);
        }
    }, [selected]);

    // Vérification fin de jeu par paires
    useEffect(() => {
        if (matched.length === level) {
            setGameOver(true);
            setFinalMessage(`🎉 Bravo ! Tu as trouvé toutes les paires en ${moves} coups !`);
        }
    }, [matched]);

    // Timer
    useEffect(() => {
        if (time === 0) {
            setGameOver(true);
            setFinalMessage(`⏰ Temps écoulé ! Tu as trouvé ${matched.length} / ${level} paires`);
        }
        const timer = setInterval(() => {
            setTime((t) => (t > 0 ? t - 1 : 0));
        }, 1000);
        return () => clearInterval(timer);
    }, [time]);

    useEffect(() => {
        shuffleCards();
    }, [level]);

    return (
        <div className="memory-container">
            <h1 className="titre1">🧠 Memory Game React :</h1>

            <div className="info">
                <p>⏳ Temps : {time}s</p>
                <p>🎯 Coups : {moves}</p>
            </div>

            <div className="levels">
                <button onClick={() => setLevel(4)}>Facile</button>
                <button onClick={() => setLevel(6)}>Normal</button>
                <button onClick={() => setLevel(8)}>Difficile</button>
            </div>

            <div className="grid">
                {cards.map((card) => {
                    const flipped =
                        selected.some((s) => s.id === card.id) ||
                        matched.includes(card.value);

                    return (
                        <div
                            key={card.id}
                            className={`card ${flipped ? "flipped" : ""}`}
                            onClick={() => handleClick(card)}
                        >
                            <div className="front">{card.value}</div>
                            <div className="back">❓</div>
                        </div>
                    );
                })}
            </div>

            {gameOver && (
                <div className="modal">
                    <h2>{finalMessage}</h2>
                    <p>Coups : {moves}</p>
                    <button onClick={shuffleCards}>Rejouer</button>
                </div>
            )}
        </div>
    );
}
